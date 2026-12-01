import { readFileSync, watch } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import compression from 'compression';
import express, { type NextFunction, type Request, type Response } from 'express';
import {
  coursePayload,
  courseSummary,
  homeworkPayload,
  lessonPayload,
  roadmapPayload,
  searchIndex,
  sitePayload,
} from './content/catalog.js';
import { loadContent, resolveLocale, type ContentData, type LoadResult } from './content/loader.js';
import { DEFAULT_LANG } from '../shared/schema.js';

/**
 * ViperLab API: читает content/, проверяет его и отдаёт клиенту.
 * В production этот же процесс раздаёт собранный клиент из dist/client.
 */

const here = path.dirname(fileURLToPath(import.meta.url));
const isProduction = process.env.NODE_ENV === 'production';

function findProjectRoot(start: string): string {
  let dir = start;
  for (;;) {
    try {
      const pkg = JSON.parse(readFileSync(path.join(dir, 'package.json'), 'utf8')) as { name?: string };
      if (pkg.name === 'viperlab') return dir;
    } catch {
      // нет package.json — идём выше
    }
    const parent = path.dirname(dir);
    if (parent === dir) return process.cwd();
    dir = parent;
  }
}

const projectRoot = findProjectRoot(here);
const contentDir = path.resolve(process.env.CONTENT_DIR ?? path.join(projectRoot, 'content'));
const clientDir = path.join(projectRoot, 'dist', 'client');
const port = Number(process.env.PORT) || 3001;
const CONTENT_SECURITY_POLICY =
  "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; font-src 'self'; script-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'";

// --- контент с ленивой перезагрузкой -------------------------------------

let pending: Promise<LoadResult> | null = null;
let lastWarnings: string[] = [];
/** Языки, у которых есть папка в content/. Нужны синхронно, чтобы понять адрес вида /api/uz/roadmap. */
let locales = new Set<string>([DEFAULT_LANG]);
/** Первая загрузка закончилась. Пока она идёт, любой префикс языка пропускаем — ответ вернёт content(). */
let loaded = false;
/** Загрузка закончилась, но контент не прошёл проверку: языки неизвестны, префикс тоже пропускаем. */
let broken = false;

function report(result: LoadResult): void {
  loaded = true;
  broken = !result.ok;
  if (result.ok) {
    const { roadmap, courses } = result.data;
    const lessons = courses.reduce((sum, course) => sum + course.lessons.length, 0);
    console.log(`[content] ок: ${courses.length} курсов, ${lessons} уроков, роадмап «${roadmap.title}», языки: ${result.data.locales.join(', ')}`);
    locales = new Set(result.data.locales);
  } else {
    console.error(`[content] ${result.errors.length} ошибок:`);
    for (const error of result.errors) console.error(`  - ${error}`);
  }
  for (const warning of result.warnings) console.warn(`[content] внимание: ${warning}`);
}

function load(): Promise<LoadResult> {
  if (!pending) {
    pending = loadContent(contentDir)
      .catch((error: unknown): LoadResult => ({ ok: false, errors: [String(error)], warnings: [] }))
      .then((result) => {
        lastWarnings = result.warnings;
        report(result);
        return result;
      });
  }
  return pending;
}

function invalidate(): void {
  pending = null;
}

if (!isProduction) {
  // В разработке сайт подхватывает правки content/ без перезапуска.
  let timer: NodeJS.Timeout | undefined;
  try {
    watch(contentDir, { recursive: true }, () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        invalidate();
        void load();
      }, 200);
    });
  } catch (error) {
    console.warn(`[content] слежение за папкой недоступно: ${(error as Error).message}`);
  }
}

/** Данные для языка; при сломанном контенте отвечает 503 и возвращает null. */
async function content(res: Response, lang: string = DEFAULT_LANG): Promise<ContentData | null> {
  const result = await load();
  if (result.ok) return resolveLocale(result.data, lang);
  res.status(503).json({ error: 'Контент не прошёл проверку', errors: result.errors, warnings: result.warnings });
  return null;
}

// --- приложение ----------------------------------------------------------

const app = express();
app.disable('x-powered-by');
app.use(compression());

