#!/usr/bin/env node
// Local, dependency-free preview with HTTP byte ranges for video.

import { createReadStream, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../site', import.meta.url));
const port = Number(process.argv[2] || process.env.PORT || 4173);
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.mp4': 'video/mp4',
  '.webm': 'video/webm', '.vtt': 'text/vtt; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml', '.ico': 'image/x-icon',
};

function byteRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header);
  if (!match || (!match[1] && !match[2]) || size === 0) return null;
  const [, first, last] = match;
  const start = first ? Number(first) : Math.max(0, size - Number(last));
  const end = first && last ? Math.min(Number(last), size - 1) : size - 1;
  return start <= end ? { start, end } : null;
}

createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return res.writeHead(405, { Allow: 'GET, HEAD' }).end();

  let url, path;
  try {
    url = new URL(req.url, 'http://localhost');
    path = decodeURIComponent(url.pathname);
  } catch {
    return res.writeHead(400).end();
  }
  if (path.includes('\0')) return res.writeHead(400).end();

  let file = resolve(root, `.${path}`);
  if (file !== root && !file.startsWith(root + sep)) return res.writeHead(403).end();
  let stat = statSync(file, { throwIfNoEntry: false });
  if (stat?.isDirectory()) {
    if (!path.endsWith('/')) return res.writeHead(301, { Location: `${url.pathname}/${url.search}` }).end();
    file = resolve(file, 'index.html');
    stat = statSync(file, { throwIfNoEntry: false });
  }

  let status = 200;
  if (!stat?.isFile()) {
    status = 404;
    file = resolve(root, '404.html');
    stat = statSync(file, { throwIfNoEntry: false });
    if (!stat?.isFile()) return res.writeHead(404).end();
  }
  const { size } = stat;
  const headers = { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream', 'Accept-Ranges': 'bytes' };
  const range = status === 200 && req.headers.range ? byteRange(req.headers.range, size) : undefined;
  if (range === null) return res.writeHead(416, { ...headers, 'Content-Range': `bytes */${size}` }).end();
  if (range) {
    status = 206;
    headers['Content-Range'] = `bytes ${range.start}-${range.end}/${size}`;
  }
  headers['Content-Length'] = range ? range.end - range.start + 1 : size;
  res.writeHead(status, headers);
  if (req.method === 'HEAD') return res.end();
  const stream = createReadStream(file, range);
  stream.on('error', () => res.destroy());
  res.on('close', () => stream.destroy());
  stream.pipe(res);
}).listen(port, '127.0.0.1', () => console.log(`Karlsberg Quest landing page at http://localhost:${port}/ (English at /en/)`));
