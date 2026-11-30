const SITE = 'https://www.rdglobalventures.com';
const PROPERTY = 'sc-domain:rdglobalventures.com';
const TOKEN = process.env.GOOGLE_ACCESS_TOKEN;
if (!TOKEN) throw new Error('Missing GOOGLE_ACCESS_TOKEN.');

const sitemapResponse = await fetch(SITE + '/sitemap.xml', { signal: AbortSignal.timeout(20000) });
if (!sitemapResponse.ok) throw new Error('Sitemap returned HTTP ' + sitemapResponse.status);
const xml = await sitemapResponse.text();
const urls = [...xml.matchAll(/<loc>([\s\S]*?)<\/loc>/gi)].map(m => m[1].trim().replaceAll('&amp;', '&'));
if (!urls.length) throw new Error('No URLs found in sitemap.');
if (urls.length > 2000) throw new Error('Sitemap contains more than 2,000 URLs; split monitoring across days to respect the documented daily inspection quota.');

const rows = [];
for (let i = 0; i < urls.length; i++) {
  const response = await fetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + TOKEN,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ inspectionUrl: urls[i], siteUrl: PROPERTY, languageCode: 'en-US' }),
    signal: AbortSignal.timeout(30000)
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error('URL Inspection API failed for ' + urls[i] + ' (HTTP ' + response.status + '): ' + JSON.stringify(body));
  }
  const result = body.inspectionResult?.indexStatusResult ?? {};
  rows.push({
    url: urls[i],
    verdict: result.verdict ?? 'UNKNOWN',
    coverageState: result.coverageState ?? 'Not reported',
    indexingState: result.indexingState ?? 'Not reported',
    robotsTxtState: result.robotsTxtState ?? 'Not reported',
    pageFetchState: result.pageFetchState ?? 'Not reported',
    lastCrawlTime: result.lastCrawlTime ?? '',
    googleCanonical: result.googleCanonical ?? '',
    userCanonical: result.userCanonical ?? ''
  });
  if ((i + 1) % 20 === 0) console.log('Inspected ' + (i + 1) + ' / ' + urls.length + ' URLs');
  await new Promise(resolve => setTimeout(resolve, 120));
}

const csvCell = value => '"' + String(value ?? '').replaceAll('"', '""') + '"';
const columns = ['url','verdict','coverageState','indexingState','robotsTxtState','pageFetchState','lastCrawlTime','googleCanonical','userCanonical'];
const csv = [columns.join(','), ...rows.map(row => columns.map(key => csvCell(row[key])).join(','))].join('\n') + '\n';
await (await import('node:fs/promises')).writeFile('google-index-status.csv', csv);

const indexed = rows.filter(row => row.verdict === 'PASS').length;
const notIndexed = rows.length - indexed;
console.log('Google index inspection completed: ' + rows.length + ' URLs; indexed/eligible verdict: ' + indexed + '; not indexed or other verdict: ' + notIndexed + '.');
const exceptions = rows.filter(row => row.verdict !== 'PASS');
for (const row of exceptions) {
  console.log('NOT INDEXED: ' + row.url + ' | ' + row.coverageState + ' | last crawl: ' + (row.lastCrawlTime || 'not available'));
}
const summaryPath = process.env.GITHUB_STEP_SUMMARY;
if (summaryPath) {
  const escapeMarkdown = value => String(value ?? '').replaceAll('|', '\\|').replaceAll('\\n', ' ');
  const summary = [
    '## Google Search Console index coverage',
    '',
    '| Metric | Result |',
    '|---|---:|',
    '| Sitemap URLs inspected | ' + rows.length + ' |',
    '| URLs with PASS verdict | ' + indexed + ' |',
    '| URLs needing review | ' + notIndexed + ' |',
    '',
    exceptions.length ? '### URLs needing review\n\n| URL | Coverage state | Last crawl |\n|---|---|---|\n' + exceptions.map(row => '| ' + escapeMarkdown(row.url) + ' | ' + escapeMarkdown(row.coverageState) + ' | ' + escapeMarkdown(row.lastCrawlTime || 'Not available') + ' |').join('\n') : 'All inspected URLs currently have a PASS verdict.',
    '',
    'Detailed CSV report: download the **google-index-status-report** workflow artifact.'
  ].join('\n');
  await (await import('node:fs/promises')).appendFile(summaryPath, summary + '\n');
}
console.log('Detailed CSV report saved as google-index-status.csv');
