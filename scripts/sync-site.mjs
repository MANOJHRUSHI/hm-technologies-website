import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const configPath = path.join(root, 'src', 'scripts', 'config.js');
let configText = fs.readFileSync(configPath, 'utf8');

const argUrl = process.argv.find((a) => a.startsWith('--url='));
if (argUrl) {
  const newUrl = argUrl.slice('--url='.length).replace(/\/+$/, '');
  configText = configText.replace(/siteUrl:\s*"[^"]*"/, `siteUrl: "${newUrl}"`);
  fs.writeFileSync(configPath, configText, 'utf8');
}

const siteUrlMatch = configText.match(/siteUrl:\s*"([^"]+)"/);
const lastUpdatedMatch = configText.match(/lastUpdated:\s*"([^"]+)"/);
const siteUrl = (siteUrlMatch ? siteUrlMatch[1] : 'https://www.hmtechnologies.in').replace(/\/+$/, '');
const lastUpdated = lastUpdatedMatch ? lastUpdatedMatch[1] : '2026-11-28';

const partials = {
  analytics: fs.readFileSync(path.join(root, 'partials', 'analytics.html'), 'utf8').trim(),
  nav: fs.readFileSync(path.join(root, 'partials', 'nav.html'), 'utf8').trim(),
  cta: fs.readFileSync(path.join(root, 'partials', 'cta-band.html'), 'utf8').trim(),
  modal: fs.readFileSync(path.join(root, 'partials', 'founder-modal.html'), 'utf8').trim(),
  footer: fs.readFileSync(path.join(root, 'partials', 'footer.html'), 'utf8').trim()
};

function renderNav(activeKey) {
  return partials.nav.replace(/data-nav="([^"]+)"/g, (m, key) => {
    return key === activeKey ? `data-nav="${key}" class="on" aria-current="page"` : `data-nav="${key}"`;
  });
}

const htmlFiles = fs
  .readdirSync(root)
  .filter((f) => f.endsWith('.html') && !/^google[a-f0-9]+\.html$/i.test(f));

for (const file of htmlFiles) {
  const full = path.join(root, file);
  let html = fs.readFileSync(full, 'utf8');

  html = html.replace(
    /<!-- PARTIAL:ANALYTICS -->[\s\S]*?<!-- \/PARTIAL:ANALYTICS -->/g,
    () => `<!-- PARTIAL:ANALYTICS -->\n${partials.analytics}\n<!-- /PARTIAL:ANALYTICS -->`
  );
  html = html.replace(
    /<!-- PARTIAL:NAV(?::([a-z-]+))? -->[\s\S]*?<!-- \/PARTIAL:NAV -->/g,
    (_, key = '') => `<!-- PARTIAL:NAV:${key} -->\n${renderNav(key)}\n<!-- /PARTIAL:NAV -->`
  );
  html = html.replace(
    /<!-- PARTIAL:CTA -->[\s\S]*?<!-- \/PARTIAL:CTA -->/g,
    () => `<!-- PARTIAL:CTA -->\n${partials.cta}\n<!-- /PARTIAL:CTA -->`
  );
  html = html.replace(
    /<!-- PARTIAL:MODAL -->[\s\S]*?<!-- \/PARTIAL:MODAL -->/g,
    () => `<!-- PARTIAL:MODAL -->\n${partials.modal}\n<!-- /PARTIAL:MODAL -->`
  );
  html = html.replace(
    /<!-- PARTIAL:FOOTER -->[\s\S]*?<!-- \/PARTIAL:FOOTER -->/g,
    () => `<!-- PARTIAL:FOOTER -->\n${partials.footer}\n<!-- /PARTIAL:FOOTER -->`
  );

  // Sync canonical, og:url, og:image, twitter:image, JSON-LD URLs to current siteUrl
  html = html.replace(/https:\/\/www\.hmtechnologies\.in/g, siteUrl);
  html = html.replace(/https:\/\/[a-z0-9-]+\.vercel\.app(?=\/|")/gi, (m) => {
    // Only rewrite if it is our own canonical/og/json-ld host, not external live demos
    if (m.includes('hospital-token-system-henna') || m.includes('edu-skills-xi')) return m;
    return siteUrl;
  });

  // Sync visible last-updated date text if present
  html = html.replace(
    /(data-updated>)[^<]+(<)/g,
    `$1${lastUpdated}$2`
  );

  fs.writeFileSync(full, html, 'utf8');
}

for (const metaFile of ['robots.txt', 'sitemap.xml', 'llms.txt', 'llms-full.txt']) {
  const full = path.join(root, metaFile);
  if (!fs.existsSync(full)) continue;
  let txt = fs.readFileSync(full, 'utf8');
  txt = txt.replace(/https:\/\/www\.hmtechnologies\.in/g, siteUrl);
  txt = txt.replace(/https:\/\/[a-z0-9-]+\.vercel\.app(?=\/|[\s)])/gi, (m) => {
    if (m.includes('hospital-token-system-henna') || m.includes('edu-skills-xi')) return m;
    return siteUrl;
  });
  if (metaFile === 'sitemap.xml') {
    txt = txt.replace(/<lastmod>[^<]+<\/lastmod>/g, `<lastmod>${lastUpdated}</lastmod>`);
  }
  fs.writeFileSync(full, txt, 'utf8');
}

console.log(`Synced ${htmlFiles.length} HTML files and SEO manifests for ${siteUrl} (lastmod: ${lastUpdated}).`);
