import path from 'node:path';
import { loadContent } from '../server/content/loader.js';
import { DEFAULT_LANG } from '../shared/schema.js';

/**
 * Проверяет content/ (оригинал и переводы) и печатает ошибки. Код выхода 1 — если контент сломан.
 *   npm run content:check            всё содержимое
 *   npm run content:check html-css   только один курс, включая его переводы (для авторов)
 */

const args = process.argv.slice(2);
const only = args.find((arg) => !arg.startsWith('--'));
const root = path.resolve(process.env.CONTENT_DIR ?? 'content');

const result = await loadContent(root);
const inScope = (message: string) => (only ? message.includes(`courses/${only}/`) : true);
const errors = ('errors' in result ? result.errors : []).filter(inScope);
const warnings = result.warnings.filter(inScope);

/** Сколько файлов курса переведено: «уроков 3 из 14, домашних заданий 1 из 10». */
function coverage(lang: string, courseSlug: string): string {
  const course = result.ok ? result.data.courses.find((item) => item.slug === courseSlug) : undefined;
  const translated = result.ok ? result.data.translations[lang]?.courses.get(courseSlug) : undefined;
  if (!course) return lang;
  const homework = course.lessons.filter((lesson) => lesson.homework).length + course.homework.length;
  return `${lang}: уроков ${translated?.lessons.size ?? 0} из ${course.lessons.length}, домашних заданий ${translated?.homework.size ?? 0} из ${homework}`;
}

if (result.ok && !only) {
  const { roadmap, courses, locales, translations } = result.data;
  const lessons = courses.reduce((sum, course) => sum + course.lessons.length, 0);
  const homework =
    courses.reduce((sum, course) => sum + course.homework.length, 0) +
    courses.reduce((sum, course) => sum + course.lessons.filter((lesson) => lesson.homework).length, 0);
  const total = lessons + homework;
  const translated = locales
    .filter((lang) => lang !== DEFAULT_LANG)
    .map((lang) => {
      let done = 0;
      for (const course of translations[lang]?.courses.values() ?? []) done += course.lessons.size + course.homework.size;
      return `${lang} — ${done} файлов из ${total}`;
    });
  console.log(
    `Ок: роадмап «${roadmap.title}», ${roadmap.stages.length} этапов, ${courses.length} курсов, ${lessons} уроков, ${homework} домашних заданий, языки: ${locales.join(', ')}${
      translated.length ? ` (переведено: ${translated.join(', ')})` : ''
    }.`,
  );
} else if (errors.length === 0) {
  const course = result.ok ? result.data.courses.find((item) => item.slug === only) : undefined;
  const count = course
    ? `${course.lessons.length} уроков, ${course.lessons.filter((lesson) => lesson.homework).length + course.homework.length} домашних заданий.`
    : '';
  console.log(`Ок: курс ${only}${course ? ` — ${count}` : ''}`);
  if (result.ok && course) {
    for (const lang of result.data.locales.filter((item) => item !== DEFAULT_LANG)) console.log(`  переводы: ${coverage(lang, course.slug)}`);
  }
}

for (const warning of warnings) console.warn(`  внимание: ${warning}`);
for (const error of errors) console.error(`  ошибка:   ${error}`);
process.exit(errors.length > 0 ? 1 : 0);
