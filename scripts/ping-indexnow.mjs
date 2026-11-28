import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const KEY = 'a7f3c91d4e8b2065f1a9c3d7e5b82410';
const configText = fs.readFileSync(path.join(root, 'src', 'scripts', 'config.js'), 'utf8');
const siteUrlMatch = configText.match(/siteUrl:\s*"([^"]+)"/);
const siteUrl = (siteUrlMatch ? siteUrlMatch[1] : 'https://www.hmtechnologies.in').replace(/\/+$/, '');
const host = new URL(siteUrl).host;

const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const payload = {
  host,
  key: KEY,
  keyLocation: `${siteUrl}/${KEY}.txt`,
  urlList
};

const dryRun = process.argv.includes('--dry-run');
if (dryRun) {
  console.log('IndexNow dry run payload:\n', JSON.stringify(payload, null, 2));
  process.exit(0);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload)
});

console.log(`IndexNow response: ${res.status} ${res.statusText}`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
