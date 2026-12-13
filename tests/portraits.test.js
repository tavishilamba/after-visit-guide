const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {resolve} = require('node:path');

test('handover permits its own portrait sheets and both files exist', () => {
  const read = file => readFileSync(resolve(__dirname, '..', file));
  const page = read('handover.html').toString();
  const policy = page.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)[1];
  assert.ok(policy.split(';').map(rule => rule.trim()).includes("img-src 'self'"));
  const style = read('handover.css').toString();
  for (const file of ['resident-portraits-white.jpg', 'portraits.jpg']) {
    assert.ok(style.includes('url(' + file + ')'));
    assert.equal(read(file).readUInt16BE(0), 0xffd8);
  }
});
