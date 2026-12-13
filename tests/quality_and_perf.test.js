'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');

test('payload budget, external guidance links, CI pinning, secret scan, and HTML accessibility pass', async () => {
  const { auditQuality, CODE_PAYLOAD_BUDGET_BYTES } = await import('../scripts/audit_quality.mjs');
  const { errors, totalCodeBytes } = auditQuality();
  assert.deepEqual(errors, []);
  assert.ok(totalCodeBytes > 0 && totalCodeBytes < CODE_PAYLOAD_BUDGET_BYTES);
});
