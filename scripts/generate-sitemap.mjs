import { readdir, readFile, writeFile } from 'node:fs/promises';
import { parse } from 'yaml';

const base = 'https://www.rdglobalventures.com';
const app = await readFile('src/App.jsx', 'utf8');
const entries = new Map();
const normaliseRoute = (value) => value === '/' ? '/' : '/' + value.split('/').filter(Boolean).join('/') + '/';

function addRoute(route, lastmod) {
  const path = normaliseRoute(route);
  const previous = entries.get(path);
  const date = typeof lastmod === 'string' && lastmod.length === 10 && lastmod[4] === '-' && lastmod[7] === '-' ? lastmod : '';
  entries.set(path, date && (!previous || date > previous) ? date : (previous || date));
}

const staticRoutes = [...app.matchAll(/<Route\s+path="([^"]+)"/g)]
  .map(([, route]) => route)
  .filter(route => !route.includes(':') && !route.includes('*'));
for (const route of staticRoutes) addRoute(route);

for (const [folder, route] of [['src/content/blog', '/blog/'], ['src/content/dholera-times', '/dholera-times/']]) {
  for (const file of await readdir(folder)) {
    if (!file.endsWith('.md')) continue;
    const raw = await readFile(`${folder}/${file}`, 'utf8');
    const start = raw.indexOf('---');
    const end = raw.indexOf('\n---', start + 3);
    const data = start === 0 && end > 0 ? parse(raw.slice(start + 3, end)) || {} : {};
    if (data.draft === true) continue;
    addRoute(route + file.slice(0, -3), data.updated || data.date);
  }
}

const dholeraIndex = JSON.parse(await readFile('src/content/dholera-times/articles.json', 'utf8'));
for (const item of dholeraIndex) {
  if (item.draft !== true && item.slug) addRoute('/dholera-times/' + item.slug, item.updated || item.date);
}

const urls = [...entries.entries()].map(([route, lastmod]) => {
  const loc = base + route;
  return '  <url><loc>' + loc + '</loc>' + (lastmod ? '<lastmod>' + lastmod + '</lastmod>' : '') + '</url>';
}).join('\n');

await writeFile('public/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '\n</urlset>\n');
console.log('Generated sitemap with ' + entries.size + ' canonical URLs.');