import test from 'node:test';
import assert from 'node:assert/strict';
import { getLatest, latest, type Repo } from '../lib/github.ts';

const repo = (name: string, day: number, more: Partial<Repo> = {}): Repo => ({ name, description: null, homepage: null, topics: [], archived: false, pushed_at: `2026-12-${String(day).padStart(2, '0')}T10:00:00Z`, ...more });

test('newest first, one line per product', () => {
  const r = latest([repo('cuidacloud-app', 3), repo('cheros-web', 9), repo('cuidacloud-web', 5)]);
  assert.deepEqual(r.map((u) => [u.slug, u.date.slice(8, 10)]), [['cheros-pos', '09'], ['cuidacloud', '05']]);
});
test('an unknown repository stays hidden until it has the topic', () => {
  assert.deepEqual(latest([repo('secret-client', 9, { description: 'Private' })]), []);
  const [u] = latest([repo('new-app', 9, { topics: ['portfolio'], description: 'An app | Una app', homepage: 'javascript:alert(1)' })]);
  assert.deepEqual([u.name, u.note, u.href], ['New app', { en: 'An app', es: 'Una app' }, undefined]);
});
test('a description never shows without the topic', () => {
  assert.equal(latest([repo('cheros-web', 9, { description: 'Internal note' })])[0].note, undefined);
});
test('skips archived repositories and names from Object', () => {
  assert.deepEqual(latest([repo('cheros-web', 9, { archived: true }), repo('constructor', 9)]), []);
});
test('returns nothing when GitHub fails', async (t) => {
  t.mock.method(console, 'error', () => {});
  t.mock.method(globalThis, 'fetch', async () => new Response('', { status: 403 }));
  assert.deepEqual(await getLatest(), []);
});
