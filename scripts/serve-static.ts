import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { baseFromArgs, inferBase } from './base-path.js';

/**
 * Локальный просмотр статической сборки (dist/client) так, как её отдаёт GitHub Pages:
 * файлы — из папки сборки, неизвестный адрес — 404.html с кодом 404.
 *
 *   npm run preview:static                        базовый адрес — как у GitHub Pages (из git remote)
 *   npm run preview:static -- --base=/ViperLab/ --port=4173
 */

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..', 'dist', 'client');
const args = process.argv.slice(2);
const base = baseFromArgs(args) ?? inferBase() ?? '/';
const portArg = args.find((item) => item.startsWith('--port='));
const port = Number(portArg?.slice('--port='.length)) || 4173;

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.map': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
};

function send(res: import('node:http').ServerResponse, status: number, file: string, size: number, type: string): void {
  res.writeHead(status, { 'Content-Type': type, 'Content-Length': size, 'Cache-Control': 'no-store' });
  if (res.req.method === 'HEAD') res.end();
  else createReadStream(file).pipe(res);
}

const server = createServer(async (req, res) => {
  let pathname: string;
  try {
    pathname = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname);
  } catch {
    res.writeHead(400).end();
    return;
  }
  let relative = pathname;
  if (base !== '/' && relative.startsWith(base)) relative = relative.slice(base.length - 1);
  let file = path.join(root, relative);
  if (file !== root && !file.startsWith(root + path.sep)) {
    res.writeHead(403).end();
    return;
  }
  try {
    let info = await stat(file);
    if (info.isDirectory()) {
      file = path.join(file, 'index.html');
      info = await stat(file);
    }
    if (!info.isFile()) throw new Error('не файл');
    send(res, 200, file, info.size, TYPES[path.extname(file)] ?? 'application/octet-stream');
  } catch {
    const notFound = path.join(root, '404.html');
    try {
      const page = await stat(notFound);
      send(res, 404, notFound, page.size, TYPES['.html']);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Нет 404.html — соберите сайт: npm run build:static');
    }
  }
});

server.listen(port, () => {
  console.log(`[preview] статическая сборка ${path.relative(process.cwd(), root)} на http://localhost:${port}${base}`);
  console.log('[preview] неизвестные адреса отдаются через 404.html, как на GitHub Pages');
});
