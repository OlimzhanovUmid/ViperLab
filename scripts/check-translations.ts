import path from 'node:path';
import { readdir, readFile } from 'node:fs/promises';

/**
 * Строгая проверка переводов: сравнивает каждый файл в content/<язык>/courses/... с оригиналом.
 *
 * Ошибки (код выхода 1): нет файла-оригинала; другое число блоков кода, заголовков или чекбоксов;
 * другой набор ключей frontmatter; кириллицы больше, чем допустимо в случайных вкраплениях.
 * Предупреждения: прямой апостроф в словах, заметно другой объём текста, другие ссылки.
 *
 *   npm run translations:check            все языки, все курсы
 *   npm run translations:check html-css   один курс
 *
 * Читает файлы напрямую, поэтому работает и тогда, когда остальной контент ещё не проходит проверку.
 */

const LOCALE_PATTERN = /^[a-z]{2}(?:-[a-z]{2})?$/;
const FRONTMATTER = /^---\n[\s\S]*?\n---\n/;
const FENCE = /^```/;
const CYRILLIC = /[\u0400-\u04FF]/g;
const WORD = /[\p{L}\p{N}]/u;
const STRAIGHT_APOSTROPHE = /['\u2018\u2019]/g;

interface Stats {
  fences: number;
  h2: number;
  h3: number;
  tasks: number;
  keys: string[];
  links: string[];
  words: number;
  cyrillic: number;
  apostrophes: number;
  /** Обратные кавычки и $: их число в переводе должно совпасть с оригиналом — так видно, что разметка кода не пострадала. */
  ticks: number;
  dollars: number;
}

function statsOf(source: string): Stats {
  const frontmatter = FRONTMATTER.exec(source)?.[0] ?? '';
  const body = frontmatter ? source.slice(frontmatter.length) : source;
  const keys = frontmatter
    .split('\n')
    .map((line) => /^([A-Za-z_]+):/.exec(line)?.[1])
    .filter((key): key is string => Boolean(key));
  const result: Stats = {
    fences: 0,
    h2: 0,
    h3: 0,
    tasks: 0,
    keys,
    links: [],
    words: 0,
    cyrillic: 0,
    apostrophes: 0,
    ticks: (source.match(/`/g) ?? []).length,
    dollars: (source.match(/\$/g) ?? []).length,
  };
  let inFence = false;
  for (const line of body.split('\n')) {
    if (FENCE.test(line)) {
      result.fences += 1;
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    if (/^##\s/.test(line)) result.h2 += 1;
    if (/^###\s/.test(line)) result.h3 += 1;
    if (/^\s*[-*] \[[ xX]\]/.test(line)) result.tasks += 1;
    result.words += line.split(/\s+/).filter((word) => WORD.test(word)).length;
    for (const match of line.matchAll(/\]\(([^)\s]+)\)/g)) result.links.push(match[1]);
  }
  result.cyrillic = (source.match(CYRILLIC) ?? []).length;
  // Апострофы считаем только в тексте: в коде прямые кавычки легальны (сообщения компилятора, вывод Git).
  let inText = false;
  const prose = body
    .split('\n')
    .filter((line) => {
      if (FENCE.test(line)) {
        inText = !inText;
        return false;
      }
      return !inText;
    })
    .join('\n');
  result.apostrophes = ((frontmatter + prose).match(STRAIGHT_APOSTROPHE) ?? []).length;
  return result;
}

async function markdown(dir: string): Promise<string[]> {
  try {
    return (await readdir(dir)).filter((name) => name.endsWith('.md')).sort();
  } catch {
    return [];
  }
}

const contentRoot = path.resolve(process.env.CONTENT_DIR ?? 'content');
const only = process.argv.slice(2).find((arg) => !arg.startsWith('--'));

