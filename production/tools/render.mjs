#!/usr/bin/env node
// Build → check → render → Instagram finishing → verify, for one or both voices, plus the cover.
//   node tools/render.mjs episodes/002-swiss-style-quick --voice C     (one voice)
//   node tools/render.mjs episodes/002-swiss-style-quick --voice all   (every voice that has a recording)
//   add --draft for a fast low-quality preview render
//   add --overlay for a review render with the Instagram UI template from Figma at 22 % on top (never for publishing)
//   add --export <dir> to copy the finished MP4s, covers and captions to a folder (e.g. Desktop/Design Archive/export)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { build, buildCover } from './build.mjs';
import { loadEpisode } from './lib/script.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const HF = path.join(ROOT, 'node_modules', 'hyperframes', 'bin', 'hyperframes.mjs');

// Instagram Reels delivery spec
export const IG = {
  width: 1080, height: 1920, fps: 30,
  video: ['--quality', 'delivery', '--crf', '14', '--keyframe-interval', '2'],   // H.264, yuv420p (HyperFrames default chroma)
  loudness: { I: -14, TP: -1.5, LRA: 11 },                                       // ≈ −14 LUFS, true peak ≤ −1 dBTP after AAC
  audio: ['-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-ac', '2'],
};

const hf = (cwd, args, opts = {}) => execFileSync('node', [HF, ...args], { cwd, encoding: 'utf8', maxBuffer: 64 << 20, ...opts });
const ff = args => execFileSync('ffmpeg', ['-hide_banner', '-nostdin', ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64 << 20 });
const stderrOf = args => spawnSync('ffmpeg', ['-hide_banner', '-nostdin', ...args], { encoding: 'utf8', maxBuffer: 64 << 20 }).stderr;

function check(dir, { finale = false } = {}) {
  let raw;
  try { raw = hf(dir, ['check', '--safe-zone', 'reels', '--json'], { stdio: ['ignore', 'pipe', 'ignore'] }); }
  catch (e) { raw = String(e.stdout || ''); }
  const r = JSON.parse(raw);
  const secs = ['lint', 'runtime', 'layout', 'motion', 'contrast', 'craft', 'audio'];
  const errors = secs.flatMap(s => r[s].findings.filter(x => x.severity === 'error').map(x => `${s}:${x.code} ${x.selector || ''}`));
  // Accepted by design, reported apart:
  //  · captions sit at y 1564 (Figma CC component), below HyperFrames' generic Reels text band;
  //  · with a finale the film ends on pictures (ref1), so its last on-screen label is short by intent; the closing
  //    words stay readable because the last caption is held until the cut.
  const REASON = { outside_safe_zone: 'Figma caption position y 1564', line_unread: 'ends on the finale montage; closing caption held to the cut' };
  const isAccepted = x => (x.code === 'outside_safe_zone' && x.selector === '#captions') || (finale && x.code === 'line_unread' && /last line/i.test(x.message || ''));
  const all = secs.flatMap(s => r[s].findings.filter(x => x.severity === 'warning').map(x => ({ s, x })));
  const warnings = all.filter(({ x }) => !isAccepted(x)).map(({ s, x }) => `${s}:${x.code} ${x.selector || ''}`);
  const accepted = [...new Set(all.filter(({ x }) => isAccepted(x)).map(({ s, x }) => `${s}:${x.code} ${x.selector} (${REASON[x.code]})`))];
  return { ok: r.ok, errors, warnings, accepted };
}

function finish(src, dst) {
  const L = IG.loudness;
  const pass1 = stderrOf(['-i', src, '-af', `loudnorm=I=${L.I}:TP=${L.TP}:LRA=${L.LRA}:print_format=json`, '-f', 'null', '-']);
  const m = JSON.parse(pass1.slice(pass1.lastIndexOf('{'), pass1.lastIndexOf('}') + 1));
  const af = `loudnorm=I=${L.I}:TP=${L.TP}:LRA=${L.LRA}:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true`;
  ff(['-y', '-i', src, '-map', '0:v:0', '-map', '0:a:0', '-c:v', 'copy', '-af', af, ...IG.audio, '-movflags', '+faststart', dst]);
}

