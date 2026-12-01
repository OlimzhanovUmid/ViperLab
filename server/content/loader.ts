import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import type { z } from 'zod';
import matter from 'gray-matter';
import {
  CONTENT_FILE_PATTERN,
  DEFAULT_LANG,
  LOCALE_PATTERN,
  courseSchema,
  courseTranslationSchema,
  formatIssues,
  homeworkMetaSchema,
  lessonMetaSchema,
  roadmapSchema,
  roadmapTranslationSchema,
  siteSchema,
  siteTranslationSchema,
  type CourseMeta,
  type HomeworkMeta,
  type LessonMeta,
  type Resource,
  type Roadmap,
  type RoadmapTranslation,
  type SiteMeta,
} from '../../shared/schema.js';

/**
 * Загрузка и проверка content/. Сайт ничего не знает о конкретных курсах:
 * всё, что здесь прочитано и прошло проверку, будет нарисовано.
 *
 * Основной язык лежит в корне content/, переводы — в content/<код языка>/ с той же структурой.
 * resolveLocale собирает из оригинала и перевода один набор данных: чего в переводе нет, берётся из оригинала.
 */

export interface LoadedHomework {
  slug: string;
  file: string;
  meta: HomeworkMeta;
  body: string;
  /** Slug урока, к которому крепится домашка, или null для самостоятельной работы. */
  lessonSlug: string | null;
  /** Язык текста. Если перевода нет — язык оригинала. */
  lang: string;
}

export interface LoadedLesson {
  slug: string;
  number: number;
  file: string;
  meta: LessonMeta;
  body: string;
  homework: LoadedHomework | null;
  /** Язык текста. Если перевода нет — язык оригинала. */
  lang: string;
}

export interface LoadedCourse {
  slug: string;
  dir: string;
  meta: CourseMeta;
  lessons: LoadedLesson[];
  /** Домашки без привязки к уроку, например итоговый проект. */
  homework: LoadedHomework[];
  /** Язык карточки курса. */
  lang: string;
}

/** Что переведено в курсе. Чего здесь нет, resolveLocale возьмёт из оригинала. */
export interface TranslatedCourse {
  /** Карточка с подстановкой переведённых полей. */
  meta: CourseMeta;
  metaLang: string;
  /** По slug урока. */
  lessons: Map<string, LoadedLesson>;
  /** Домашка урока — по slug урока, самостоятельная работа — по её slug. */
  homework: Map<string, LoadedHomework>;
}

export interface Translations {
  site: SiteMeta;
  roadmap: Roadmap;
  courses: Map<string, TranslatedCourse>;
}

export interface ContentData {
  roadmap: Roadmap;
  /** Имя, подпись и контакты из site.json. */
  site: SiteMeta;
  /** Отсортированы по имени папки. */
  courses: LoadedCourse[];
  /** Язык, который запросили. У текстов без перевода lang — язык оригинала. */
  lang: string;
  /** Все языки сайта; первый — основной. */
  locales: string[];
  /** Переводы по коду языка. */
  translations: Record<string, Translations>;
}

