import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Базовый адрес статической сборки: путь, по которому лежит сайт.
 * На GitHub Pages проект-сайт лежит в /<имя-репозитория>/, поэтому адрес
 * берётся из имени репозитория в git remote, если его не передали явно.
 */
const here = path.dirname(fileURLToPath(import.meta.url));
const BASE_PATTERN = /^\/[A-Za-z0-9._~-]+(?:\/[A-Za-z0-9._~-]+)*\/$/;

/** Приводит `ViperLab`, `/ViperLab` или `/ViperLab/` к `/ViperLab/`. */
export function normalizeBase(value: string): string {
  const trimmed = value.replace(/^\/+|\/+$/g, '');
  if (!trimmed) return '/';
  const base = `/${trimmed}/`;
  if (!BASE_PATTERN.test(base)) {
    // Git Bash на Windows превращает аргумент вида /ViperLab/ в путь к своей папке.
    throw new Error(`базовый адрес «${value}» не похож на путь сайта. Ожидается /ViperLab/; в Git Bash пишите --base=ViperLab, без первого слэша.`);
  }
  return base;
}

/** Возвращает `/ViperLab/` для remote вида …/OlimzhanovUmid/ViperLab.git или git@github.com:OlimzhanovUmid/ViperLab.git. */
export function inferBase(): string | null {
  let remote = '';
  try {
    remote = execFileSync('git', ['remote', 'get-url', 'origin'], {
      cwd: path.resolve(here, '..'),
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return null;
  }
  const match = remote.match(/[:/]([^/:]+?)(?:\.git)?\/?$/);
  return match ? normalizeBase(match[1]) : null;
}

/** Читает `--base=...` из аргументов командной строки. */
export function baseFromArgs(args: string[]): string | null {
  const arg = args.find((item) => item.startsWith('--base='));
  if (!arg) return null;
  try {
    return normalizeBase(arg.slice('--base='.length));
  } catch (error) {
    console.error(`[static] ${(error as Error).message}`);
    process.exit(1);
  }
}
