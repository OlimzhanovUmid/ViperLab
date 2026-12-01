import { lang } from './i18n';
import type { SearchEntry } from '../../../shared/api';

export interface SearchResult {
  entry: SearchEntry;
  score: number;
}

// Знаки ʻ ʼ ’ в узбекских словах при поиске не учитываем: «oʻqitish» и «o'qitish» — одно слово.
const normalize = (value: string) => value.toLowerCase().replaceAll('ё', 'е').replace(/['’‘ʻʼ`]/g, '');

/** Поиск по загруженному индексу: заголовок весит больше тегов, теги — больше текста. */
export function searchEntries(entries: SearchEntry[], rawQuery: string, limit = 14): SearchResult[] {
  const query = normalize(rawQuery.trim());
  if (!query) return [];
  const terms = query.split(/\s+/).filter(Boolean);

  const results: SearchResult[] = [];
  for (const entry of entries) {
    const title = normalize(entry.title);
    const summary = normalize(entry.summary);
    const tags = entry.tags.map(normalize);
    const text = normalize(entry.text);
    let score = 0;
    let matchesAll = true;
    for (const term of terms) {
      let termScore = 0;
      if (title === term) termScore += 120;
      else if (title.startsWith(term)) termScore += 70;
      else if (title.includes(term)) termScore += 46;
      if (tags.some((tag) => tag === term)) termScore += 36;
      else if (tags.some((tag) => tag.includes(term))) termScore += 22;
      if (summary.includes(term)) termScore += 12;
      if (text.includes(term)) termScore += 5;
      if (termScore === 0) {
        matchesAll = false;
        break;
      }
      score += termScore;
    }
    if (matchesAll) results.push({ entry, score });
  }

  results.sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title, lang));
  return results.slice(0, limit);
}
