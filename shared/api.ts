import type { Difficulty, IconId, Level, Resource, Tint } from './schema.js';

/** Формы данных, которые сервер отдаёт клиенту. */

export interface CourseSummary {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  icon: IconId;
  tint: Tint;
  level: Level;
  /** Часы из course.json либо оценка по длительности уроков (плюс домашки). */
  hours: number;
  lessonCount: number;
  homeworkCount: number;
  durationMinutes: number;
  youWillBuild: string[];
  /** Язык текста карточки: если перевода нет — язык оригинала. */
  lang: string;
}

export type RoadmapNode =
  | { type: 'course'; id: string; course: CourseSummary }
  | { type: 'milestone'; id: string; title: string; description?: string; href?: string };

export interface RoadmapStage {
  id: string;
  title: string;
  description: string;
  items: RoadmapNode[];
}

export type RoadmapExtra =
  | { type: 'link'; id: string; title: string; url: string; note?: string; attachTo: string }
  | { type: 'note'; id: string; text: string; attachTo: string };

export interface RoadmapStats {
  courses: number;
  lessons: number;
  homework: number;
  hours: number;
}

export interface RoadmapPayload {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  stages: RoadmapStage[];
  extras: RoadmapExtra[];
  stats: RoadmapStats;
  /** Языки сайта; первый — основной. */
  locales: string[];
}

export interface LessonSummary {
  slug: string;
  number: number;
  title: string;
  summary: string;
  duration: number;
  tags: string[];
  hasHomework: boolean;
  /** Язык текста: если перевода нет — язык оригинала. */
  lang: string;
}

export interface HomeworkSummary {
  slug: string;
  title: string;
  summary: string;
  difficulty: Difficulty;
  estimate: number;
  lessonSlug: string | null;
  /** Язык текста: если перевода нет — язык оригинала. */
  lang: string;
}

export interface CoursePayload extends CourseSummary {
  lessons: LessonSummary[];
  /** Самостоятельные работы курса (не привязаны к уроку), например итоговый проект. */
  homework: HomeworkSummary[];
  resources: Resource[];
}

export interface LessonPayload extends LessonSummary {
  courseSlug: string;
  courseTitle: string;
  body: string;
  resources: Resource[];
  homework: (HomeworkSummary & { body: string }) | null;
  prev: { slug: string; title: string } | null;
  next: { slug: string; title: string } | null;
}

export interface HomeworkPayload extends HomeworkSummary {
  courseSlug: string;
  courseTitle: string;
  body: string;
}

export type SearchEntry =
  | { type: 'lesson'; courseSlug: string; courseTitle: string; slug: string; number: number; title: string; summary: string; tags: string[]; text: string }
  | {
      type: 'homework';
      courseSlug: string;
      courseTitle: string;
      slug: string;
      /** Урок, к которому крепится задание, или null для самостоятельной работы курса. */
      lessonSlug: string | null;
      title: string;
      summary: string;
      tags: string[];
      text: string;
    }
  | { type: 'course'; courseSlug: string; courseTitle: string; slug: string; title: string; summary: string; tags: string[]; text: string };

export interface SitePayload {
  name: string;
  tagline: string;
  contacts: { title: string; url: string }[];
  /** Языки сайта; первый — основной. */
  locales: string[];
}
