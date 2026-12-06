// Mirrors the files Poke Agents reads from a PMD Sprite Collab checkout:
// every AnimData.xml, credits.txt and *-Anim.png under sprite/, plus the
// tracker, the credit names and the license. Files removed upstream are
// removed here too. Usage: node scripts/sync.mjs <SpriteCollab checkout>
import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const KEEP = /(^|\/)(AnimData\.xml|credits\.txt|[^/]+-Anim\.png)$/;
const ROOT_FILES = ['tracker.json', 'credit_names.txt', 'LICENSE.md'];
// A broken or partial checkout must never empty the mirror.
const MIN_FILES = Number(process.env.MIN_FILES ?? 10_000);

export async function sync(src, out, minFiles = MIN_FILES) {
  const wanted = (await files(path.join(src, 'sprite'))).filter((f) => KEEP.test(f));
  if (wanted.length < minFiles) throw new Error(`only ${wanted.length} sprite files in ${src}, expected at least ${minFiles}`);
  for (const f of ROOT_FILES) await fs.access(path.join(src, f));

  const count = { added: 0, updated: 0, removed: 0 };
  const copy = async (rel) => {
    const from = path.join(src, rel);
    const to = path.join(out, rel);
    const before = await fs.readFile(to).catch(() => undefined);
    const data = await fs.readFile(from);
    if (before?.equals(data)) return;
    await fs.mkdir(path.dirname(to), { recursive: true });
    await fs.writeFile(to, data);
    count[before ? 'updated' : 'added']++;
  };
  for (const f of wanted) await copy(`sprite/${f}`);
  for (const f of ROOT_FILES) await copy(f);

  const keep = new Set(wanted);
  for (const f of await files(path.join(out, 'sprite'))) {
    if (keep.has(f)) continue;
    await fs.rm(path.join(out, 'sprite', f));
    count.removed++;
  }
  return { ...count, total: wanted.length };
}

async function files(dir) {
  const entries = await fs.readdir(dir, { recursive: true, withFileTypes: true }).catch(() => []);
  return entries.filter((e) => e.isFile()).map((e) => path.relative(dir, path.join(e.parentPath, e.name)).split(path.sep).join('/'));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const src = path.resolve(process.argv[2] ?? 'upstream');
  const out = fileURLToPath(new URL('..', import.meta.url));
  const result = await sync(src, out);
  const sha = execFileSync('git', ['-C', src, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  await fs.writeFile(path.join(out, 'UPSTREAM'), `${sha}\n`);
  console.log(`SpriteCollab ${sha.slice(0, 7)}: ${result.total} files, ${result.added} added, ${result.updated} updated, ${result.removed} removed.`);
}
