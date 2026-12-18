import { readdir, readFile, writeFile } from 'node:fs/promises';
import { parse } from 'yaml';
const base='https://www.rdglobalventures.com';
const app=await readFile('src/App.jsx','utf8');
const routes=[...app.matchAll(/<Route\s+path="([^"]+)"/g)].map(([,path])=>path).filter(path=>!path.includes(':')&&!path.includes('*'));
for (const [folder,route] of [['src/content/blog','/blog/'],['src/content/dholera-times','/dholera-times/']]) {
  for (const file of await readdir(folder)) {
    if (!file.endsWith('.md')) continue;
    const raw=await readFile(`${folder}/${file}`,'utf8');
    const match=raw.match(/^---\s*\n([\s\S]*?)\n---/);
    const data=match?parse(match[1])||{}:{};
    if (data.draft===true) continue;
    routes.push(route+file.replace(/\.md$/,''));
  }
}
const dholeraIndex=JSON.parse(await readFile('src/content/dholera-times/articles.json','utf8'));
for (const item of dholeraIndex) if (item.draft!==true) routes.push('/dholera-times/'+item.slug);
const normaliseRoute=path=>path==='/'?'/':'/'+path.split('/').filter(Boolean).join('/')+'/';
const uniqueRoutes=[...new Set(routes.map(normaliseRoute))];
const urls=uniqueRoutes.map(path=>`  <url><loc>${base}${path==='/'?'/':path}</loc></url>`).join('\n');
await writeFile('public/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
