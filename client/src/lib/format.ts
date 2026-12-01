import { plural, t, type StringKey } from './i18n';
import type { Difficulty, Level, ResourceType } from '../../../shared/schema';

export { plural };

/** Число с формой слова: countLabel(3, 'урок', 'урока', 'уроков') → «3 урока». */
export function countLabel(count: number, one: StringKey, few: StringKey, many: StringKey): string {
  return `${count} ${plural(count, one, few, many)}`;
}

/** 45 → «45 мин», 90 → «1 ч 30 мин», 120 → «2 ч». */
export function formatMinutes(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return `${rest} ${t('мин')}`;
  if (rest === 0) return `${hours} ${t('ч')}`;
  return `${hours} ${t('ч')} ${rest} ${t('мин')}`;
}

/** 7 → «≈ 7 ч». */
export function formatHours(hours: number): string {
  return `≈ ${Math.round(hours)} ${t('ч')}`;
}

export function percent(part: number, total: number): number {
  if (total <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((part / total) * 100)));
}

/** Подписи на языке интерфейса: t(LEVEL_LABEL[course.level]). */
export const LEVEL_LABEL: Record<Level, StringKey> = {
  starter: 'С нуля',
  core: 'Ядро профессии',
  pro: 'Уверенный уровень',
};

export const DIFFICULTY_LABEL: Record<Difficulty, StringKey> = {
  easy: 'Легко',
  normal: 'Средне',
  hard: 'Сложно',
};

export const RESOURCE_TYPE_LABEL: Record<ResourceType, StringKey> = {
  docs: 'Документация',
  article: 'Статья',
  video: 'Видео',
  course: 'Курс',
  playground: 'Тренажёр',
  tutorial: 'Учебник',
  tool: 'Инструмент',
  book: 'Книга',
};

export const RESOURCE_TYPE_LABEL_SHORT: Record<ResourceType, StringKey> = {
  docs: 'Доки',
  article: 'Статья',
  video: 'Видео',
  course: 'Курс',
  playground: 'Тренажёр',
  tutorial: 'Учебник',
  tool: 'Инструмент',
  book: 'Книга',
};
