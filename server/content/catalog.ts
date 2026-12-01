import type {
  CoursePayload,
  CourseSummary,
  HomeworkPayload,
  HomeworkSummary,
  LessonPayload,
  LessonSummary,
  RoadmapPayload,
  SearchEntry,
  SitePayload,
} from '../../shared/api.js';
import { mergeResources, type ContentData, type LoadedCourse, type LoadedHomework, type LoadedLesson } from './loader.js';

/** Из Markdown — компактный обычный текст для поиска. */
export function markdownToText(markdown: string, limit = 1200): string {
  const text = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^:::.*$/gm, ' ')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[*_~>|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return text.length > limit ? `${text.slice(0, limit).trimEnd()}…` : text;
}

export function lessonSummary(lesson: LoadedLesson): LessonSummary {
  return {
    slug: lesson.slug,
    number: lesson.number,
    title: lesson.meta.title,
    summary: lesson.meta.summary,
    duration: lesson.meta.duration,
    tags: lesson.meta.tags,
    hasHomework: lesson.homework !== null,
    lang: lesson.lang,
  };
}

export function homeworkSummary(homework: LoadedHomework): HomeworkSummary {
  return {
    slug: homework.slug,
    title: homework.meta.title,
    summary: homework.meta.summary ?? '',
    difficulty: homework.meta.difficulty,
    estimate: homework.meta.estimate,
    lessonSlug: homework.lessonSlug,
    lang: homework.lang,
  };
}

export function courseSummary(course: LoadedCourse): CourseSummary {
  const lessonHomework = course.lessons.flatMap((lesson) => (lesson.homework ? [lesson.homework] : []));
  const allHomework = [...lessonHomework, ...course.homework];
  const durationMinutes =
    course.lessons.reduce((sum, lesson) => sum + lesson.meta.duration, 0) + allHomework.reduce((sum, item) => sum + item.meta.estimate, 0);
  return {
    slug: course.slug,
    title: course.meta.title,
    tagline: course.meta.tagline,
    description: course.meta.description,
    icon: course.meta.icon,
    tint: course.meta.tint,
    level: course.meta.level,
    hours: course.meta.hours ?? Math.max(1, Math.round(durationMinutes / 60)),
    lessonCount: course.lessons.length,
    homeworkCount: allHomework.length,
    durationMinutes,
    youWillBuild: course.meta.youWillBuild,
    lang: course.lang,
  };
}

export function roadmapPayload(data: ContentData): RoadmapPayload {
  const bySlug = new Map(data.courses.map((course) => [course.slug, course]));
  const stages = data.roadmap.stages.map((stage) => ({
    id: stage.id,
    title: stage.title,
    description: stage.description,
    items: stage.items.map((item, index) =>
      item.type === 'course'
        ? { type: 'course' as const, id: `course-${item.course}`, course: courseSummary(bySlug.get(item.course)!) }
        : {
            type: 'milestone' as const,
            id: `milestone-${stage.id}-${index}`,
            title: item.title,
            description: item.description,
            href: item.href,
          },
    ),
  }));
  const courses = stages.flatMap((stage) => stage.items.filter((item) => item.type === 'course'));
  return {
    slug: data.roadmap.slug,
    title: data.roadmap.title,
    shortTitle: data.roadmap.shortTitle,
    description: data.roadmap.description,
    stages,
    extras: data.roadmap.extras.map((extra, index) =>
      extra.type === 'link'
        ? { type: 'link', id: `extra-${index}`, title: extra.title, url: extra.url, note: extra.note, attachTo: extra.attachTo }
        : { type: 'note', id: `extra-${index}`, text: extra.text, attachTo: extra.attachTo },
    ),
    stats: {
      courses: courses.length,
      lessons: courses.reduce((sum, item) => sum + (item.type === 'course' ? item.course.lessonCount : 0), 0),
      homework: courses.reduce((sum, item) => sum + (item.type === 'course' ? item.course.homeworkCount : 0), 0),
      hours: courses.reduce((sum, item) => sum + (item.type === 'course' ? item.course.hours : 0), 0),
    },
    locales: data.locales,
  };
}

