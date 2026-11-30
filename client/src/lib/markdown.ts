/** Лёгкие помощники для работы с Markdown-исходником: не тянут рендерер. */

export interface Heading {
  level: 2 | 3;
  text: string;
  id: string;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`«»"'*_[\]()]/g, '')
    .replace(/[^a-zа-яё0-9]+/gi, '-')
    .replace(/^-+|-+$/g, '');
}

const TASK_LINE = /^\s*[-*] \[[ xX]\]/;
const FENCE = '```';

/** Проходит по строкам вне блоков кода. */
function eachProseLine(source: string, visit: (line: string, number: number) => void): void {
  let inFence = false;
  source.split('\n').forEach((line, index) => {
    if (line.startsWith(FENCE)) inFence = !inFence;
    else if (!inFence) visit(line, index + 1);
  });
}

/** Заголовки второго и третьего уровня из исходника — для содержания урока. */
export function headingsOf(source: string): Heading[] {
  const headings: Heading[] = [];
  const used = new Map<string, number>();
  eachProseLine(source, (line) => {
    const match = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (!match) return;
    const base = slugify(match[2]);
    const count = used.get(base) ?? 0;
    used.set(base, count + 1);
    headings.push({
      level: match[1].length as 2 | 3,
      text: match[2].replace(/[`*_]/g, ''),
      id: count ? `${base}-${count + 1}` : base,
    });
  });
  return headings;
}

/** Сколько чекбоксов в документе. */
export function countTasks(source: string): number {
  let total = 0;
  eachProseLine(source, (line) => {
    if (TASK_LINE.test(line)) total += 1;
  });
  return total;
}

/** Номера строк → порядковые номера чекбоксов. */
export function taskIndex(source: string): Map<number, number> {
  const map = new Map<number, number>();
  let index = 0;
  eachProseLine(source, (line, number) => {
    if (TASK_LINE.test(line)) map.set(number, index++);
  });
  return map;
}
