import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname, resolve, sep} from 'node:path';

const host = '127.0.0.1';
const port = Number(process.env.PORT ?? 8765);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Zadej platný PORT.');
const root = resolve('dist');
const index = await readFile(resolve(root, 'index.html'), 'utf8');
if (!index.includes('</head>')) throw new Error('V sestavení chybí hlavička stránky.');
const html = index.replace('</head>', '<meta name="letovice-advent-preview" content="local">\n</head>');
const paths = new Map([
  ...['index.html','form.css','form.js','model.js'].map(name =>
    ['/tools/advent-form/' + name, resolve('tools/advent-form', name)]),
  ...['address-corrections.js','advent-admin-draft.js'].map(name => ['/src/' + name, resolve('src', name)])
]);
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8',
  '.js':'text/javascript; charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.png':'image/png',
  '.jpg':'image/jpeg','.webp':'image/webp','.geojson':'application/geo+json'};

createServer(async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, {Allow:'GET, HEAD'}).end(); return; }
  let path;
  try { path = decodeURIComponent(new URL(req.url, 'http://' + host).pathname); }
  catch { res.writeHead(400).end(); return; }
  if (path === '/' || path === '/index.html') {
    res.writeHead(200, {'Content-Type':types['.html']}).end(req.method === 'HEAD' ? undefined : html);
    return;
  }
  const staticPath = resolve(root, '.' + path);
  const target = paths.get(path) || (staticPath.startsWith(root + sep) ? staticPath : null);
  if (!target) { res.writeHead(404).end(); return; }
  try {
    const data = await readFile(target);
    res.writeHead(200, {'Content-Type':types[extname(target)] || 'application/octet-stream',
      'Content-Length':data.length}).end(req.method === 'HEAD' ? undefined : data);
  } catch { res.writeHead(404).end(); }
}).listen(port, host, () => console.log('Náhled mapy: http://' + host + ':' + port + '/'));
