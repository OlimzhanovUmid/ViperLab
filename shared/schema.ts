import { z } from 'zod';

/**
 * Схемы контента — единственный источник правды о формате.
 * Сервер валидирует ими файлы из content/, клиент берёт отсюда только типы.
 */

export const TINTS = ['mint', 'sky', 'lilac', 'amber', 'coral', 'teal', 'rose', 'sand'] as const;
export const ICONS = ['layout', 'braces', 'git', 'component', 'type', 'palette', 'bolt', 'layers', 'lock', 'server'] as const;
export const LEVELS = ['starter', 'core', 'pro'] as const;
export const RESOURCE_TYPES = ['docs', 'article', 'video', 'course', 'playground', 'tutorial', 'tool', 'book'] as const;
export const DIFFICULTIES = ['easy', 'normal', 'hard'] as const;

export type Tint = (typeof TINTS)[number];
export type IconId = (typeof ICONS)[number];
export type Level = (typeof LEVELS)[number];
export type ResourceType = (typeof RESOURCE_TYPES)[number];
export type Difficulty = (typeof DIFFICULTIES)[number];

const field = (label: string) => `Заполните поле «${label}»`;
const tooLong = (label: string, max: number) => `Поле «${label}» длиннее ${max} знаков`;

export function text(label: string, max: number) {
  return z
    .string({ error: () => field(label) })
    .trim()
    .min(1, { error: () => field(label) })
    .max(max, { error: () => tooLong(label, max) });
}

function minutes(label: string) {
  return z
    .number({ error: () => `Поле «${label}» должно быть числом минут` })
    .int({ error: () => `Поле «${label}» должно быть целым числом` })
    .positive({ error: () => `Поле «${label}» должно быть больше нуля` })
    .max(600, { error: () => `Поле «${label}» кажется нереалистичным (больше 600 минут)` });
}

/** Полный http(s)-адрес. Проверяем сами, чтобы сообщение об ошибке было понятным. */
export function httpUrl(label = 'url') {
  return z
    .string({ error: () => `Поле «${label}» должно быть строкой` })
    .trim()
    .min(1, { error: () => field(label) })
    .refine(
      (value) => {
        try {
          const url = new URL(value);
          return url.protocol === 'http:' || url.protocol === 'https:';
        } catch {
          return false;
        }
      },
      { message: `Поле «${label}»: нужен полный адрес, начинающийся с https:// или http://` },
    );
}

function oneOf<T extends readonly string[]>(values: T, label: string) {
  return z.enum(values, {
    error: () => `Поле «${label}»: допустимы только ${values.join(', ')}`,
  });
}

export const resourceSchema = z.object({
  type: oneOf(RESOURCE_TYPES, 'type'),
  title: text('title (название материала)', 120),
  url: httpUrl('url'),
  author: z.string().trim().max(80, { error: () => tooLong('author', 80) }).optional(),
  note: z.string().trim().max(200, { error: () => tooLong('note', 200) }).optional(),
  lang: z.enum(['ru', 'en']).default('ru'),
});
export type Resource = z.infer<typeof resourceSchema>;

export const courseSchema = z.object({
  title: text('title', 60),
  tagline: text('tagline', 140),
  description: text('description', 600),
  icon: oneOf(ICONS, 'icon'),
  tint: oneOf(TINTS, 'tint'),
  level: oneOf(LEVELS, 'level'),
  hours: z
    .number({ error: () => 'Поле «hours» должно быть числом часов' })
    .positive({ error: () => 'Поле «hours» должно быть больше нуля' })
    .max(500, { error: () => 'Поле «hours» кажется нереалистичным' })
    .optional(),
  youWillBuild: z.array(z.string().trim().min(1).max(160, { error: () => tooLong('youWillBuild (пункт)', 160) })).max(6, { error: () => 'В «youWillBuild» не больше 6 пунктов' }).default([]),
  resources: z.array(resourceSchema).max(12, { error: () => 'В курсе не больше 12 материалов' }).default([]),
});
export type CourseMeta = z.infer<typeof courseSchema>;

export const lessonMetaSchema = z.object({
  title: text('title', 90),
  duration: minutes('duration'),
  summary: text('summary', 220),
  tags: z.array(z.string().trim().min(1).max(30, { error: () => 'Тег длиннее 30 знаков' })).max(8, { error: () => 'Не больше 8 тегов' }).default([]),
  resources: z.array(resourceSchema).max(6, { error: () => 'В уроке не больше 6 материалов' }).default([]),
});
export type LessonMeta = z.infer<typeof lessonMetaSchema>;

export const homeworkMetaSchema = z.object({
  title: text('title', 120),
  difficulty: oneOf(DIFFICULTIES, 'difficulty').default('normal'),
  estimate: minutes('estimate'),
  summary: z.string().trim().max(240, { error: () => tooLong('summary', 240) }).optional(),
});
export type HomeworkMeta = z.infer<typeof homeworkMetaSchema>;

