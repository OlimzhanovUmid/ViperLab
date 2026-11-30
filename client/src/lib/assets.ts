/**
 * Адрес файла из client/public с учётом базового пути сборки:
 * на GitHub Pages сайт лежит в /<репозиторий>/, а не в корне домена.
 */
export function assetUrl(file: string): string {
  return `${import.meta.env.BASE_URL}${file}`;
}