export function sitePayload(data: ContentData): SitePayload {
  return { ...data.site, locales: data.locales };
}

export function coursePayload(course: LoadedCourse): CoursePayload {
  return {
    ...courseSummary(course),
    lessons: course.lessons.map(lessonSummary),
    homework: course.homework.map(homeworkSummary),
    resources: course.meta.resources,
  };
}

export function lessonPayload(course: LoadedCourse, lesson: LoadedLesson): LessonPayload {
  const index = course.lessons.indexOf(lesson);
  const prev = course.lessons[index - 1];
  const next = course.lessons[index + 1];
  return {
    ...lessonSummary(lesson),
    courseSlug: course.slug,
    courseTitle: course.meta.title,
    body: lesson.body,
    resources: lesson.meta.resources,
    homework: lesson.homework ? { ...homeworkSummary(lesson.homework), body: lesson.homework.body } : null,
    prev: prev ? { slug: prev.slug, title: prev.meta.title } : null,
    next: next ? { slug: next.slug, title: next.meta.title } : null,
  };
}

export function homeworkPayload(course: LoadedCourse, homework: LoadedHomework): HomeworkPayload {
  return {
    ...homeworkSummary(homework),
    courseSlug: course.slug,
    courseTitle: course.meta.title,
    body: homework.body,
  };
}

/** Служебные слова в индексе поиска — на языке сайта: по ним ищут «курс» или «uy vazifasi». */
const SEARCH_LABELS: Record<string, { course: string; homework: string; project: string; homeworkOf: string }> = {
  ru: { course: 'курс', homework: 'домашнее задание', project: 'проект', homeworkOf: 'Домашнее задание к уроку «{title}»' },
  uz: { course: 'kurs', homework: 'uy vazifasi', project: 'loyiha', homeworkOf: '«{title}» darsining uy vazifasi' },
};

export function searchIndex(data: ContentData): SearchEntry[] {
  const entries: SearchEntry[] = [];
  const labels = SEARCH_LABELS[data.lang] ?? SEARCH_LABELS.ru;
  for (const course of data.courses) {
    const courseTitle = course.meta.title;
    entries.push({
      type: 'course',
      courseSlug: course.slug,
      courseTitle,
      slug: course.slug,
      title: course.meta.title,
      summary: course.meta.tagline,
      tags: [course.meta.level, labels.course],
      text: markdownToText(course.meta.description, 600),
    });
    for (const lesson of course.lessons) {
      entries.push({
        type: 'lesson',
        courseSlug: course.slug,
        courseTitle,
        slug: lesson.slug,
        number: lesson.number,
        title: lesson.meta.title,
        summary: lesson.meta.summary,
        tags: lesson.meta.tags,
        text: markdownToText(lesson.body, 1500),
      });
      if (lesson.homework) {
        entries.push({
          type: 'homework',
          courseSlug: course.slug,
          courseTitle,
          slug: lesson.homework.slug,
          lessonSlug: lesson.slug,
          title: lesson.homework.meta.title,
          summary: lesson.homework.meta.summary ?? labels.homeworkOf.replace('{title}', lesson.meta.title),
          tags: [labels.homework, ...lesson.meta.tags],
          text: markdownToText(lesson.homework.body, 800),
        });
      }
    }
    for (const item of course.homework) {
      entries.push({
        type: 'homework',
        courseSlug: course.slug,
        courseTitle,
        slug: item.slug,
        lessonSlug: null,
        title: item.meta.title,
        summary: item.meta.summary ?? '',
        tags: [labels.homework, labels.project],
        text: markdownToText(item.body, 800),
      });
    }
  }
  return entries;
}

export { mergeResources };