let locales: string[] = [];
try {
  locales = (await readdir(contentRoot, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory() && LOCALE_PATTERN.test(entry.name))
    .map((entry) => entry.name)
    .sort();
} catch {
  // папки контента нет — ниже будут ошибки загрузчика
}

const errors: string[] = [];
const warnings: string[] = [];
let checked = 0;

for (const lang of locales) {
  const coursesDir = path.join(contentRoot, lang, 'courses');
  const slugs = (await readdir(coursesDir, { withFileTypes: true }).catch(() => []))
    .filter((entry) => entry.isDirectory() && (!only || entry.name === only))
    .map((entry) => entry.name)
    .sort();
  for (const slug of slugs) {
    for (const kind of ['lessons', 'homework'] as const) {
      for (const name of await markdown(path.join(coursesDir, slug, kind))) {
        const translatedFile = path.join(coursesDir, slug, kind, name);
        const sourceFile = path.join(contentRoot, 'courses', slug, kind, name);
        const where = `${lang}/courses/${slug}/${kind}/${name}`;
        let source: string;
        try {
          source = await readFile(sourceFile, 'utf8');
        } catch {
          errors.push(`${where} — нет файла-оригинала courses/${slug}/${kind}/${name}`);
          continue;
        }
        checked += 1;
        const original = statsOf(source);
        const translated = statsOf(await readFile(translatedFile, 'utf8'));
        if (original.fences !== translated.fences) {
          errors.push(`${where} — блоков кода ${translated.fences / 2}, в оригинале ${original.fences / 2}`);
        }
        if (original.h2 !== translated.h2 || original.h3 !== translated.h3) {
          errors.push(`${where} — заголовков ${translated.h2}+${translated.h3}, в оригинале ${original.h2}+${original.h3}`);
        }
        if (original.tasks !== translated.tasks) {
          errors.push(`${where} — чекбоксов ${translated.tasks}, в оригинале ${original.tasks}`);
        }
        if (original.keys.sort().join() !== translated.keys.slice().sort().join()) {
          errors.push(`${where} — ключи frontmatter отличаются: ${translated.keys.join(', ')} вместо ${original.keys.join(', ')}`);
        }
        if (original.dollars !== translated.dollars) {
          errors.push(`${where} — знаков $: ${translated.dollars}, в оригинале ${original.dollars} — похоже, пострадал код`);
        }
        if (original.ticks !== translated.ticks) {
          warnings.push(`${where} — обратных кавычек ${translated.ticks}, в оригинале ${original.ticks} — проверьте разметку кода`);
        }
        const cyrillicShare = original.cyrillic ? translated.cyrillic / original.cyrillic : 0;
        if (cyrillicShare > 0.05) {
          errors.push(`${where} — осталась кириллица: ${translated.cyrillic} знаков (${Math.round(cyrillicShare * 100)}% от оригинала)`);
        } else if (translated.cyrillic > 0) {
          warnings.push(`${where} — кириллица: ${translated.cyrillic} знаков`);
        }
        if (translated.apostrophes > 0) warnings.push(`${where} — прямой апостроф вместо ʻ и ʼ: ${translated.apostrophes}`);
        const ratio = original.words ? translated.words / original.words : 0;
        if (ratio && (ratio < 0.7 || ratio > 1.4)) {
          warnings.push(`${where} — объём ${translated.words} слов против ${original.words} в оригинале`);
        }
        const lost = original.links.filter((url) => !translated.links.includes(url));
        const added = translated.links.filter((url) => !original.links.includes(url));
        if (lost.length || added.length) {
          warnings.push(`${where} — ссылки отличаются: пропущены ${lost.length}, добавлены ${added.length}`);
        }
      }
    }
    const courseFile = path.join(coursesDir, slug, 'course.json');
    if (!(await readFile(courseFile, 'utf8').then(() => true, () => false))) {
      warnings.push(`${lang}/courses/${slug}/course.json — карточка курса не переведена`);
    }
  }
}

for (const warning of warnings) console.warn(`  внимание: ${warning}`);
for (const error of errors) console.error(`  ошибка:   ${error}`);
console.log(`Переводы: языков ${locales.length} (${locales.join(', ') || 'нет'}), проверено файлов ${checked}, ошибок ${errors.length}, предупреждений ${warnings.length}.`);
process.exit(errors.length > 0 ? 1 : 0);
