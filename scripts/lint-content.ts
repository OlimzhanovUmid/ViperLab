import path from 'node:path';
import { readdir, readFile } from 'node:fs/promises';

/**
 * Мягкая проверка качества контента — не формат, а авторские правила из docs/AUTHORING.md.
 * Ошибок не создаёт, только перечисляет замечания. Код выхода всегда 0.
 * Проверяет оригиналы и переводы; у каждого языка свои названия разделов.
 *   npm run content:lint            все курсы, все языки
 *   npm run content:lint react      один курс
 */

const SECTIONS: Record<string, { lesson: string[]; homework: string[] }> = {
  ru: { lesson: ['Теория', 'Практика', 'Самопроверка'], homework: ['Задача', 'Что нужно сделать', 'Критерии готовности', 'Как сдать'] },
  uz: { lesson: ['Nazariya', 'Amaliyot', "Oʻz-oʻzini tekshirish"], homework: ['Vazifa', 'Nima qilish kerak', 'Tayyorlik mezonlari', 'Qanday topshirish kerak'] },
};
const CALLOUT = /^:::(\w+)(.*)$/;
const EMOJI = /\p{Extended_Pictographic}/u;
const FENCE = '```';

interface Note {
  file: string;
  message: string;
}

const notes: Note[] = [];
const add = (file: string, message: string) => notes.push({ file, message });

const sectionsOf = (body: string): string[] => {
  const names: string[] = [];
  let inFence = false;
  for (const line of body.split('\n')) {
    if (line.startsWith(FENCE)) inFence = !inFence;
    else if (!inFence) {
      const match = /^##\s+(.+?)\s*$/.exec(line);
      if (match) names.push(match[1]);
    }
  }
  return names;
};

const wordCount = (body: string): number => {
  let inFence = false;
  let words = 0;
  for (const line of body.split('\n')) {
    if (line.startsWith(FENCE)) {
      inFence = !inFence;
      continue;
    }
    if (!inFence) words += line.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
  }
  return words;
};

const checkMarkdown = async (file: string, kind: 'lesson' | 'homework', attached = false, lang = 'ru') => {
  const source = await readFile(file, 'utf8');
  const body = source.replace(/^---\n[\s\S]*?\n---\n/, '');
  const where = path.relative(process.cwd(), file).split(path.sep).join('/');

  if (EMOJI.test(source)) add(where, 'есть эмодзи — в контенте их быть не должно');
  if (/[\u00AD\u200B\uFEFF]/.test(source)) add(where, 'есть невидимые символы (мягкий перенос, нулевая ширина)');

  // Блоки кода: длина, язык и имя файла.
  let inFence = false;
  let fenceLines = 0;
  let fenceHeader = '';
  source.split('\n').forEach((line) => {
    if (line.startsWith(FENCE)) {
      if (inFence) {
        if (fenceLines > 34) add(where, `блок кода длиннее 30 строк (${fenceLines}): ${fenceHeader || 'без языка'}`);
        inFence = false;
      } else {
        inFence = true;
        fenceLines = 0;
        fenceHeader = line.slice(3).trim();
        if (!fenceHeader) add(where, 'у блока кода не указан язык');
      }
      return;
    }
    if (inFence) fenceLines += 1;
  });

  // Коллауты: известный вид, есть заголовок, закрыт.
  let openCallout = '';
  let prose = true;
  source.split('\n').forEach((line) => {
    if (line.startsWith(FENCE)) prose = !prose;
    if (!prose) return;
    const trimmed = line.trim();
    if (trimmed === ':::') {
      if (!openCallout) add(where, 'лишнее закрытие коллаута `:::`');
      openCallout = '';
      return;
    }
    const match = CALLOUT.exec(trimmed);
    if (!match) return;
    if (openCallout) add(where, `коллаут :::${openCallout} не закрыт перед :::${match[1]}`);
    openCallout = match[1];
    if (!['tip', 'note', 'warning', 'task', 'definition'].includes(match[1])) add(where, `неизвестный вид коллаута :::${match[1]}`);
    if (!match[2].trim()) add(where, `у коллаута :::${match[1]} нет заголовка в первой строке`);
  });
  if (openCallout) add(where, `коллаут :::${openCallout} не закрыт`);

  const sections = sectionsOf(body);
  const expected = SECTIONS[lang]?.[kind === 'lesson' ? 'lesson' : 'homework'] ?? SECTIONS.ru[kind === 'lesson' ? 'lesson' : 'homework'];
  for (const name of expected) {
    // Домашка внутри урока продолжает его текст, поэтому «Задачу» в ней не требуем.
    if (attached && name === 'Задача') continue;
    if (!sections.includes(name)) add(where, `нет раздела «## ${name}»`);
  }
  const tasks = body.split('\n').filter((line) => /^\s*[-*] \[[ xX]\]/.test(line)).length;
  if (kind === 'lesson' && tasks < 3) add(where, `в «Самопроверке» мало чекбоксов (${tasks})`);
  if (kind === 'homework' && tasks < 5) add(where, `в домашке мало чекбоксов (${tasks})`);

  const words = wordCount(body);
  if (kind === 'lesson' && (words < 350 || words > 1000)) add(where, `объём текста ${words} слов (ожидается 400–800)`);
  if (kind === 'homework' && (words < 120 || words > 450)) add(where, `объём текста ${words} слов (ожидается 150–300)`);
};

