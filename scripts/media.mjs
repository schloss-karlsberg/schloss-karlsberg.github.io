#!/usr/bin/env node
// Derives the responsive pictures from the sources named in `src/media.mjs`.
//
//   node scripts/media.mjs            every slot
//   node scripts/media.mjs hero era1789   only these slots
//
// Needs `ffmpeg` and `ffprobe` (JPEG and AVIF) and `cwebp` (WebP) on the PATH. No npm packages.
// Output: `site/media/<slot>-<width>.{avif,webp,jpg}` and `src/media.generated.json`.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { slots } from '../src/media.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'site/media');
const tmpDir = join(root, 'tmp/media');
const manifestPath = join(root, 'src/media.generated.json');
mkdirSync(outDir, { recursive: true });
mkdirSync(tmpDir, { recursive: true });

const run = (cmd, args) => execFileSync(cmd, args, { stdio: ['ignore', 'pipe', 'pipe'] });

function probe(file) {
  const out = run('ffprobe', [
    '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', file,
  ]).toString().trim();
  const [w, h] = out.split(',').map(Number);
  return { w, h };
}

/** The largest crop of the slot's aspect ratio, placed around the focus point (0..1 each). */
function cropFor(source, [aw, ah], [fx, fy] = [0.5, 0.5]) {
  let cw = source.w;
  let ch = Math.round((cw * ah) / aw);
  if (ch > source.h) {
    ch = source.h;
    cw = Math.round((ch * aw) / ah);
  }
  cw -= cw % 2;
  ch -= ch % 2;
  const x = Math.round(Math.min(Math.max(fx * source.w - cw / 2, 0), source.w - cw));
  const y = Math.round(Math.min(Math.max(fy * source.h - ch / 2, 0), source.h - ch));
  return { cw, ch, x, y };
}

const QUALITY = {
  // Placeholders are temporary: smaller files, no AVIF.
  placeholder: { formats: ['webp', 'jpg'], jpg: 5, webp: 72, avif: 36 },
  final: { formats: ['avif', 'webp', 'jpg'], jpg: 3, webp: 80, avif: 30 },
};

const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {};
const only = process.argv.slice(2);
let total = 0;

for (const [name, slot] of Object.entries(slots)) {
  if (only.length && !only.includes(name)) continue;
  const srcPath = join(root, slot.src);
  if (!existsSync(srcPath)) {
    console.warn(`! ${name}: source missing (${slot.src}); slot skipped`);
    delete manifest[name];
    continue;
  }
  const source = probe(srcPath);
  const { cw, ch, x, y } = cropFor(source, slot.aspect, slot.focus);
  const q = slot.placeholder ? QUALITY.placeholder : QUALITY.final;
  const formats = slot.formats ?? q.formats;
  // Never upscale; a size within a tenth of the largest one is not worth its bytes.
  const cap = Math.min(Math.max(...slot.widths), cw);
  const widths = [...new Set(slot.widths.filter((w) => w <= cap * 0.9).concat(cap))].sort((a, b) => a - b);
  const entry = { aspect: slot.aspect, variants: {} };

  for (const width of widths) {
    const height = Math.round((width * slot.aspect[1]) / slot.aspect[0]);
    const filter = `crop=${cw}:${ch}:${x}:${y},scale=${width}:${height}:flags=lanczos`;
    const png = join(tmpDir, `${name}-${width}.png`);
    run('ffmpeg', ['-y', '-loglevel', 'error', '-i', srcPath, '-vf', filter, '-frames:v', '1', png]);

    for (const format of formats) {
      const file = `${name}-${width}.${format}`;
      const out = join(outDir, file);
      if (format === 'jpg') {
        run('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-q:v', String(q.jpg), '-pix_fmt', 'yuvj420p', out]);
      } else if (format === 'webp') {
        run('cwebp', ['-quiet', '-q', String(q.webp), '-m', '6', png, '-o', out]);
      } else if (format === 'avif') {
        run('ffmpeg', [
          '-y', '-loglevel', 'error', '-i', png, '-frames:v', '1', '-c:v', 'libsvtav1', '-crf', String(q.avif),
          '-preset', '4', '-pix_fmt', 'yuv420p10le', out,
        ]);
      }
      const bytes = statSync(out).size;
      total += bytes;
      (entry.variants[format] ??= []).push({ width, height, file: `media/${file}`, bytes });
    }
    rmSync(png);
  }
  manifest[name] = entry;
  const largest = entry.variants.jpg.at(-1);
  console.log(`${name.padEnd(18)} ${largest.width}x${largest.height}  ${formats.join(' ')}  widths ${widths.join(', ')}`);
}

writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`\n${(total / 1024).toFixed(0)} KiB written to site/media/`);
