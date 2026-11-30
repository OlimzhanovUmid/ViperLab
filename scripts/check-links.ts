import path from 'node:path';
import { readFile } from 'node:fs/promises';
import { loadContent } from '../server/content/loader.js';

/**
 * Проверяет, что все ссылки в контенте открываются (HTTP 200).
 *   npm run links:check                       ссылки из content/
 *   npm run links:check -- --file urls.txt    ссылки из файла (по одной в строке)
 *   npm run links:check -- --all              показать и успешные тоже
 */

const args = process.argv.slice(2);
const flag = (name: string) => {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : undefined;
};
const showAll = args.includes('--all');
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36 ViperLabLinkCheck/1.0';

interface Check {
  url: string;
  status: number;
  finalUrl?: string;
  title?: string;
  error?: string;
}

async function check(url: string): Promise<Check> {
  try {
    const response = await fetch(url, {
      redirect: 'follow',
      headers: { 'user-agent': UA, accept: 'text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8', 'accept-language': 'ru,en;q=0.8' },
      signal: AbortSignal.timeout(25000),
    });
    const result: Check = { url, status: response.status, finalUrl: response.url };
    const type = response.headers.get('content-type') ?? '';
    if (response.ok && type.includes('text/html')) {
      const html = (await response.text()).slice(0, 300_000);
      const lang = /<html[^>]*\slang="([a-zA-Z-]+)"/.exec(html)?.[1];
      const title = /<title[^>]*>([^<]*)<\/title>/.exec(html)?.[1]?.replace(/\s+/g, ' ').trim();
      if (title) result.title = `${lang ? `[${lang}] ` : ''}${title}`;
    } else {
      await response.body?.cancel();
    }
    return result;
  } catch (error) {
    return { url, status: 0, error: (error as Error).message };
  }
}

async function pool(items: string[], worker: (item: string) => Promise<Check>, size: number): Promise<Check[]> {
  const results: Check[] = [];
  let next = 0;
  await Promise.all(
    Array.from({ length: size }, async () => {
      while (next < items.length) {
        const index = next++;
        results[index] = await worker(items[index]);
      }
    }),
  );
  return results;
}

async function main(): Promise<void> {
  const urls: string[] = [];
  const file = flag('--file');
  if (file) {
    const text = await readFile(path.resolve(file), 'utf8');
    for (const line of text.split(/\r?\n/)) {
      const url = line.split(/\s+/).filter(Boolean).pop();
      if (url && /^https?:\/\//.test(url)) urls.push(url);
    }
  } else {
    const result = await loadContent(path.resolve(process.env.CONTENT_DIR ?? 'content'));
    if (!result.ok) {
      for (const error of result.errors) console.error(`  ошибка:   ${error}`);
      process.exit(1);
    }
    const add = (url: string | undefined) => {
      if (url) urls.push(url);
    };
    for (const extra of result.data.roadmap.extras) add(extra.type === 'link' ? extra.url : undefined);
    for (const stage of result.data.roadmap.stages) for (const item of stage.items) add(item.type === 'milestone' ? item.href : undefined);
    for (const course of result.data.courses) {
      for (const resource of course.meta.resources) add(resource.url);
      for (const lesson of course.lessons) for (const resource of lesson.meta.resources) add(resource.url);
    }
  }

  const unique = [...new Set(urls)];
  console.log(`Проверяю ${unique.length} ссылок…`);
  const results = await pool(unique, check, 10);
  const sorted = results.sort((a, b) => a.url.localeCompare(b.url));
  let broken = 0;
  for (const item of sorted) {
    const ok = item.status >= 200 && item.status < 300;
    if (!ok) broken += 1;
    if (ok && !showAll) continue;
    const label = ok ? 'ок   ' : 'ОШИБКА';
    const detail = item.error ?? `HTTP ${item.status}${item.finalUrl && item.finalUrl !== item.url ? ` → ${item.finalUrl}` : ''}`;
    console.log(`  ${label} ${item.url}  (${detail})${showAll && item.title ? `\n         ${item.title}` : ''}`);
  }
  console.log(broken ? `\nНе открываются: ${broken} из ${unique.length}` : `\nВсе ${unique.length} ссылок открываются.`);
  process.exit(broken ? 1 : 0);
}

void main();
