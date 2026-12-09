#!/usr/bin/env node
// Puts a video or captions file into `site/media/` under a content-hashed name and records it in
// `src/video.json`, the manifest every template reads. No dependencies.
//
//   node scripts/video.mjs trailer-de.mp4 trailer-de.vtt     add or replace by the file's own name
//   node scripts/video.mjs --prefix uc- gehen-720.mp4        the logical name gets a prefix
//   node scripts/video.mjs --as trailer-de.mp4 cut-v2.mp4    a different logical name for one file
//   node scripts/video.mjs --adopt                           record hashed files that are already there
//   node scripts/video.mjs --list
//
// The logical name (`trailer-de.mp4`) is what `src/media.mjs` asks for; the stored name carries
// the first 12 hex digits of the file's SHA-256 (`trailer-de.2ae5a364694e.mp4`), so a host may
// cache it for good. Replacing a file removes the old copy. Then: `node src/build.mjs`.

import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { basename, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const mediaDir = join(root, 'site/media');
const manifestPath = join(root, 'src/video.json');
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {};
const KINDS = new Set(['.mp4', '.webm', '.vtt']);
const hashOf = (file) => createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 12);
const save = () => {
  const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(manifestPath, `${JSON.stringify(sorted, null, 2)}\n`);
};

const args = process.argv.slice(2);
if (!args.length || args[0] === '--help') {
  console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 15).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
  process.exit(0);
}

if (args[0] === '--list') {
  for (const [name, { file, bytes }] of Object.entries(manifest)) console.log(`${name.padEnd(28)} ${String(Math.round(bytes / 1024)).padStart(6)} KiB  ${file}`);
  process.exit(0);
}

if (args[0] === '--adopt') {
  for (const stored of readdirSync(mediaDir)) {
    const match = /^(.+)\.([0-9a-f]{12})(\.(?:mp4|webm|vtt))$/.exec(stored);
    if (!match) continue;
    const [, stem, hash, ext] = match;
    if (hashOf(join(mediaDir, stored)) !== hash) throw new Error(`${stored}: the name does not match the content`);
    manifest[`${stem}${ext}`] = { file: `media/${stored}`, bytes: statSync(join(mediaDir, stored)).size };
  }
  save();
  console.log(`${Object.keys(manifest).length} files in src/video.json`);
  process.exit(0);
}

let prefix = '';
let as = '';
const files = [];
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === '--prefix') prefix = args[(i += 1)];
  else if (args[i] === '--as') as = args[(i += 1)];
  else files.push(args[i]);
}
if (as && files.length !== 1) throw new Error('--as names one file');

for (const source of files) {
  const ext = extname(source);
  if (!KINDS.has(ext)) throw new Error(`${source}: only .mp4, .webm and .vtt`);
  const name = as || `${prefix}${basename(source)}`;
  const stored = `${basename(name, ext)}.${hashOf(source)}${ext}`;
  const previous = manifest[name]?.file;
  copyFileSync(source, join(mediaDir, stored));
  if (previous && previous !== `media/${stored}`) rmSync(join(root, 'site', previous), { force: true });
  manifest[name] = { file: `media/${stored}`, bytes: statSync(source).size };
  console.log(`${name} -> site/media/${stored}${previous && previous !== `media/${stored}` ? `  (replaces ${basename(previous)})` : ''}`);
}
save();
