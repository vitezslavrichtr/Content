#!/usr/bin/env node
// Render an HTML/SVG fragment to a PNG (e.g. to turn episode art into gallery images).
//   node tools/rasterize.mjs <fragment.html|.svg> <out.png> <width> <height> [scale=2]
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
const [src, out, w, h, scale = 2] = process.argv.slice(2);
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const fonts = fs.readFileSync(path.join(ROOT, 'template/fonts.css'), 'utf8').replace(/url\('assets\//g, `url('file://${ROOT}/template/assets/`);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +scale });
// annotations ([data-anno]) belong to the animated specimen, not to a still image
const tmp = path.join(os.tmpdir(), `rasterize-${process.pid}.html`);
fs.writeFileSync(tmp, `<!doctype html><meta charset="utf-8"><style>${fonts} html,body{margin:0;width:${w}px;height:${h}px;overflow:hidden;background:#000} [data-anno]{display:none}</style><div style="position:relative;width:${w}px;height:${h}px">${fs.readFileSync(src, 'utf8')}</div>`);
await p.goto('file://' + tmp, { waitUntil: 'load' });
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: out, clip: { x: 0, y: 0, width: +w, height: +h } });
await b.close();
fs.rmSync(tmp, { force: true });
console.log(`${out} ${w}×${h} @${scale}x`);
