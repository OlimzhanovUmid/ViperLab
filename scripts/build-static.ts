import { execFileSync } from 'node:child_process';
import { mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  coursePayload,
  courseSummary,
  homeworkPayload,
  lessonPayload,
  roadmapPayload,
  searchIndex,
  sitePayload,
} from '../server/content/catalog.js';
import { loadContent, resolveLocale } from '../server/content/loader.js';
import { DEFAULT_LANG } from '../shared/schema.js';
import { baseFromArgs, inferBase } from './base-path.js';

/**
 * Собирает сайт для статического хостинга без Node.js — GitHub Pages и подобного.
 *
 *   npm run build:static                        базовый адрес — из имени репозитория в git remote
 *   npm run build:static -- --base=/ViperLab/   базовый адрес явно
 *
 * Клиент собирается в статическом режиме (client/.env.static), а все ответы API
 * записываются в dist/client/data как JSON — те же данные, что отдаёт server/index.ts.
 * Затем создаётся 404.html: GitHub Pages показывает его на любом неизвестном адресе,
 * а скрипт внутри возвращает посетителя в приложение, сохранив путь (client/public/route-restore.js).
 */

const here = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(here, '..');
const clientOut = path.join(projectRoot, 'dist', 'client');
const dataDir = path.join(clientOut, 'data');

const args = process.argv.slice(2);
const explicitBase = baseFromArgs(args);
const baseUrl = explicitBase ?? inferBase() ?? '/';
if (!explicitBase && baseUrl === '/') {
  console.warn('[static] --base не задан и git remote не найден: сайт собирается для корня домена (/). Для GitHub Pages укажите --base=/имя-репозитория/.');
}

const viteBin = path.join(projectRoot, 'node_modules', 'vite', 'bin', 'vite.js');
try {
  await stat(viteBin);
} catch {
  console.error('[static] не найден Vite — выполните npm install.');
  process.exit(1);
}

console.log(`[static] собираем клиент, базовый адрес ${baseUrl}`);
execFileSync(process.execPath, [viteBin, 'build', '--mode', 'static', '--base', baseUrl], { cwd: projectRoot, stdio: 'inherit' });

const contentRoot = path.resolve(process.env.CONTENT_DIR ?? path.join(projectRoot, 'content'));
const result = await loadContent(contentRoot);
if (!result.ok) {
  console.error('[static] контент не прошёл проверку:');
  for (const error of result.errors) console.error(`  - ${error}`);
  process.exit(1);
}
for (const warning of result.warnings) console.warn(`[static] внимание: ${warning}`);

await rm(dataDir, { recursive: true, force: true });

let files = 0;
async function write(relative: string, payload: unknown): Promise<void> {
  const file = path.join(dataDir, relative);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, JSON.stringify(payload));
  files += 1;
}

const { data } = result;
// Отдельный набор файлов для каждого языка; переводимые адреса повторяют API:
// /api/roadmap → data/roadmap.json, /api/uz/courses/react → data/uz/courses/react.json.
for (const locale of data.locales) {
  const localized = resolveLocale(data, locale);
  const prefix = locale === DEFAULT_LANG ? '' : `${locale}/`;
  await write(`${prefix}roadmap.json`, { ...roadmapPayload(localized), warnings: result.warnings });
  await write(`${prefix}site.json`, { site: sitePayload(localized) });
  await write(`${prefix}search.json`, { entries: searchIndex(localized) });
  await write(`${prefix}courses.json`, { courses: localized.courses.map(courseSummary) });
  for (const course of localized.courses) {
    await write(`${prefix}courses/${course.slug}.json`, { course: coursePayload(course) });
    for (const lesson of course.lessons) {
      await write(`${prefix}courses/${course.slug}/lessons/${lesson.slug}.json`, { lesson: lessonPayload(course, lesson) });
    }
    for (const homework of course.homework) {
      await write(`${prefix}courses/${course.slug}/homework/${homework.slug}.json`, { homework: homeworkPayload(course, homework) });
    }
  }
}

const index = await readFile(path.join(clientOut, 'index.html'), 'utf8');
if (!index.includes('<head>')) throw new Error('в собранном index.html нет <head>');
const redirect =
  `<script>(function(){var base=${JSON.stringify(baseUrl)};var p=window.location.pathname;` +
  'var route=p.indexOf(base)===0?p.slice(base.length-1):p;var q=window.location.search;' +
  'window.location.replace(base+"index.html?p="+encodeURIComponent(route)+(q?"&"+q.slice(1):"")+window.location.hash);})();</script>';
await writeFile(path.join(clientOut, '404.html'), index.replace('<head>', () => `<head>${redirect}`));

// Главная страница языка (/uz/) — копия index.html: иначе хостинг отдаст её через 404.html.
for (const locale of data.locales) {
  if (locale === DEFAULT_LANG) continue;
  await mkdir(path.join(clientOut, locale), { recursive: true });
  await writeFile(path.join(clientOut, locale, 'index.html'), index);
}

console.log(`[static] готово: ${files} файлов данных для языков ${data.locales.join(', ')} в ${path.relative(process.cwd(), dataDir)}, 404.html создан.`);
console.log('[static] проверить локально: npm run preview:static');
