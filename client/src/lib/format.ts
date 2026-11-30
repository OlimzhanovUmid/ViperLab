import type { Difficulty, Level, ResourceType } from '../../../shared/schema';

/** Число с правильной формой слова: plural(3, 'урок', 'урока', 'уроков') → «3 урока». */
export function plural(count: number, one: string, few: string, many: string): string {
  const abs = Math.abs(count) % 100;
  const last = abs % 10;
  if (abs > 10 && abs < 20) return many;
  if (last === 1) return one;
  if (last >= 2 && last <= 4) return few;
  return many;
}

export function countLabel(count: number, one: string, few: string, many: string): string {
  return `${count} ${plural(count, one, few, many)}`;
}

/** 45 → «45 мин», 90 → «1 ч 30 мин», 120 → «2 ч». */
export function formatMinutes(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return `${rest} мин`;
  if (rest === 0) return `${hours} ч`;
  return `${hours} ч ${rest} мин`;
}

/** 7 → «≈ 7 ч». */
export function formatHours(hours: number): string {
  return `≈ ${Math.round(hours)} ч`;
}

export function percent(part: number, total: number): number {
  if (total <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((part / total) * 100)));
}

export const LEVEL_LABEL: Record<Level, string> = {
  starter: 'С нуля',
  core: 'Ядро профессии',
  pro: 'Уверенный уровень',
};

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  easy: 'Легко',
  normal: 'Средне',
  hard: 'Сложно',
};

export const RESOURCE_TYPE_LABEL: Record<ResourceType, string> = {
  docs: 'Документация',
  article: 'Статья',
  video: 'Видео',
  course: 'Курс',
  playground: 'Тренажёр',
  tutorial: 'Учебник',
  tool: 'Инструмент',
  book: 'Книга',
};

export const RESOURCE_TYPE_LABEL_SHORT: Record<ResourceType, string> = {
  docs: 'Доки',
  article: 'Статья',
  video: 'Видео',
  course: 'Курс',
  playground: 'Тренажёр',
  tutorial: 'Учебник',
  tool: 'Инструмент',
  book: 'Книга',
};