export type LoadResult =
  | { ok: true; data: ContentData; warnings: string[] }
  | { ok: false; errors: string[]; warnings: string[] };

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
/** Самостоятельная работа курса может называться без номера: project.md */
const PLAIN_FILE_PATTERN = /^([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/;

export const pad2 = (value: number) => String(value).padStart(2, '0');

/** Разрешаем //-комментарии в JSON: авторам удобно помечать строки. */
export function stripJsonComments(source: string): string {
  let out = '';
  let inString = false;
  for (let i = 0; i < source.length; i += 1) {
    const ch = source[i];
    const next = source[i + 1];
    if (inString) {
      out += ch;
      if (ch === '\\') {
        out += next ?? '';
        i += 1;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') {
      inString = true;
      out += ch;
    } else if (ch === '/' && next === '/') {
      while (i < source.length && source[i] !== '\n') i += 1;
      out += '\n';
    } else {
      out += ch;
    }
  }
  return out;
}

async function readJson(file: string): Promise<unknown> {
  return JSON.parse(stripJsonComments(normalizeInvisibles(await readFile(file, 'utf8'))));
}

async function listMarkdown(dir: string): Promise<string[]> {
  try {
    const entries = await readdir(dir);
    return entries.filter((name) => name.toLowerCase().endsWith('.md')).sort();
  } catch {
    return [];
  }
}

function describe(error: unknown): string {
  if ((error as NodeJS.ErrnoException)?.code === 'ENOENT') return 'нет файла';
  return (error as Error).message;
}

function isMissing(error: unknown): boolean {
  return (error as NodeJS.ErrnoException)?.code === 'ENOENT';
}

/** Убирает невидимые символы-«мусор» (мягкие переносы, неразрывные пробелы в отступах), которые попадают в текст при копировании. */
export function normalizeInvisibles(text: string): string {
  return text.replace(/[\u00AD\u200B\uFEFF]/g, '').replace(/[\u2028\u2029]/g, '\n');
}

function parseFrontmatter(raw: string): { data: unknown; body: string } | string {
  try {
    const parsed = matter(normalizeInvisibles(raw));
    const data = parsed.data as unknown;
    if (data == null || typeof data !== 'object' || Array.isArray(data)) {
      return 'нет блока frontmatter между --- и ---';
    }
    return { data, body: normalizeCallouts(parsed.content.trim()) };
  } catch (error) {
    return `не удалось разобрать frontmatter (${(error as Error).message})`;
  }
}

const CALLOUT_LINE = /^(:::\s*(?:tip|note|warning|task|definition))\s+(?!\[)([^\n]+?)\s*$/gm;

/**
 * Авторы пишут `:::tip Совет` через пробел — так читается легче.
 * Синтаксис директив требует заголовок в скобках, поэтому приводим к `:::tip[Совет]`.
 */
export function normalizeCallouts(markdown: string): string {
  return markdown.replace(CALLOUT_LINE, (_match, name: string, title: string) => `${name}[${title.replaceAll(']', ')')}]`);
}

type Parsed<T> = { ok: true; meta: T; body: string } | { ok: false; message: string };

/** Читает урок или домашку: frontmatter по схеме и непустой текст. */
async function parseDoc<T>(file: string, schema: z.ZodType<T>, emptyMessage: string): Promise<Parsed<T>> {
  try {
    const parsed = parseFrontmatter(await readFile(file, 'utf8'));
    if (typeof parsed === 'string') return { ok: false, message: parsed };
    const result = schema.safeParse(parsed.data);
    if (!result.success) return { ok: false, message: formatIssues(result.error).join(', ') };
    if (!parsed.body) return { ok: false, message: emptyMessage };
    return { ok: true, meta: result.data, body: parsed.body };
  } catch (error) {
    return { ok: false, message: describe(error) };
  }
}

/**
 * Перевод должен повторять структуру оригинала. Расхождения — предупреждения,
 * а не ошибки: строгую проверку делает `npm run translations:check`.
 */
function parityWarnings(original: string, translated: string): string[] {
  const count = (text: string, pattern: RegExp) => text.split('\n').filter((line) => pattern.test(line)).length;
  const messages: string[] = [];
  const compare = (label: string, pattern: RegExp, perBlock = 1) => {
    const expected = count(original, pattern) / perBlock;
    const actual = count(translated, pattern) / perBlock;
    if (expected !== actual) messages.push(`перевод отличается от оригинала: ${label} ${actual} вместо ${expected}`);
  };
  compare('блоков кода', /^```/, 2);
  compare('заголовков', /^#{2,3}\s/);
  compare('чекбоксов', /^\s*[-*] \[[ xX]\]/);
  return messages;
}

function localizeRoadmap(original: Roadmap, translation: RoadmapTranslation, where: string, errors: string[]): Roadmap {
  const stages = original.stages.map((stage) => {
    const translated = translation.stages.find((item) => item.id === stage.id);
    if (!translated) return stage;
    const expected = stage.items.filter((item) => item.type === 'milestone').length;
    if (translated.milestones.length !== expected) {
      errors.push(`${where} — в этапе «${stage.id}» ${expected} контрольных точек, а в переводе milestones ${translated.milestones.length}`);
    }
    let index = 0;
    return {
      ...stage,
      title: translated.title ?? stage.title,
      description: translated.description ?? stage.description,
      items: stage.items.map((item) => {
        if (item.type !== 'milestone') return item;
        const milestone = translated.milestones[index++];
        if (!milestone) return item;
        return {
          ...item,
          title: milestone.title,
          ...(milestone.description !== undefined ? { description: milestone.description } : {}),
        };
      }),
    };
  });
  for (const translated of translation.stages) {
    if (!original.stages.some((stage) => stage.id === translated.id)) errors.push(`${where} — этапа «${translated.id}» нет в оригинальном roadmap.json`);
  }
  if (translation.extras.length > original.extras.length) {
    errors.push(`${where} — в переводе ${translation.extras.length} справочников, в оригинале ${original.extras.length}`);
  }
  const extras = original.extras.map((extra, index) => {
    const translated = translation.extras[index];
    if (!translated) return extra;
    if (extra.type === 'link') {
      return {
        ...extra,
        ...(translated.title !== undefined ? { title: translated.title } : {}),
        ...(translated.note !== undefined ? { note: translated.note } : {}),
      };
    }
    return { ...extra, ...(translated.text !== undefined ? { text: translated.text } : {}) };
  });
  return {
    ...original,
    title: translation.title ?? original.title,
    shortTitle: translation.shortTitle ?? original.shortTitle,
    description: translation.description ?? original.description,
    stages,
    extras,
  };
}

/** Читает content/<язык>/ для всех языков, кроме основного. */
async function loadTranslations(
  contentRoot: string,
  source: { roadmap: Roadmap; site: SiteMeta; courses: LoadedCourse[] },
  rel: (file: string) => string,
  errors: string[],
  warnings: string[],
): Promise<Record<string, Translations>> {
  const translations: Record<string, Translations> = {};
  let entries;
  try {
    entries = await readdir(contentRoot, { withFileTypes: true });
  } catch {
    return translations;
  }
  for (const entry of entries) {
    if (!entry.isDirectory() || !LOCALE_PATTERN.test(entry.name)) continue;
    const lang = entry.name;
    const dir = path.join(contentRoot, lang);
    const current: Translations = { site: source.site, roadmap: source.roadmap, courses: new Map() };

    const siteFile = path.join(dir, 'site.json');
    try {
      const result = siteTranslationSchema.safeParse(await readJson(siteFile));
      if (result.success) current.site = { ...source.site, ...result.data };
      else errors.push(...formatIssues(result.error).map((message) => `${rel(siteFile)} — ${message}`));
    } catch (error) {
      if (!isMissing(error)) errors.push(`${rel(siteFile)} — ${describe(error)}`);
    }

    const roadmapFile = path.join(dir, 'roadmap.json');
    try {
      const result = roadmapTranslationSchema.safeParse(await readJson(roadmapFile));
      if (result.success) current.roadmap = localizeRoadmap(source.roadmap, result.data, rel(roadmapFile), errors);
      else errors.push(...formatIssues(result.error).map((message) => `${rel(roadmapFile)} — ${message}`));
    } catch (error) {
      if (!isMissing(error)) errors.push(`${rel(roadmapFile)} — ${describe(error)}`);
    }

    const coursesDir = path.join(dir, 'courses');
    let slugs: string[] = [];
    try {
      slugs = (await readdir(coursesDir, { withFileTypes: true }))
        .filter((item) => item.isDirectory())
        .map((item) => item.name)
        .sort();
    } catch {
      // переводов курсов нет
    }
    for (const slug of slugs) {
      const origin = source.courses.find((course) => course.slug === slug);
      if (!origin) {
        errors.push(`${lang}/courses/${slug} — перевод курса, которого нет в content/courses/`);
        continue;
      }
      const courseDir = path.join(coursesDir, slug);
      const translated: TranslatedCourse = { meta: origin.meta, metaLang: DEFAULT_LANG, lessons: new Map(), homework: new Map() };

      const courseFile = path.join(courseDir, 'course.json');
      try {
        const result = courseTranslationSchema.safeParse(await readJson(courseFile));
        if (result.success) {
          translated.meta = { ...origin.meta, ...result.data };
          translated.metaLang = lang;
        } else {
          errors.push(...formatIssues(result.error).map((message) => `${rel(courseFile)} — ${message}`));
        }
      } catch (error) {
        if (isMissing(error)) warnings.push(`${lang}/courses/${slug}/course.json — карточка курса не переведена, показывается оригинал`);
        else errors.push(`${rel(courseFile)} — ${describe(error)}`);
      }

      for (const name of await listMarkdown(path.join(courseDir, 'lessons'))) {
        const file = path.join(courseDir, 'lessons', name);
        const originLesson = origin.lessons.find((lesson) => path.basename(lesson.file) === name);
        if (!originLesson) {
          errors.push(`${rel(file)} — в оригинале нет урока с таким именем файла`);
          continue;
        }
        const parsed = await parseDoc(file, lessonMetaSchema, 'урок без текста');
        if (!parsed.ok) {
          errors.push(`${rel(file)} — ${parsed.message}`);
          continue;
        }
        for (const message of parityWarnings(originLesson.body, parsed.body)) warnings.push(`${rel(file)} — ${message}`);
        translated.lessons.set(originLesson.slug, {
          slug: originLesson.slug,
          number: originLesson.number,
          file: rel(file),
          meta: parsed.meta,
          body: parsed.body,
          homework: null,
          lang,
        });
      }

      for (const name of await listMarkdown(path.join(courseDir, 'homework'))) {
        const file = path.join(courseDir, 'homework', name);
        const attachedTo = origin.lessons.find((lesson) => lesson.homework && path.basename(lesson.homework.file) === name);
        const standalone = origin.homework.find((item) => path.basename(item.file) === name);
        if (!attachedTo && !standalone) {
          errors.push(`${rel(file)} — в оригинале нет домашнего задания с таким именем файла`);
          continue;
        }
        const parsed = await parseDoc(file, homeworkMetaSchema, 'домашнее задание без текста');
        if (!parsed.ok) {
          errors.push(`${rel(file)} — ${parsed.message}`);
          continue;
        }
        const originDoc = attachedTo?.homework ?? standalone;
        if (originDoc) {
          for (const message of parityWarnings(originDoc.body, parsed.body)) warnings.push(`${rel(file)} — ${message}`);
          translated.homework.set(attachedTo ? attachedTo.slug : originDoc.slug, {
            slug: originDoc.slug,
            file: rel(file),
            meta: parsed.meta,
            body: parsed.body,
            lessonSlug: originDoc.lessonSlug,
            lang,
          });
        }
      }

      if (translated.metaLang !== DEFAULT_LANG || translated.lessons.size || translated.homework.size) {
        current.courses.set(slug, translated);
      }
    }
    translations[lang] = current;
  }
  return translations;
}

/** Собирает данные для языка: переведённое из перевода, остальное — из оригинала. */
export function resolveLocale(data: ContentData, lang: string): ContentData {
  const translation = data.translations[lang];
  if (!translation || lang === DEFAULT_LANG) return { ...data, lang: DEFAULT_LANG };
  return {
    lang,
    locales: data.locales,
    translations: data.translations,
    site: translation.site,
    roadmap: translation.roadmap,
    courses: data.courses.map((course) => {
      const translated = translation.courses.get(course.slug);
      if (!translated) return { ...course, lang: DEFAULT_LANG };
      return {
        ...course,
        meta: translated.meta,
        lang: translated.metaLang,
        lessons: course.lessons.map((lesson) => {
          const translatedLesson = translated.lessons.get(lesson.slug);
          const homework = translated.homework.get(lesson.slug) ?? lesson.homework;
          return {
            ...(translatedLesson ?? lesson),
            homework,
          };
        }),
        homework: course.homework.map((item) => translated.homework.get(item.slug) ?? item),
      };
    }),
  };
}

export async function loadContent(contentRoot: string): Promise<LoadResult> {
  const errors: string[] = [];
  const warnings: string[] = [];
  const base = path.dirname(contentRoot);
  const rel = (file: string) => path.relative(base, file).split(path.sep).join('/');

  // --- site.json (необязательный) ----------------------------------------
  let site: SiteMeta = siteSchema.parse({});
  const siteFile = path.join(contentRoot, 'site.json');
  try {
    const result = siteSchema.safeParse(await readJson(siteFile));
    if (result.success) {
      site = result.data;
    } else {
      errors.push(...formatIssues(result.error).map((message) => `${rel(siteFile)} — ${message}`));
    }
  } catch (error) {
    if (!isMissing(error)) errors.push(`${rel(siteFile)} — ${describe(error)}`);
  }

  // --- roadmap.json -------------------------------------------------------
  const roadmapFile = path.join(contentRoot, 'roadmap.json');
  let roadmap: Roadmap | null = null;
  try {
    const result = roadmapSchema.safeParse(await readJson(roadmapFile));
    if (result.success) {
      roadmap = result.data;
    } else {
      errors.push(...formatIssues(result.error).map((message) => `${rel(roadmapFile)} — ${message}`));
    }
  } catch (error) {
    errors.push(`${rel(roadmapFile)} — ${describe(error)}`);
  }

  // --- courses/ -----------------------------------------------------------
  const coursesDir = path.join(contentRoot, 'courses');
  let courseDirs: string[] = [];
  try {
    const entries = await readdir(coursesDir, { withFileTypes: true });
    courseDirs = entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
  } catch (error) {
    errors.push(`${rel(coursesDir)} — ${describe(error)}`);
  }

  const courses: LoadedCourse[] = [];

  for (const slug of courseDirs) {
    const dir = path.join(coursesDir, slug);
    if (!SLUG_PATTERN.test(slug)) {
      errors.push(`Папка курса «${slug}» — имя должно быть латиницей в нижнем регистре через дефисы`);
    }

    // course.json
    const courseFile = path.join(dir, 'course.json');
    let meta: CourseMeta | null = null;
    try {
      const result = courseSchema.safeParse(await readJson(courseFile));
      if (result.success) {
        meta = result.data;
      } else {
        errors.push(...formatIssues(result.error).map((message) => `${rel(courseFile)} — ${message}`));
      }
    } catch (error) {
      errors.push(`${rel(courseFile)} — ${describe(error)}`);
    }

    // lessons/
    const lessons: LoadedLesson[] = [];
    const lessonFiles = await listMarkdown(path.join(dir, 'lessons'));
    const numbers = new Map<number, string>();
    for (const name of lessonFiles) {
      const file = path.join(dir, 'lessons', name);
      const where = `${rel(file)} — `;
      const match = CONTENT_FILE_PATTERN.exec(name);
      if (!match) {
        errors.push(`${where}имя файла должно быть вида 01-slug-uroka.md`);
        continue;
      }
      const parsed = await parseDoc(file, lessonMetaSchema, 'урок без текста');
      if (!parsed.ok) {
        errors.push(where + parsed.message);
        continue;
      }
      const number = Number(match[1]);
      const twin = numbers.get(number);
      if (twin) {
        errors.push(`${where}урок с номером ${match[1]} уже есть: ${twin}`);
        continue;
      }
      numbers.set(number, name);
      lessons.push({
        slug: `${match[1]}-${match[2]}`,
        number,
        file: rel(file),
        meta: parsed.meta,
        body: parsed.body,
        homework: null,
        lang: DEFAULT_LANG,
      });
    }
    if (lessonFiles.length === 0) {
      errors.push(`courses/${slug}/lessons — папка пуста, добавьте хотя бы один урок`);
    }

    // homework/
    const standalone: LoadedHomework[] = [];
    const homeworkFiles = await listMarkdown(path.join(dir, 'homework'));
    for (const name of homeworkFiles) {
      const file = path.join(dir, 'homework', name);
      const where = `${rel(file)} — `;
      const numbered = CONTENT_FILE_PATTERN.exec(name);
      const plain = numbered ? null : PLAIN_FILE_PATTERN.exec(name);
      if (!numbered && !plain) {
        errors.push(`${where}имя файла должно быть вида 01-slug-zadaniya.md или project.md`);
        continue;
      }
      const parsed = await parseDoc(file, homeworkMetaSchema, 'домашнее задание без текста');
      if (!parsed.ok) {
        errors.push(where + parsed.message);
        continue;
      }
      if (numbered) {
        const lessonSlug = `${numbered[1]}-${numbered[2]}`;
        const lesson = lessons.find((item) => item.slug === lessonSlug);
        if (lesson) {
          lesson.homework = { slug: numbered[2], file: rel(file), meta: parsed.meta, body: parsed.body, lessonSlug, lang: DEFAULT_LANG };
          continue;
        }
        const sameNumber = lessons.find((item) => pad2(item.number) === numbered[1]);
        if (sameNumber) {
          warnings.push(
            `${where}номер совпадает с уроком ${sameNumber.slug}.md, но имя отличается: домашка станет самостоятельной работой курса`,
          );
        }
        standalone.push({ slug: lessonSlug, file: rel(file), meta: parsed.meta, body: parsed.body, lessonSlug: null, lang: DEFAULT_LANG });
      } else if (plain) {
        standalone.push({ slug: plain[1], file: rel(file), meta: parsed.meta, body: parsed.body, lessonSlug: null, lang: DEFAULT_LANG });
      }
    }

    if (meta) {
      courses.push({ slug, dir, meta, lessons, homework: standalone, lang: DEFAULT_LANG });
    }
  }

  // --- связи --------------------------------------------------------------
  if (roadmap) {
    const known = new Set(courses.map((course) => course.slug));
    const onRoadmap = new Set<string>();
    const stageIds = new Set<string>();
    for (const stage of roadmap.stages) {
      if (stageIds.has(stage.id)) {
        errors.push(`${rel(roadmapFile)} — этап с id «${stage.id}» повторяется`);
      }
      stageIds.add(stage.id);
      for (const item of stage.items) {
        if (item.type !== 'course') continue;
        onRoadmap.add(item.course);
        if (!known.has(item.course)) {
          errors.push(`${rel(roadmapFile)} — курс «${item.course}» не найден в content/courses/`);
        }
      }
    }
    for (const extra of roadmap.extras) {
      if (!known.has(extra.attachTo)) {
        errors.push(`${rel(roadmapFile)} — attachTo «${extra.attachTo}» не совпадает ни с одной папкой курса`);
      } else if (!onRoadmap.has(extra.attachTo)) {
        const label = extra.type === 'link' ? `«${extra.title}»` : 'заметка';
        warnings.push(`${rel(roadmapFile)} — ${label} цепляется к курсу «${extra.attachTo}», которого нет ни в одном этапе`);
      }
    }
    for (const course of courses) {
      if (!onRoadmap.has(course.slug)) {
        warnings.push(`courses/${course.slug} — курс не добавлен ни в один этап roadmap.json, на полотне его не будет`);
      }
    }
  }

  // --- переводы -----------------------------------------------------------
  // Читаем даже при ошибках в оригинале: автору перевода полезно увидеть и свои ошибки сразу.
  const translations = roadmap
    ? await loadTranslations(contentRoot, { roadmap, site, courses }, rel, errors, warnings)
    : {};

  if (errors.length > 0) return { ok: false, errors, warnings };
  if (!roadmap) return { ok: false, errors: [`${rel(roadmapFile)} — не загружен`], warnings };
  return {
    ok: true,
    data: {
      roadmap,
      courses,
      site,
      lang: DEFAULT_LANG,
      locales: [DEFAULT_LANG, ...Object.keys(translations)],
      translations,
    },
    warnings,
  };
}

/** Ресурсы без повторов по адресу: раньше идут переданные первыми. */
export function mergeResources(...groups: Resource[][]): Resource[] {
  const seen = new Set<string>();
  const out: Resource[] = [];
  for (const group of groups) {
    for (const resource of group) {
      if (seen.has(resource.url)) continue;
      seen.add(resource.url);
      out.push(resource);
    }
  }
  return out;
}
