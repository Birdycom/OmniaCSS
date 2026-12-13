// scripts/build-package-docs.mjs
// Copies the Markdown twins that `npm run docs:build` writes to public/docs into packages/core/docs,
// so that agents can read the CSS docs offline inside a project (no network needed).
// Map: public/docs/<folder>/*.md -> packages/core/docs/<folder>/*.md (same folders), plus packages/core/llms.txt
// Run: npm run docs:build  (or: npm run gen:package-docs)

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'public', 'docs');
const OUT = path.join(ROOT, 'packages', 'core', 'docs');

// Map: live hosts used in the docs -> the public hosts shipped with the package
const HOSTS = [
  ['https://omniacss.test', 'https://omniacss.eu'],
  ['https://omniaui.test', 'https://omniaui.eu'],
];

// Map: .test hosts -> .eu hosts
export function liveHosts(md) {
  let out = md;
  for (const [from, to] of HOSTS) out = out.split(from).join(to);
  return out;
}

// Map: a /docs/<pad> link -> the package-relative Markdown path it points at
function docTarget(pad) {
  let p = (pad || '').replace(/^\//, '');
  if (p.endsWith('.html')) p = p.slice(0, -'.html'.length);
  if (p === '' || p.endsWith('/')) return `docs/${p}index.md`;
  return `docs/${p}.md`;
}

// Map: Markdown links to the live docs -> relative links to the local files in `have`
export function localLinks(md, fromRel, have) {
  return md.replace(/\]\(https:\/\/omniacss\.eu\/docs(\/[^)#\s]*)?(#[^)\s]*)?\)/g, (all, pad, hash) => {
    // "/docs/colors" (clean URL of a folder page) is docs/colors/index.md
    let target = docTarget(pad);
    if (!have.has(target) && target.endsWith('.md')) target = target.replace(/\.md$/, '/index.md');
    if (!have.has(target)) return all;
    let rel = path.posix.relative(path.posix.dirname(fromRel), target);
    if (!rel.startsWith('.')) rel = `./${rel}`;
    return `](${rel}${hash || ''})`;
  });
}

// Map: every .md file under dir, as posix paths relative to dir
async function walk(dir, base = dir) {
  const out = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(abs, base)));
    else if (entry.isFile() && entry.name.endsWith('.md')) {
      out.push(path.posix.join(path.relative(base, abs).split(path.sep).join('/')));
    }
  }
  return out;
}

// Map: "[Title](docs/x.md)" -> "Title"
function plain(text) {
  return text.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').trim();
}

function titleOf(md) {
  const line = md.split('\n').find((l) => l.startsWith('# '));
  return line ? plain(line.slice(2)) : '';
}

async function main() {
  let exists = true;
  try {
    await fs.access(SRC);
  } catch {
    exists = false;
  }
  if (!exists) {
    console.log('[package-docs] no Markdown twins in public/docs, run npm run docs:build first');
    return;
  }

  const files = (await walk(SRC)).sort();
  const have = new Set(files.map((rel) => `docs/${rel}`));

  await fs.rm(OUT, { recursive: true, force: true });

  let bytes = 0;
  const titles = [];
  for (const rel of files) {
    const pkgRel = `docs/${rel}`;
    const md = liveHosts(await fs.readFile(path.join(SRC, rel), 'utf8'));
    const text = localLinks(md, pkgRel, have);
    const dest = path.join(OUT, rel);
    await fs.mkdir(path.dirname(dest), { recursive: true });
    await fs.writeFile(dest, text, 'utf8');
    bytes += Buffer.byteLength(text);
    titles.push([pkgRel, titleOf(text)]);
  }

  const pkg = JSON.parse(await fs.readFile(path.join(ROOT, 'package.json'), 'utf8'));
  titles.sort((a, b) => {
    if (a[0] === 'docs/index.md') return -1;
    if (b[0] === 'docs/index.md') return 1;
    return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0;
  });

  const lines = [
    `# OmniaCSS ${pkg.version} (package docs)`,
    '',
    '> Utility-first CSS on modern CSS (layers, light-dark(), container queries). These files are the docs of this version, offline; the live docs are at https://omniacss.eu/llms.txt.',
    '',
    '- [Skill](skills/omniacss/SKILL.md)',
    '',
    '## Docs',
    '',
    ...titles.map(([rel, title]) => `- [${title || rel}](${rel})`),
    '',
  ];
  await fs.writeFile(path.join(ROOT, 'packages', 'core', 'llms.txt'), lines.join('\n'), 'utf8');
  bytes += Buffer.byteLength(lines.join('\n'));

  console.log(`[package-docs] ${files.length} Markdown files -> packages/core/docs (${Math.round(bytes / 1024)} KB)`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await main();
