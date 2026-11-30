import { readFile, access } from 'node:fs/promises';
import path from 'node:path';

const SITE = 'https://www.rdglobalventures.com';
const live = process.argv.includes('--live');
const dist = process.argv.includes('--dist');
if (live === dist) {
  console.error('Usage: node scripts/seo-health-check.mjs --dist OR --live');
  process.exit(2);
}

function fail(message) { throw new Error(message); }
function decodeXml(value) {
  return value.replaceAll('&amp;', '&').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&apos;', "'");
}
function getMeta(html, name, attribute = 'name') {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const tag = new RegExp('<meta\\b(?=[^>]*\\b' + attribute + '=["\\']' + escaped + '["\\'])[^>]*>', 'i').exec(html)?.[0];
  return tag ? /\\bcontent=["']([^"']*)["']/i.exec(tag)?.[1] ?? '' : '';
}
function inspectHtml(html, url, source) {
  const issues = [];
  const title = /<title>([\\s\\S]*?)<\\/title>/i.exec(html)?.[1]?.trim() ?? '';
  const description = getMeta(html, 'description');
  const canonical = /<link\\b(?=[^>]*\\brel=["']canonical["'])[^>]*\\bhref=["']([^"']+)["']/i.exec(html)?.[1] ?? '';
  if (!title) issues.push('missing title');
  if (!description.trim()) issues.push('missing meta description');
  if (!canonical) issues.push('missing canonical URL');
  else if (new URL(canonical, SITE).href !== url) issues.push('canonical does not match sitemap URL');
  if (/<meta\\b[^>]*\\bname=["']robots["'][^>]*\\bcontent=["'][^"']*noindex/i.test(html)) issues.push('noindex directive found');
  for (const match of html.matchAll(/<script\\b[^>]*type=["']application\\/ld\\+json["'][^>]*>([\\s\\S]*?)<\\/script>/gi)) {
    try { JSON.parse(match[1]); } catch { issues.push('invalid JSON-LD structured data'); break; }
  }
  return issues.map(issue => `${source}: ${issue}`);
}
async function readSitemap() {
  if (live) {
    const response = await fetch(`${SITE}/sitemap.xml`, { signal: AbortSignal.timeout(20000) });
    if (!response.ok) fail(`Live sitemap returned HTTP ${response.status}`);
    return response.text();
  }
  return readFile('dist/sitemap.xml', 'utf8');
}
const xml = await readSitemap();
const urls = [...xml.matchAll(/<loc>([\\s\\S]*?)<\\/loc>/gi)].map(match => decodeXml(match[1].trim()));
if (!urls.length) fail('Sitemap contains no URLs.');
if (new Set(urls).size !== urls.length) fail('Sitemap contains duplicate URLs.');
for (const url of urls) {
  const parsed = new URL(url);
  if (parsed.protocol !== 'https:' || parsed.hostname !== 'www.rdglobalventures.com') fail(`Unexpected sitemap host or protocol: ${url}`);
}
const errors = [];
let checked = 0;

if (dist) {
  for (const url of urls) {
    const pathname = new URL(url).pathname;
    const relative = pathname === '/' ? 'index.html' : path.join(pathname.replace(/^\\//, ''), 'index.html');
    try {
      const html = await readFile(path.join('dist', relative), 'utf8');
      errors.push(...inspectHtml(html, url, relative));
    } catch {
      errors.push(`Missing prerendered HTML: ${relative}`);
    }
    checked++;
  }
} else {
  let cursor = 0;
  const workers = Array.from({ length: 6 }, async () => {
    while (true) {
      const index = cursor++;
      if (index >= urls.length) return;
      const url = urls[index];
      try {
        const response = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(20000) });
        if (!response.ok) {
          errors.push(`${url}: HTTP ${response.status}`);
        } else {
          const finalUrl = response.url;
          const html = await response.text();
          errors.push(...inspectHtml(html, url, finalUrl));
        }
      } catch (error) {
        errors.push(`${url}: request failed (${error.message})`);
      }
      checked++;
    }
  });
  await Promise.all(workers);
}

if (errors.length) {
  console.error(`SEO health check failed: ${errors.length} issue(s) across ${checked} sitemap URL(s).`);
  for (const error of errors.slice(0, 100)) console.error(`- ${error}`);
  if (errors.length > 100) console.error(`...and ${errors.length - 100} more.`);
  process.exit(1);
}
console.log(`SEO health check passed: ${checked} sitemap URL(s) checked; all have valid HTML, title, meta description, matching canonical URL and no noindex directive.`);
