import { useSyncExternalStore } from 'react';

/**
 * Прогресс хранится в браузере: сайт бесплатный и работает без регистрации.
 * Ключ урока — «курс/урок», ключ чекбокса — документ и порядковый номер пункта.
 */

const KEY = 'viperlab.progress.v1';

export interface ProgressState {
  lessons: Record<string, true>;
  /** docKey → номера отмеченных чекбоксов внутри документа. */
  checks: Record<string, number[]>;
  /** Курс, отмеченный пройденным вручную. */
  courseDone: Record<string, true>;
  updatedAt: number;
}

const EMPTY: ProgressState = { lessons: {}, checks: {}, courseDone: {}, updatedAt: 0 };

let state: ProgressState = EMPTY;
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Читает сохранённый прогресс, отбрасывая всё, что не похоже на правду. */
export function loadProgress(): void {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      state = EMPTY;
      return;
    }
    const parsed: unknown = JSON.parse(raw);
    const lessons: Record<string, true> = {};
    const checks: Record<string, number[]> = {};
    const courseDone: Record<string, true> = {};
    if (isRecord(parsed)) {
      if (isRecord(parsed.lessons)) {
        for (const key of Object.keys(parsed.lessons)) lessons[key] = true;
      }
      if (isRecord(parsed.checks)) {
        for (const [key, list] of Object.entries(parsed.checks)) {
          if (Array.isArray(list)) checks[key] = list.filter((n): n is number => Number.isInteger(n) && n >= 0);
        }
      }
      if (isRecord(parsed.courseDone)) {
        for (const key of Object.keys(parsed.courseDone)) courseDone[key] = true;
      }
    }
    state = { lessons, checks, courseDone, updatedAt: isRecord(parsed) && typeof parsed.updatedAt === 'number' ? parsed.updatedAt : 0 };
  } catch {
    state = EMPTY;
  }
}

function update(recipe: (previous: ProgressState) => ProgressState): void {
  state = recipe(state);
  emit();
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Хранилище недоступно (приватный режим, квота) — прогресс живёт до перезагрузки.
  }
}

export const lessonKey = (courseSlug: string, lessonSlug: string) => `${courseSlug}/${lessonSlug}`;

export function isLessonDone(progress: ProgressState, courseSlug: string, lessonSlug: string): boolean {
  return progress.lessons[lessonKey(courseSlug, lessonSlug)] === true;
}

export function toggleLesson(courseSlug: string, lessonSlug: string): void {
  const key = lessonKey(courseSlug, lessonSlug);
  update((previous) => {
    const lessons = { ...previous.lessons };
    if (lessons[key]) delete lessons[key];
    else lessons[key] = true;
    return { ...previous, lessons, updatedAt: Date.now() };
  });
}

export function isChecked(progress: ProgressState, docKey: string, index: number): boolean {
  return progress.checks[docKey]?.includes(index) === true;
}

export function setCheck(docKey: string, index: number, checked: boolean): void {
  update((previous) => {
    const current = previous.checks[docKey] ?? [];
    const next = checked ? [...new Set([...current, index])].sort((a, b) => a - b) : current.filter((n) => n !== index);
    const checks = { ...previous.checks };
    if (next.length) checks[docKey] = next;
    else delete checks[docKey];
    return { ...previous, checks, updatedAt: Date.now() };
  });
}

export function isCourseManuallyDone(progress: ProgressState, courseSlug: string): boolean {
  return progress.courseDone[courseSlug] === true;
}

export function toggleCourseDone(courseSlug: string): void {
  update((previous) => {
    const courseDone = { ...previous.courseDone };
    if (courseDone[courseSlug]) delete courseDone[courseSlug];
    else courseDone[courseSlug] = true;
    return { ...previous, courseDone, updatedAt: Date.now() };
  });
}

/** Сколько уроков курса пройдено. */
export function doneLessons(progress: ProgressState, courseSlug: string): number {
  const prefix = `${courseSlug}/`;
  return Object.keys(progress.lessons).filter((key) => key.startsWith(prefix) && !key.slice(prefix.length).includes('/')).length;
}

export function clearCourseProgress(courseSlug: string): void {
  const prefix = `${courseSlug}/`;
  update((previous) => {
    const strip = <T,>(record: Record<string, T>) => Object.fromEntries(Object.entries(record).filter(([key]) => !key.startsWith(prefix)));
    return {
      lessons: strip(previous.lessons),
      checks: strip(previous.checks),
      courseDone: Object.fromEntries(Object.entries(previous.courseDone).filter(([key]) => key !== courseSlug)),
      updatedAt: Date.now(),
    };
  });
}

export function resetAllProgress(): void {
  update(() => ({ lessons: {}, checks: {}, courseDone: {}, updatedAt: Date.now() }));
}

export function exportProgress(): string {
  return JSON.stringify({ ...state, exportedAt: new Date().toISOString() }, null, 2);
}

export function importProgress(json: string): boolean {
  try {
    const parsed: unknown = JSON.parse(json);
    if (!isRecord(parsed) || !isRecord(parsed.lessons)) return false;
    const checks = isRecord(parsed.checks) ? parsed.checks : {};
    const courseDone = isRecord(parsed.courseDone) ? parsed.courseDone : {};
    update((previous) => ({
      lessons: { ...previous.lessons, ...(parsed.lessons as Record<string, true>) },
      checks: { ...previous.checks, ...(checks as Record<string, number[]>) },
      courseDone: { ...previous.courseDone, ...(courseDone as Record<string, true>) },
      updatedAt: Date.now(),
    }));
    return true;
  } catch {
    return false;
  }
}

export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, () => state, () => state);
}

loadProgress();
