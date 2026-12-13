const { test } = require('node:test');
const assert = require('node:assert/strict');

test('governance, traceability, CSP, and DOM-safety invariants hold', async () => {
  const { validateGovernance } = await import('../scripts/validate_governance.mjs');
  const errors = validateGovernance();
  assert.deepEqual(errors, []);
});
