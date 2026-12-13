import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));

const requiredFiles = [
  'AGENTS.md',
  'CHANGELOG.md',
  'CONTRIBUTING.md',
  'ENGINEERING.md',
  'GOVERNANCE.md',
  'README.md',
  'ROADMAP.md',
  'SECURITY.md',
  '.github/ISSUE_TEMPLATE/bug_report.md',
  '.github/ISSUE_TEMPLATE/engineering_change.md',
  '.github/pull_request_template.md',
  '.github/workflows/verify.yml',
  'docs/vision/VISION.md',
  'docs/planning/SEMP.md',
  'docs/planning/BACKLOG_AND_DEBT.md',
  'docs/requirements/REQUIREMENTS.md',
  'docs/requirements/TRACEABILITY.md',
  'docs/architecture/ARCHITECTURE.md',
  'docs/decisions/README.md',
  'docs/security/THREAT_MODEL.md',
  'docs/risks/RISK_REGISTER.md',
  'docs/operations/OPERATIONS.md',
  'docs/compliance/STANDARDS_ALIGNMENT.md',
  'docs/evaluation/EVIDENCE_LEDGER.md',
  'specifications/traceability/rtm.json'
];

export function validateGovernance(baseDir = root) {
  const errors = [];
  const read = rel => readFileSync(resolve(baseDir, rel), 'utf8');

  for (const rel of requiredFiles) {
    if (!existsSync(resolve(baseDir, rel))) errors.push(`Missing required governance file: ${rel}`);
  }

  const rtmPath = resolve(baseDir, 'specifications/traceability/rtm.json');
  const reqDocPath = resolve(baseDir, 'docs/requirements/REQUIREMENTS.md');
  if (existsSync(rtmPath) && existsSync(reqDocPath)) {
    const rtm = JSON.parse(readFileSync(rtmPath, 'utf8'));
    if (!Array.isArray(rtm.requirements) || rtm.requirements.length === 0) {
      errors.push('rtm.json must contain a non-empty requirements array.');
    } else {
      const rtmIds = new Set();
      for (const entry of rtm.requirements) {
        if (!entry.id || !entry.issue || !Array.isArray(entry.implementation) || entry.implementation.length === 0) {
          errors.push(`Invalid RTM entry for ${entry.id || '<missing id>'}`);
          continue;
        }
        if (rtmIds.has(entry.id)) errors.push(`Duplicate RTM requirement ID: ${entry.id}`);
        rtmIds.add(entry.id);
        for (const p of [...entry.implementation, ...(entry.adrs || []), ...(entry.tests || [])]) {
          if (!existsSync(resolve(baseDir, p))) errors.push(`RTM ${entry.id} references missing file: ${p}`);
        }
      }
      const reqDoc = readFileSync(reqDocPath, 'utf8');
      const docIds = [...new Set([...reqDoc.matchAll(/\*\*((?:FND|FUNC|ARCH|SEC|PRIV|UX|PERF|REL|OPS|EVAL)-\d{3})\*\*/g)].map(m => m[1]))];
      for (const id of docIds) {
        if (!rtmIds.has(id)) errors.push(`Requirement ${id} in REQUIREMENTS.md is missing from rtm.json`);
      }
      for (const id of rtmIds) {
        if (!docIds.includes(id)) errors.push(`Requirement ${id} in rtm.json is missing from REQUIREMENTS.md`);
      }
    }
  }

  for (const htmlFile of ['index.html', 'handover.html']) {
    const html = read(htmlFile);
    if (!/http-equiv="Content-Security-Policy"/i.test(html)) errors.push(`${htmlFile} missing Content-Security-Policy meta tag.`);
    if (!/name="referrer"\s+content="no-referrer"/i.test(html)) errors.push(`${htmlFile} missing no-referrer meta tag.`);
  }

  const unsafePatterns = [
    ['innerHTML', /\.innerHTML\b/],
    ['outerHTML', /\.outerHTML\b/],
    ['document.write', /\bdocument\.write\s*\(/],
    ['eval', /\beval\s*\(/],
    ['new Function', /\bnew\s+Function\s*\(/]
  ];
  for (const jsFile of ['app.js', 'guide.js', 'handover.js', 'residents.js']) {
    const src = read(jsFile);
    for (const [label, pattern] of unsafePatterns) {
      if (pattern.test(src)) errors.push(`Unsafe DOM/eval pattern (${label}) detected in ${jsFile}`);
    }
  }

  return errors;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const errors = validateGovernance();
  if (errors.length) {
    for (const err of errors) console.error('ERROR:', err);
    process.exit(1);
  }
  console.log('Governance, traceability, and static security checks passed.');
}
