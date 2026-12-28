import test from 'node:test';
import assert from 'node:assert/strict';
import { checkContact } from '../lib/contact.ts';

test('accepts a normal message and trims it', () => {
  const r = checkContact({ name: ' Ana ', email: 'ana@example.com', message: 'Hi' });
  assert.deepEqual(r, { ok: true, data: { name: 'Ana', email: 'ana@example.com', message: 'Hi' } });
});
test('names every field that is missing', () => {
  assert.deepEqual(checkContact(null), { ok: false, bad: ['name', 'email', 'message'] });
});
test('rejects bad emails and header tricks', () => {
  for (const email of ['ana', 'a@b', 'a@b.com, c@d.com', 'x <a@b.com>'])
    assert.deepEqual(checkContact({ name: 'A', email, message: 'Hi' }), { ok: false, bad: ['email'] });
  const r = checkContact({ name: 'A\r\nBcc: x', email: 'a@b.com', message: 'Hi' });
  assert.ok(r.ok && !/[\r\n]/.test(r.data.name));
});
