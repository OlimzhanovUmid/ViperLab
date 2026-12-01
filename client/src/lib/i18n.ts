import { uz } from './strings.uz';

/**
 * Язык интерфейса и контента.
 *
 * Русский — основной: его адреса без префикса. Остальные языки живут в /<код>/ (узбекский — /uz/).
 * Язык задаёт адрес страницы, поэтому переключение — переход по ссылке, а не состояние в React:
 * роутер, ссылки и запросы к API получают префикс автоматически.
 */
export const LANGS = [
  { code: 'ru', label: 'Русский', short: 'RU' },
  { code: 'uz', label: 'Oʻzbekcha', short: 'UZ' },
] as const;

export type Lang = (typeof LANGS)[number]['code'];

export const DEFAULT_LANG: Lang = 'ru';

/** Адрес внутри приложения (например, «/uz/course/react») без базового пути сборки. */
function stripBase(pathname: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base && (pathname === base || pathname.startsWith(`${base}/`)) ? pathname.slice(base.length) || '/' : pathname;
}

export function detectLang(pathname: string): Lang {
  const match = /^\/([a-z]{2}(?:-[a-z]{2})?)(?=\/|$)/.exec(stripBase(pathname));
  return LANGS.find((item) => item.code === match?.[1])?.code ?? DEFAULT_LANG;
}

export const lang: Lang = detectLang(window.location.pathname);

/** Полный адрес страницы на нужном языке — для обычных ссылок, например переключателя языка. */
export function localizedHref(route: string, target: Lang = lang): string {
  return `${import.meta.env.BASE_URL}${target === DEFAULT_LANG ? '' : `${target}/`}${route.replace(/^\//, '')}`;
}

/** Путь к API на текущем языке: «/api/roadmap» → «/api/uz/roadmap». */
export function apiPath(path: string): string {
  return lang === DEFAULT_LANG ? path : `/api/${lang}${path.slice('/api'.length)}`;
}

/** Ключ — русская строка интерфейса. Так код читается без словаря, а типы следят, чтобы у каждой строки был перевод. */
export type StringKey = keyof typeof uz;

export function t(key: StringKey, params?: Record<string, string | number>): string {
  const text = lang === DEFAULT_LANG ? key : (uz[key] ?? key);
  if (!params) return text;
  return text.replace(/\{(\w+)\}/g, (match, name: string) => (name in params ? String(params[name]) : match));
}

/**
 * Число с формой слова: plural(3, 'урок', 'урока', 'уроков') → «3 урока».
 * По-русски форма зависит от числа, в узбекском после числа она не меняется.
 */
export function plural(count: number, one: StringKey, few: StringKey, many: StringKey): string {
  if (lang !== DEFAULT_LANG) return uz[one] ?? one;
  const abs = Math.abs(count) % 100;
  const last = abs % 10;
  if (abs > 10 && abs < 20) return many;
  if (last === 1) return one;
  if (last >= 2 && last <= 4) return few;
  return many;
}

/** Язык текста отличается от языка сайта — перевод ещё не готов. */
export function isUntranslated(textLang: string): boolean {
  return textLang !== lang;
}
