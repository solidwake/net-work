// A small web server for running the app on your own computer.
// It listens on 127.0.0.1 only, so other devices on the network can't reach it.

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url)).replace(
  /[\\/]$/,
  '',
);
const PORT = 4173;

const CONTENT_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
};

async function handle(request, response) {
  try {
    const { pathname } = new URL(request.url, 'http://localhost');
    const wanted =
      pathname === '/' ? '/index.html' : decodeURIComponent(pathname);
    const file = resolve(ROOT, `.${wanted}`);
    const type = CONTENT_TYPES[extname(file)];

    // Refuse anything outside the project folder or of an unexpected type.
    if (!file.startsWith(ROOT + sep) || !type) throw new Error('Not allowed');

    const body = await readFile(file);
    response.writeHead(200, {
      'Content-Type': type,
      'Cache-Control': 'no-store',
    });
    response.end(body);
  } catch {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
  }
}

export const server = createServer(handle);

// Start only when run directly, not when a test imports this file.
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  server.on('error', (error) => {
    if (error.code !== 'EADDRINUSE') throw error;
    console.error(`Port ${PORT} is in use. Is the app already running?`);
    process.exitCode = 1;
  });
  server.listen(PORT, '127.0.0.1', () => {
    console.log(`net-work is running at http://localhost:${PORT}`);
    console.log('Press Control + C to stop.');
  });
}