// Язык в адресе: /api/uz/roadmap — тот же ответ на узбекском. Префикс языка снимаем,
// а /api оставляем: остальные обработчики остаются общими для всех языков.
app.use((req, res, next) => {
  const match = /^\/api\/([a-z]{2}(?:-[a-z]{2})?)(?=\/|$)/.exec(req.url);
  if (match && (locales.has(match[1]) || !loaded || broken)) {
    res.locals.lang = match[1];
    req.url = `/api${req.url.slice(match[0].length) || '/'}`;
  }
  next();
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/roadmap', async (_req, res, next) => {
  try {
    const data = await content(res, res.locals.lang ?? DEFAULT_LANG);
    if (data) res.set('Cache-Control', 'no-cache').json({ ...roadmapPayload(data), warnings: lastWarnings });
  } catch (error) {
    next(error);
  }
});

app.get('/api/site', async (_req, res, next) => {
  try {
    const data = await content(res, res.locals.lang ?? DEFAULT_LANG);
    if (data) res.set('Cache-Control', 'no-cache').json({ site: sitePayload(data) });
  } catch (error) {
    next(error);
  }
});

app.get('/api/search', async (_req, res, next) => {
  try {
    const data = await content(res, res.locals.lang ?? DEFAULT_LANG);
    if (data) res.set('Cache-Control', 'no-cache').json({ entries: searchIndex(data) });
  } catch (error) {
    next(error);
  }
});

app.get('/api/courses', async (_req, res, next) => {
  try {
    const data = await content(res, res.locals.lang ?? DEFAULT_LANG);
    if (data) res.set('Cache-Control', 'no-cache').json({ courses: data.courses.map(courseSummary) });
  } catch (error) {
    next(error);
  }
});

app.get('/api/courses/:slug', async (req, res, next) => {
  try {
    const data = await content(res, res.locals.lang ?? DEFAULT_LANG);
    if (!data) return;
    const course = data.courses.find((item) => item.slug === req.params.slug);
    if (!course) {
      res.status(404).json({ error: 'Курс не найден' });
      return;
    }
    res.set('Cache-Control', 'no-cache').json({ course: coursePayload(course) });
  } catch (error) {
    next(error);
  }
});

app.get('/api/courses/:slug/lessons/:lesson', async (req, res, next) => {
  try {
    const data = await content(res, res.locals.lang ?? DEFAULT_LANG);
    if (!data) return;
    const course = data.courses.find((item) => item.slug === req.params.slug);
    const lesson = course?.lessons.find((item) => item.slug === req.params.lesson);
    if (!course || !lesson) {
      res.status(404).json({ error: 'Урок не найден' });
      return;
    }
    res.set('Cache-Control', 'no-cache').json({ lesson: lessonPayload(course, lesson) });
  } catch (error) {
    next(error);
  }
});

app.get('/api/courses/:slug/homework/:homework', async (req, res, next) => {
  try {
    const data = await content(res, res.locals.lang ?? DEFAULT_LANG);
    if (!data) return;
    const course = data.courses.find((item) => item.slug === req.params.slug);
    const homework = course?.homework.find((item) => item.slug === req.params.homework);
    if (!course || !homework) {
      res.status(404).json({ error: 'Задание не найдено' });
      return;
    }
    res.set('Cache-Control', 'no-cache').json({ homework: homeworkPayload(course, homework) });
  } catch (error) {
    next(error);
  }
});

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Неизвестный запрос' });
});

if (isProduction) {
  app.use(
    express.static(clientDir, {
      index: false,
      setHeaders: (res, file) => {
        if (file.includes(`${path.sep}assets${path.sep}`)) res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      },
    }),
  );
  app.use((req: Request, res: Response, next: NextFunction) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }
    // Запрос к несуществующему файлу (стилю, картинке, скрипту) — это не адрес страницы.
    if (path.extname(req.path)) {
      res.status(404).type('text/plain').send('Не найдено');
      return;
    }
    res.sendFile(
      path.join(clientDir, 'index.html'),
      // sendFile ставит собственный CSP «default-src 'none'», поэтому передаём заголовки явно.
      { headers: { 'Cache-Control': 'no-cache', 'Content-Security-Policy': CONTENT_SECURITY_POLICY } },
      (error) => {
        if (error) next(error);
      },
    );
  });
}

app.use((error: Error & { status?: number }, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[server]', error);
  res.status(error.status ?? 500).json({ error: error.status ? error.message : 'Внутренняя ошибка сервера' });
});

app.listen(port, () => {
  console.log(`[server] ViperLab API на http://localhost:${port} (${isProduction ? 'production' : 'dev'})`);
  console.log(`[server] контент: ${contentDir}`);
  void load();
});
