import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));

export const CODE_ASSETS = [
  'index.html',
  'style.css',
  'guide.js',
  'app.js',
  'handover.html',
  'handover.css',
  'residents.js',
  'handover.js'
];

export const CODE_PAYLOAD_BUDGET_BYTES = 100 * 1024; // 100 KiB (PERF-001)
const ALLOWED_GUIDANCE_HOSTS = new Set(['www.nhs.uk', 'www.nice.org.uk', 'www.cqc.org.uk']);

function walkFiles(dir, baseDir) {
  const results = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkFiles(full, baseDir));
    else if (/\.(html|css|js|mjs|json|md|yml|yaml)$/i.test(entry.name)) results.push(full);
  }
  return results;
}

export function auditQuality(baseDir = root) {
  const errors = [];
  const read = rel => readFileSync(resolve(baseDir, rel), 'utf8');

  // 1. Runtime code payload budget (PERF-001)
  const assetSizes = {};
  let totalCodeBytes = 0;
  for (const rel of CODE_ASSETS) {
    const bytes = statSync(resolve(baseDir, rel)).size;
    assetSizes[rel] = bytes;
    totalCodeBytes += bytes;
  }
  if (totalCodeBytes > CODE_PAYLOAD_BUDGET_BYTES) {
    errors.push(`Runtime code payload ${totalCodeBytes} bytes exceeds ${CODE_PAYLOAD_BUDGET_BYTES} byte budget.`);
  }

  // 2. External URLs & noopener noreferrer (SEC-003)
  for (const rel of ['index.html', 'handover.html', 'guide.js', 'app.js', 'handover.js', 'residents.js']) {
    const src = read(rel);
    for (const match of src.matchAll(/https?:\/\/[^\s'"`)<>]+/g)) {
      const parsed = new URL(match[0]);
      if (parsed.protocol !== 'https:') errors.push(`Insecure non-HTTPS URL in ${rel}: ${match[0]}`);
      if (!ALLOWED_GUIDANCE_HOSTS.has(parsed.hostname)) errors.push(`Unexpected external host in ${rel}: ${parsed.hostname}`);
    }
    if (rel.endsWith('.html')) {
      for (const tag of src.matchAll(/<a\b[^>]*target="_blank"[^>]*>/gi)) {
        if (!/rel="noopener noreferrer"/i.test(tag[0])) errors.push(`HTML anchor with target="_blank" missing rel="noopener noreferrer" in ${rel}`);
      }
    } else if (/\.target\s*=\s*['"]_blank['"]/.test(src) && !/\.rel\s*=\s*['"]noopener noreferrer['"]/.test(src)) {
      errors.push(`JS target="_blank" assignment missing rel="noopener noreferrer" in ${rel}`);
    }
  }

  // 3. Accessibility structure invariants (UX-001)
  for (const htmlFile of ['index.html', 'handover.html']) {
    const html = read(htmlFile);
    if (!/<html[^>]*\blang="en-GB"/i.test(html)) errors.push(`${htmlFile} missing lang="en-GB".`);
    if (!/<title>[^<]+<\/title>/i.test(html)) errors.push(`${htmlFile} missing non-empty <title>.`);
    if ((html.match(/<h1\b/gi) || []).length !== 1) errors.push(`${htmlFile} must contain exactly one <h1>.`);
    if (!/<main\b/i.test(html)) errors.push(`${htmlFile} missing <main> landmark.`);
    const viewport = html.match(/<meta[^>]*name="viewport"[^>]*>/i)?.[0] || '';
    if (/user-scalable\s*=\s*no|maximum-scale\s*=\s*1(\.0)?/i.test(viewport)) {
      errors.push(`${htmlFile} viewport meta disables zoom.`);
    }
  }
  if (!/href="#main"/.test(read('index.html'))) errors.push('index.html missing #main skip link.');

  // 4. CI workflow supply-chain pinning (SEC-004)
  const workflow = read('.github/workflows/verify.yml');
  if (!/contents:\s*read/.test(workflow)) errors.push('verify.yml must scope permissions to contents: read.');
  if (!/persist-credentials:\s*false/.test(workflow)) errors.push('verify.yml must set persist-credentials: false.');
  for (const uses of workflow.matchAll(/uses:\s*([^\s]+)/g)) {
    if (!/@[0-9a-f]{40}$/.test(uses[1])) errors.push(`verify.yml action not pinned to 40-char SHA: ${uses[1]}`);
  }

  // 5. Secret/token scan across repo files
  const secretPatterns = [
    ['GitHub classic PAT', /\bghp_[A-Za-z0-9]{20,}\b/],
    ['GitHub fine-grained PAT', /\bgithub_pat_[A-Za-z0-9_]{20,}\b/],
    ['AWS access key', /\bAKIA[0-9A-Z]{16}\b/],
    ['Private key header', /-----BEGIN [A-Z ]*PRIVATE KEY-----/]
  ];
  for (const file of walkFiles(baseDir, baseDir)) {
    const content = readFileSync(file, 'utf8');
    for (const [label, regex] of secretPatterns) {
      if (regex.test(content)) errors.push(`Potential ${label} detected in ${file}`);
    }
  }

  return { errors, assetSizes, totalCodeBytes };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { errors, assetSizes, totalCodeBytes } = auditQuality();
  if (errors.length) {
    for (const err of errors) console.error('ERROR:', err);
    process.exit(1);
  }
  console.log(`Quality, payload (${totalCodeBytes} / ${CODE_PAYLOAD_BUDGET_BYTES} bytes), SAST, and accessibility audit passed.`);
  console.log(JSON.stringify(assetSizes));
}
