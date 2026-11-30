import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import {
  CONTENT_FILE_PATTERN,
  courseSchema,
  formatIssues,
  homeworkMetaSchema,
  lessonMetaSchema,
  roadmapSchema,
  siteSchema,
  type CourseMeta,
  type HomeworkMeta,
  type LessonMeta,
  type Resource,
  type Roadmap,
  type SiteMeta,
} from '../../shared/schema.js';

/**
 * Загрузка и проверка content/. Сайт ничего не знает о конкретных курсах:
 * всё, что здесь прочитано и прошло проверку, будет нарисовано.
 */

export interface LoadedHomework {
  slug: string;
  file: string;
  meta: HomeworkMeta;
  body: string;
  /** Slug урока, к которому крепится домашка, или null для самостоятельной работы. */
  lessonSlug: string | null;
}

export interface LoadedLesson {
  slug: string;
  number: number;
  file: string;
  meta: LessonMeta;
  body: string;
  homework: LoadedHomework | null;
}

export interface LoadedCourse {
  slug: string;
  dir: string;
  meta: CourseMeta;
  lessons: LoadedLesson[];
  /** Домашки без привязки к уроку, например итоговый проект. */
  homework: LoadedHomework[];
}

export interface ContentData {
  roadmap: Roadmap;
  /** Имя, подпись и контакты из site.json. */
  site: SiteMeta;
  /** Отсортированы по имени папки. */
  courses: LoadedCourse[];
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
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') errors.push(`${rel(siteFile)} — ${describe(error)}`);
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
      try {
        const parsed = parseFrontmatter(await readFile(file, 'utf8'));
        if (typeof parsed === 'string') {
          errors.push(where + parsed);
          continue;
        }
        const result = lessonMetaSchema.safeParse(parsed.data);
        if (!result.success) {
          errors.push(...formatIssues(result.error).map((message) => where + message));
          continue;
        }
        if (!parsed.body) {
          errors.push(`${where}урок без текста`);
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
          meta: result.data,
          body: parsed.body,
          homework: null,
        });
      } catch (error) {
        errors.push(`${where}${describe(error)}`);
      }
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
      try {
        const parsed = parseFrontmatter(await readFile(file, 'utf8'));
        if (typeof parsed === 'string') {
          errors.push(where + parsed);
          continue;
        }
        const result = homeworkMetaSchema.safeParse(parsed.data);
        if (!result.success) {
          errors.push(...formatIssues(result.error).map((message) => where + message));
          continue;
        }
        if (!parsed.body) {
          errors.push(`${where}домашнее задание без текста`);
          continue;
        }
        if (numbered) {
          const lessonSlug = `${numbered[1]}-${numbered[2]}`;
          const lesson = lessons.find((item) => item.slug === lessonSlug);
          if (lesson) {
            lesson.homework = { slug: numbered[2], file: rel(file), meta: result.data, body: parsed.body, lessonSlug };
            continue;
          }
          const sameNumber = lessons.find((item) => pad2(item.number) === numbered[1]);
          if (sameNumber) {
            warnings.push(
              `${where}номер совпадает с уроком ${sameNumber.slug}.md, но имя отличается: домашка станет самостоятельной работой курса`,
            );
          }
          standalone.push({ slug: lessonSlug, file: rel(file), meta: result.data, body: parsed.body, lessonSlug: null });
        } else if (plain) {
          standalone.push({ slug: plain[1], file: rel(file), meta: result.data, body: parsed.body, lessonSlug: null });
        }
      } catch (error) {
        errors.push(`${where}${describe(error)}`);
      }
    }

    if (meta) {
      courses.push({ slug, dir, meta, lessons, homework: standalone });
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

  if (errors.length > 0) return { ok: false, errors, warnings };
  if (!roadmap) return { ok: false, errors: [`${rel(roadmapFile)} — не загружен`], warnings };
  return { ok: true, data: { roadmap, courses, site }, warnings };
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