function verify(file) {
  const probe = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', file], { encoding: 'utf8' }));
  const v = probe.streams.find(s => s.codec_type === 'video'), a = probe.streams.find(s => s.codec_type === 'audio');
  const eb = stderrOf(['-i', file, '-af', 'ebur128=peak=true', '-f', 'null', '-']);
  const I = +eb.match(/I:\s+(-?[\d.]+) LUFS/g).pop().match(/-?[\d.]+/)[0];
  const TP = +eb.match(/Peak:\s+(-?[\d.]+) dBFS/g).pop().match(/-?[\d.]+/)[0];
  const [n, d] = v.r_frame_rate.split('/').map(Number);
  const res = {
    file: path.basename(file), sizeMB: +(probe.format.size / 1048576).toFixed(1), duration: +(+probe.format.duration).toFixed(2),
    video: { codec: v.codec_name, profile: v.profile, pix_fmt: v.pix_fmt, width: v.width, height: v.height, fps: +(n / d).toFixed(3), bitrateMbps: +(v.bit_rate / 1e6).toFixed(1) },
    audio: a ? { codec: a.codec_name, sample_rate: +a.sample_rate, channels: a.channels, bitrateKbps: Math.round(a.bit_rate / 1000) } : null,
    loudness: { integratedLUFS: I, truePeakDBTP: TP },
  };
  const fails = [];
  if (v.codec_name !== 'h264') fails.push('video codec');
  if (v.pix_fmt !== 'yuv420p') fails.push('pixel format');
  if (v.width !== IG.width || v.height !== IG.height) fails.push('size');
  if (Math.abs(n / d - IG.fps) > 0.01) fails.push('fps');
  if (!a || a.codec_name !== 'aac' || +a.sample_rate !== 48000) fails.push('audio');
  if (Math.abs(I - IG.loudness.I) > 1) fails.push('loudness');
  if (TP > -1) fails.push('true peak');
  res.instagramReady = fails.length === 0; res.fails = fails;
  return res;
}

const args = process.argv.slice(2);
const dir = args.find(a => !a.startsWith('--'));
const vi = args.indexOf('--voice');
const overlay = args.includes('--overlay');
const draft = args.includes('--draft') || overlay;
const ei = args.indexOf('--export');
const exportDir = ei >= 0 ? args[ei + 1] : process.env.DA_EXPORT_DIR;
const ep = loadEpisode(dir);
const voices = vi >= 0 && args[vi + 1] !== 'all' ? [args[vi + 1]] : (vi >= 0 ? Object.keys(ep.voice.candidates).filter(v => fs.existsSync(path.join(ep.dir, 'vo', v, 'timing.json'))) : [ep.voice.default]);
const outDir = path.join(ep.dir, 'out');
const PREFIX = ep.format === 'sites' ? 'OT' : 'DA';   // file prefix per series
fs.mkdirSync(outDir, { recursive: true });
const summary = [];

for (const voice of voices) {
  console.log(`\n=== ${ep.id} · voice ${voice} ===`);
  const { out, report } = build(dir, voice, { overlay });
  const c = check(out, { finale: !!ep.scenes.finale });
  console.log(`check: ${c.errors.length} errors, ${c.warnings.length} warnings${c.accepted.length ? `, accepted: ${c.accepted.join('; ')}` : ''}`);
  if (c.errors.length) { console.log(c.errors.join('\n')); process.exit(1); }
  const base = `${PREFIX}-${ep.id}_voice-${voice}${overlay ? '_review-overlay' : draft ? '_draft' : ''}`;
  const tmp = path.join(outDir, `${base}.tmp.mp4`), final = path.join(outDir, `${base}.mp4`);
  const t0 = Date.now();
  hf(out, ['render', '-o', tmp, '--fps', String(IG.fps), ...(draft ? ['--quality', 'draft'] : IG.video), '--workers', '4', '--quiet'], { stdio: 'inherit' });
  finish(tmp, final);
  fs.rmSync(tmp);
  const v = verify(final);
  v.renderSeconds = Math.round((Date.now() - t0) / 1000);
  v.voice = voice; v.check = { errors: c.errors.length, warnings: c.warnings, accepted: c.accepted };
  fs.copyFileSync(path.join(out, 'captions.srt'), path.join(outDir, `${base}.srt`));
  fs.writeFileSync(path.join(outDir, `${base}.report.json`), JSON.stringify({ ...v, build: report }, null, 2));
  console.log(JSON.stringify(v, null, 2));
  summary.push(v);
}

// cover (voice-independent)
const coverDir = buildCover(dir);
const snap = hf(coverDir, ['snapshot', '--at', '0'], { stdio: ['ignore', 'pipe', 'pipe'] });
const png = snap.match(/(\S+frame-00-at-0s\.png)/)[1];
const cover = path.join(outDir, `${PREFIX}-${ep.id}_cover.png`);
fs.copyFileSync(png, cover);
ff(['-y', '-i', cover, '-q:v', '2', cover.replace(/\.png$/, '.jpg')]);
console.log(`cover: ${cover}`);
if (exportDir && !draft) {
  fs.mkdirSync(exportDir, { recursive: true });
  for (const fname of fs.readdirSync(outDir)) if (/\.(mp4|png|jpg|srt)$/.test(fname)) fs.copyFileSync(path.join(outDir, fname), path.join(exportDir, fname));
  console.log(`exported to ${exportDir}`);
}
console.log(`\n${summary.map(s => `${s.file}: ${s.instagramReady ? 'Instagram-ready' : 'CHECK ' + s.fails.join(', ')} · ${s.duration}s · ${s.sizeMB} MB · ${s.loudness.integratedLUFS} LUFS / ${s.loudness.truePeakDBTP} dBTP`).join('\n')}`);
