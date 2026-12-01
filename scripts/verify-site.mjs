import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const errors = [];
const warnings = [];

const htmlFiles = fs
  .readdirSync(root)
  .filter((f) => f.endsWith('.html') && !/^google[a-f0-9]+\.html$/i.test(f));
if (htmlFiles.length === 0) {
  console.error('No HTML files found.');
  process.exit(1);
}

// 1. Check JS syntax
for (const jsFile of ['src/scripts/config.js', 'src/scripts/app.js']) {
  try {
    execFileSync(process.execPath, ['--check', path.join(root, jsFile)], { stdio: 'pipe' });
  } catch (err) {
    errors.push(`JS syntax error in ${jsFile}: ${err.stderr?.toString() || err.message}`);
  }
}

// 2. Check CSS sanity (no unclosed braces, no var(--fm) undefined)
const css = fs.readFileSync(path.join(root, 'src', 'styles', 'main.css'), 'utf8');
const openBraces = (css.match(/\{/g) || []).length;
const closeBraces = (css.match(/\}/g) || []).length;
if (openBraces !== closeBraces) {
  errors.push(`CSS brace mismatch in src/styles/main.css: {=${openBraces}, }=${closeBraces}`);
}
if (!css.includes('--fm:')) {
  errors.push('CSS variable --fm is not defined in :root.');
}

// 3. Check site.webmanifest & vercel.json
for (const jsonFile of ['site.webmanifest', 'vercel.json', 'package.json']) {
  try {
    const parsed = JSON.parse(fs.readFileSync(path.join(root, jsonFile), 'utf8'));
    if (jsonFile === 'site.webmanifest') {
      for (const icon of parsed.icons || []) {
        if (!fs.existsSync(path.join(root, icon.src))) {
          errors.push(`Missing manifest icon: ${icon.src}`);
        }
      }
    }
  } catch (err) {
    errors.push(`Invalid JSON in ${jsonFile}: ${err.message}`);
  }
}

// 4. Inspect every HTML file
const seenTitles = new Map();
const seenDescs = new Map();
const idIndex = new Map();

for (const file of htmlFiles) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  const ids = new Set();
  for (const m of html.matchAll(/\bid="([^"]+)"/g)) {
    ids.add(m[1]);
  }
  idIndex.set(file, ids);
}

