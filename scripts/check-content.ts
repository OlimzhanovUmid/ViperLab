import path from 'node:path';
import { loadContent } from '../server/content/loader.js';

/**
 * Проверяет content/ и печатает ошибки. Код выхода 1 — если контент сломан.
 *   npm run content:check            всё содержимое
 *   npm run content:check html-css   только один курс (для авторов)
 */

const args = process.argv.slice(2);
const only = args.find((arg) => !arg.startsWith('--'));
const root = path.resolve(process.env.CONTENT_DIR ?? 'content');

const result = await loadContent(root);
const inScope = (message: string) => (only ? message.includes(`courses/${only}/`) : true);
const errors = ('errors' in result ? result.errors : []).filter(inScope);
const warnings = result.warnings.filter(inScope);

if (result.ok && !only) {
  const { roadmap, courses } = result.data;
  const lessons = courses.reduce((sum, course) => sum + course.lessons.length, 0);
  const homework =
    courses.reduce((sum, course) => sum + course.homework.length, 0) +
    courses.reduce((sum, course) => sum + course.lessons.filter((lesson) => lesson.homework).length, 0);
  console.log(`Ок: роадмап «${roadmap.title}», ${roadmap.stages.length} этапов, ${courses.length} курсов, ${lessons} уроков, ${homework} домашних заданий.`);
} else if (errors.length === 0) {
  const course = result.ok ? result.data.courses.find((item) => item.slug === only) : undefined;
  const count = course
    ? `${course.lessons.length} уроков, ${course.lessons.filter((lesson) => lesson.homework).length + course.homework.length} домашних заданий.`
    : '';
  console.log(`Ок: курс ${only}${course ? ` — ${count}` : ''}`);
}

for (const warning of warnings) console.warn(`  внимание: ${warning}`);
for (const error of errors) console.error(`  ошибка:   ${error}`);
process.exit(errors.length > 0 ? 1 : 0);
