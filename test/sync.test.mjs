import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { sync } from '../scripts/sync.mjs';

const write = async (root, rel, text) => {
  await fs.mkdir(path.dirname(path.join(root, rel)), { recursive: true });
  await fs.writeFile(path.join(root, rel), text);
};
const read = (root, rel) => fs.readFile(path.join(root, rel), 'utf8').catch(() => undefined);

test('mirrors the files the extension reads and follows upstream changes', async () => {
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'sync-'));
  const src = path.join(tmp, 'src');
  const out = path.join(tmp, 'out');
  for (const f of ['tracker.json', 'credit_names.txt', 'LICENSE.md']) await write(src, f, f);
  await write(src, 'sprite/0025/AnimData.xml', 'xml');
  await write(src, 'sprite/0025/credits.txt', 'credits');
  await write(src, 'sprite/0025/Idle-Anim.png', 'v1');
  await write(src, 'sprite/0025/Idle-Shadow.png', 'skip');
  await write(src, 'sprite/0025/0000/0001/Walk-Anim.png', 'shiny');

  assert.deepEqual(await sync(src, out, 1), { added: 7, updated: 0, removed: 0, total: 4 });
  assert.equal(await read(out, 'sprite/0025/Idle-Shadow.png'), undefined);
  assert.equal(await read(out, 'sprite/0025/0000/0001/Walk-Anim.png'), 'shiny');

  await write(src, 'sprite/0025/Idle-Anim.png', 'v2');
  await fs.rm(path.join(src, 'sprite/0025/0000'), { recursive: true });
  assert.deepEqual(await sync(src, out, 1), { added: 0, updated: 1, removed: 1, total: 3 });
  assert.equal(await read(out, 'sprite/0025/Idle-Anim.png'), 'v2');
  assert.deepEqual(await sync(src, out, 1), { added: 0, updated: 0, removed: 0, total: 3 });
});

test('refuses a checkout that looks broken instead of emptying the mirror', async () => {
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'sync-'));
  await assert.rejects(sync(path.join(tmp, 'missing'), path.join(tmp, 'out'), 1), /only 0 sprite files/);
});