for (const file of htmlFiles) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');

  // Dead href="#" check
  if (/href=["']#["']/i.test(html)) {
    errors.push(`${file}: contains dead href="#" link`);
  }

  // Placeholder phrase check
  if (/placeholder link|Photo placeholder/i.test(html)) {
    errors.push(`${file}: contains placeholder text`);
  }

  // Title check
  const decodeEntities = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    errors.push(`${file}: missing <title>`);
  } else {
    const t = decodeEntities(titleMatch[1].trim());
    if (seenTitles.has(t)) {
      errors.push(`${file}: duplicate <title> with ${seenTitles.get(t)}`);
    }
    if (t.length > 60) {
      errors.push(`${file}: <title> is ${t.length} chars (keep <= 60)`);
    }
    seenTitles.set(t, file);
  }

  // Meta description check
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  if (!descMatch || descMatch[1].trim().length < 50) {
    errors.push(`${file}: missing or too short meta description`);
  } else {
    const d = decodeEntities(descMatch[1].trim());
    if (seenDescs.has(d)) {
      errors.push(`${file}: duplicate meta description with ${seenDescs.get(d)}`);
    }
    if (d.length > 155) {
      errors.push(`${file}: meta description is ${d.length} chars (keep <= 155)`);
    }
    seenDescs.set(d, file);
  }

  if (file !== '404.html') {
    const ogTitle = html.match(/<meta\s+property="og:title"\s+content="([^"]*)"/i);
    if (!ogTitle || decodeEntities(ogTitle[1].trim()).length > 60) {
      errors.push(`${file}: og:title missing or exceeds 60 chars`);
    }
    const ogDesc = html.match(/<meta\s+property="og:description"\s+content="([^"]*)"/i);
    if (!ogDesc || decodeEntities(ogDesc[1].trim()).length > 125) {
      errors.push(`${file}: og:description missing or exceeds 125 chars`);
    }
  }

  // H1 check (must have non-empty visible text inside H1)
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (!h1Match) {
    errors.push(`${file}: missing <h1>`);
  } else {
    const h1Text = h1Match[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (!h1Text) {
      errors.push(`${file}: <h1> has empty static text`);
    }
  }

  // Robots & canonical
  if (file === '404.html') {
    if (!/<meta\s+name="robots"\s+content="noindex,\s*follow"/i.test(html)) {
      errors.push('404.html: must use robots="noindex, follow"');
    }
    if (/<link\s+rel="canonical"/i.test(html)) {
      errors.push('404.html: must not have canonical tag');
    }
  } else {
    if (!/<link\s+rel="canonical"\s+href="https:\/\/[^"]+"/i.test(html)) {
      errors.push(`${file}: missing absolute <link rel="canonical">`);
    }
    const ogImg = html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/i);
    if (!ogImg || !ogImg[1].startsWith('https://')) {
      errors.push(`${file}: og:image must be an absolute https:// URL`);
    }
  }

  // JSON-LD validation
  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (ldMatches.length === 0 && file !== '404.html') {
    errors.push(`${file}: missing JSON-LD structured data`);
  }
  for (const m of ldMatches) {
    try {
      JSON.parse(m[1]);
    } catch (err) {
      errors.push(`${file}: invalid JSON-LD block: ${err.message}`);
    }
  }

  // Check all img tags for alt and existing files
  for (const m of html.matchAll(/<img\b([^>]*)>/gi)) {
    const attrs = m[1];
    const srcMatch = attrs.match(/\bsrc="([^"]+)"/i);
    const altMatch = attrs.match(/\balt="([^"]*)"/i);
    if (!altMatch) {
      errors.push(`${file}: <img> missing alt attribute (${srcMatch?.[1] || 'unknown'})`);
    }
    if (srcMatch && !srcMatch[1].startsWith('http')) {
      const target = path.join(root, srcMatch[1]);
      if (!fs.existsSync(target)) {
        errors.push(`${file}: missing image file ${srcMatch[1]}`);
      }
    }
  }

  // Check internal href / src / data-wave references
  for (const m of html.matchAll(/\b(?:href|src|data-wave)="([^"]+)"/gi)) {
    const val = m[1];
    if (/^(https?:|mailto:|tel:|\/_vercel\/)/.test(val)) continue;
    if (val.startsWith('#')) {
      const anchor = val.slice(1);
      if (anchor && !idIndex.get(file)?.has(anchor)) {
        errors.push(`${file}: broken same-page anchor #${anchor}`);
      }
      continue;
    }
    const [filePart, hashPart] = val.split('#');
    const targetPath = path.join(root, filePart);
    if (!fs.existsSync(targetPath)) {
      errors.push(`${file}: broken local reference "${val}"`);
    } else if (hashPart && filePart.endsWith('.html')) {
      if (!idIndex.get(filePart)?.has(hashPart)) {
        errors.push(`${file}: broken anchor #${hashPart} in "${val}"`);
      }
    }
  }

  if (!html.includes('/_vercel/insights/script.js')) {
    errors.push(`${file}: missing Vercel Web Analytics script`);
  }
  // Check script/link references
  if (!html.includes('src/styles/main.css') || !html.includes('src/scripts/config.js') || !html.includes('src/scripts/app.js')) {
    warnings.push(`${file}: check stylesheet/script paths`);
  }
}

// 5. Check sitemap.xml covers all non-404 HTML pages and uses valid 0.9 namespace
const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
if (!sitemap.includes('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"')) {
  errors.push('sitemap.xml must use standard xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"');
}
for (const file of htmlFiles) {
  if (file === '404.html') continue;
  const expected = file === 'index.html' ? '/' : `/${file}`;
  if (!sitemap.includes(expected)) {
    errors.push(`sitemap.xml missing URL for ${file}`);
  }
}

// 6. Check robots.txt & llms.txt
const robots = fs.readFileSync(path.join(root, 'robots.txt'), 'utf8');
if (!/Sitemap:\s*https:\/\//i.test(robots)) {
  errors.push('robots.txt missing Sitemap directive');
}
if (!fs.existsSync(path.join(root, 'llms.txt')) || !fs.existsSync(path.join(root, 'llms-full.txt'))) {
  errors.push('Missing llms.txt or llms-full.txt');
}

if (warnings.length) {
  console.warn('WARNINGS:\n' + warnings.map((w) => '  - ' + w).join('\n'));
}
if (errors.length) {
  console.error('VERIFICATION FAILED:\n' + errors.map((e) => '  - ' + e).join('\n'));
  process.exit(1);
}
console.log(`VERIFICATION PASSED: ${htmlFiles.length} HTML pages, JS, CSS, JSON-LD, links, assets, and SEO/GEO manifests verified cleanly.`);