async function main(): Promise<void> {
  const only = process.argv.slice(2).find((arg) => !arg.startsWith('--'));
  // Читаем файлы напрямую, а не через загрузчик: так линтер работает и тогда,
  // когда контент ещё пишется и другие курсы не проходят строгую проверку.
  const contentRoot = path.resolve(process.env.CONTENT_DIR ?? 'content');
  const markdown = async (dir: string): Promise<string[]> => {
    try {
      return (await readdir(dir)).filter((name) => name.endsWith('.md')).sort().map((name) => path.join(dir, name));
    } catch {
      return [];
    }
  };
  // Оригинал — в content/courses, переводы — в content/<язык>/courses.
  const languages = ['ru'];
  for (const entry of await readdir(contentRoot, { withFileTypes: true }).catch(() => [])) {
    if (entry.isDirectory() && /^[a-z]{2}(?:-[a-z]{2})?$/.test(entry.name) && SECTIONS[entry.name]) languages.push(entry.name);
  }
  for (const lang of languages) {
    const root = path.join(contentRoot, lang === 'ru' ? '' : lang, 'courses');
    const slugs = only ? [only] : (await readdir(root)).filter((name) => !name.startsWith('.')).sort();
    for (const slug of slugs) {
      const lessons = await markdown(path.join(root, slug, 'lessons'));
      const homework = await markdown(path.join(root, slug, 'homework'));
      // Домашка с тем же именем, что урок, — продолжение урока: раздел «Задача» в ней не обязателен.
      // В переводе урок может быть ещё не переведён, поэтому сверяемся и с уроками оригинала.
      const lessonNames = new Set(
        [...lessons, ...(await markdown(path.join(contentRoot, 'courses', slug, 'lessons')))].map((file) => path.basename(file)),
      );
      for (const file of lessons) await checkMarkdown(file, 'lesson', false, lang);
      for (const file of homework) await checkMarkdown(file, 'homework', lessonNames.has(path.basename(file)), lang);
    }
  }
  if (notes.length === 0) {
    console.log('Замечаний нет.');
    return;
  }
  const byFile = new Map<string, string[]>();
  for (const note of notes) byFile.set(note.file, [...(byFile.get(note.file) ?? []), note.message]);
  for (const [file, messages] of byFile) {
    console.log(`\n${file}`);
    for (const message of messages) console.log(`  - ${message}`);
  }
  console.log(`\nВсего замечаний: ${notes.length} в ${byFile.size} файлах.`);
}

void main();