const courseId = z
  .string({ error: () => 'Поле «course» должно быть строкой' })
  .trim()
  .min(1, { error: () => 'Укажите «course» — slug курса' })
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, { message: 'Slug курса: латиница в нижнем регистре через дефисы' });

export const roadmapItemSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('course'),
    course: courseId,
  }),
  z.object({
    type: z.literal('milestone'),
    title: text('title', 80),
    description: z.string().trim().max(240, { error: () => tooLong('description', 240) }).optional(),
    href: httpUrl('href').optional(),
  }),
]);
export type RoadmapItem = z.infer<typeof roadmapItemSchema>;

export const roadmapExtraSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('link'),
    title: text('title', 80),
    url: httpUrl('url'),
    note: z.string().trim().max(120, { error: () => tooLong('note', 120) }).optional(),
    attachTo: courseId,
  }),
  z.object({
    type: z.literal('note'),
    text: text('text', 240),
    attachTo: courseId,
  }),
]);
export type RoadmapExtra = z.infer<typeof roadmapExtraSchema>;

export const roadmapSchema = z.object({
  slug: z
    .string({ error: () => 'Заполните поле «slug»' })
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, { message: 'Slug роадмапа: латиница в нижнем регистре через дефисы' }),
  title: text('title', 80),
  shortTitle: text('shortTitle', 40),
  description: text('description', 1000),
  stages: z
    .array(
      z.object({
        id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, { message: 'id этапа: латиница в нижнем регистре через дефисы' }),
        title: text('title (этапа)', 60),
        description: text('description (этапа)', 300),
        items: z.array(roadmapItemSchema).min(1, { error: () => 'В этапе должен быть хотя бы один узел' }),
      }),
    )
    .min(1, { error: () => 'Нужен хотя бы один этап' }),
  extras: z.array(roadmapExtraSchema).default([]),
});
export type Roadmap = z.infer<typeof roadmapSchema>;

/** Имя файла урока или домашнего задания: две цифры, дефис, slug. */
export const CONTENT_FILE_PATTERN = /^(\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/;

/** Превращает ошибки zod в строки «путь: сообщение» на русском. */
export function formatIssues(error: z.ZodError): string[] {
  return error.issues.map((issue) => {
    const where = issue.path.length ? String(issue.path.join('.')) : '(корень)';
    return `${where}: ${issue.message}`;
  });
}

/** Настройки сайта из content/site.json: имя, подпись, контакты. */
export const siteSchema = z.object({
  name: text('name', 40).default('ViperLab'),
  tagline: text('tagline', 160).default('Бесплатные курсы по фронтенду для тех, кто хочет делать.'),
  contacts: z
    .array(
      z.object({
        title: text('title (контакта)', 60),
        url: httpUrl('url'),
      }),
    )
    .max(6, { error: () => 'Не больше 6 контактов' })
    .default([]),
});
export type SiteMeta = z.infer<typeof siteSchema>;

/**
 * Языки сайта. Основной — content/: его адреса без префикса. Остальные лежат в content/<код>/:
 * две буквы, необязательный регион (uz, en, kk). Файлов перевода может не быть — тогда берётся оригинал.
 */
export const DEFAULT_LANG = 'ru';
export const LOCALE_PATTERN = /^[a-z]{2}(?:-[a-z]{2})?$/;

/** Перевод карточки курса: только текстовые поля, остальные берутся из оригинала. */
export const courseTranslationSchema = courseSchema
  .pick({ title: true, tagline: true, description: true, youWillBuild: true })
  .partial()
  .refine((value) => Object.values(value).some((field) => field !== undefined), {
    message: 'В переводе course.json должен быть хотя бы один из полей title, tagline, description, youWillBuild',
  });
export type CourseTranslation = z.infer<typeof courseTranslationSchema>;

/** Перевод site.json: имя остаётся, переводятся подпись и названия контактов. */
export const siteTranslationSchema = siteSchema.partial();
export type SiteTranslation = z.infer<typeof siteTranslationSchema>;

/**
 * Перевод roadmap.json. Этапы найдутся по id, контрольные точки — по порядку внутри этапа,
 * справочники (extras) — по порядку. Адреса не переводятся и в файле перевода не нужны.
 */
export const roadmapTranslationSchema = z.object({
  title: text('title', 80).optional(),
  shortTitle: text('shortTitle', 40).optional(),
  description: text('description', 1000).optional(),
  stages: z
    .array(
      z.object({
        id: z.string(),
        title: text('title (этапа)', 60).optional(),
        description: text('description (этапа)', 300).optional(),
        milestones: z
          .array(
            z.object({
              title: text('title (контрольная точка)', 80),
              description: z.string().trim().max(240, { error: () => tooLong('description', 240) }).optional(),
            }),
          )
          .default([]),
      }),
    )
    .default([]),
  extras: z
    .array(z.object({ title: text('title', 80).optional(), note: z.string().trim().max(120).optional(), text: text('text', 240).optional() }))
    .default([]),
});
export type RoadmapTranslation = z.infer<typeof roadmapTranslationSchema>;
