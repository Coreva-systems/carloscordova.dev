import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { projects } from '../lib/content.ts';

test('every demo has its picture, full clip and small clip', () => {
  for (const p of projects) for (const name of p.demo ? [p.demo.desk, p.demo.phone] : [])
    for (const file of [`${name}.webp`, `${name}.mp4`, `${name}-sm.mp4`]) assert.ok(existsSync(`public/video/${file}`), file);
});
