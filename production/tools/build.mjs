#!/usr/bin/env node
// Build a HyperFrames project for one episode and one voice.
//   node tools/build.mjs episodes/002-swiss-style --voice C
// Everything time-based (scenes, captions, sound effects, punch-ins) is derived from the
// chosen voice's word timings, so switching --voice A/C re-times the whole video.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { loadEpisode, align, sceneWindows, cue, captionGroups } from './lib/script.mjs';
import * as S from './lib/scenes.mjs';
import * as SITES from './lib/sites.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const TEMPLATE = path.join(ROOT, 'template');
const f = n => +(+n).toFixed(3);

// Where each sound effect's hit sits inside its file (s), measured once for the kit.
const SFX = {
  tick: { hit: 0.023, len: 0.12 }, 'tick-2': { hit: 0.058, len: 0.14 },
  pop: { hit: 0.111, len: 0.35 }, 'pop-2': { hit: 0.032, len: 0.3 },
  thump: { hit: 0.133, len: 0.6 }, 'thump-2': { hit: 0.0, len: 0.5 },
  swish: { hit: 0.199, len: 0.8 }, 'swish-2': { hit: 0.082, len: 0.7 },
  // the click from chilldesign.net (embedded in the site's script), level-matched copy
  click: { hit: 0.035, len: 0.3, file: 'click-norm' },
  // the "sites" series has its own pair (Magnific SFX): a mouse click for presses, a short whoosh for cuts
  'mouse-click': { hit: 0.045, len: 0.13 }, whoosh: { hit: 0.1, len: 0.6 },
};

// Caption width with the real font (Inter wght 600; emphasised words wght 800),
// so a line never leaves the frame.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let _inter, _heavy;
function captionWidth(words, size = 57.306, tracking = -1.7192) {
  try {
    const fontkit = require('fontkit');
    if (!_inter) { _inter = fontkit.openSync(path.join(TEMPLATE, 'assets/fonts/Inter-latin.woff2')); _inter = _inter.getVariation ? _inter.getVariation({ wght: 600 }) : _inter; }
    if (!_heavy) _heavy = fontkit.openSync(path.join(TEMPLATE, 'assets/fonts/Inter-latin.woff2')).getVariation({ wght: 800 });
    const inter = t => _inter.layout(t).advanceWidth * size / _inter.unitsPerEm + tracking * [...t].length;
    const heavy = t => _heavy.layout(t).advanceWidth * size / _heavy.unitsPerEm + tracking * [...t].length;
    return words.reduce((a, w, k) => a + (w.emph ? heavy(w.text) : inter(w.text)) + (k ? inter(' ') : 0), 0) + 2 * 12.627;
  } catch (e) { const t = words.map(w => w.text).join(' '); return [...t].length * 29.5 + 25; }
}

export function build(epDir, voice, { overlay = false } = {}) {
  const ep = loadEpisode(epDir);
  voice = voice || ep.voice.default;
  const vdir = path.join(ep.dir, 'vo', voice);
  const timing = JSON.parse(fs.readFileSync(path.join(vdir, 'timing.json'), 'utf8'));
  const { words, warnings } = align(ep, timing);
  if (warnings.length) console.warn('alignment warnings:\n  ' + warnings.join('\n  '));

  // ---- intro (Design Archive logo): a gap is opened in the voice clock and the voice is split around it
  const INTRO = ep.intro ? { position: ep.intro.position || 'afterHook', duration: ep.intro.duration ?? 2 } : null;
  let split = null;
  if (INTRO) {
    const hookWords = words.filter(w => w.scene === 'hook');
    split = INTRO.position === 'start' ? 0 : f(hookWords[hookWords.length - 1].end + 0.12);
    words.forEach(w => { if (w.start >= split) { w.start = f(w.start + INTRO.duration); w.end = f(w.end + INTRO.duration); } });
  }
  // the ending (finale): with a closing line, the video ends `hold` s after the last word plus the button shot
  const FIN = ep.scenes.finale || null;
  const sw = sceneWindows(ep, words, FIN && !FIN.silent ? { tail: (FIN.hold ?? 0.6) + (FIN.button ?? 0.27) } : undefined);
  let { wins } = sw; const { total, voiceEnd } = sw;
  if (INTRO) {
    const iw = { id: 'intro', start: split, end: split + INTRO.duration };
    if (INTRO.position === 'start') { wins[0].start = iw.end; wins = [iw, ...wins]; }
    else { const k = wins.findIndex(w => w.id === 'hook'); wins[k].end = iw.start; wins[k + 1].start = iw.end; wins.splice(k + 1, 0, iw); }
  }
  const W = Object.fromEntries(wins.map(w => [w.id, w]));
  const cueIn = scene => phrase => cue(words, scene, phrase).t;
  const emphStarts = scene => words.filter((w, k) => w.scene === scene && w.emph && !(words[k - 1] && words[k - 1].emph)).map(w => w.start);
  const fragDir = path.resolve(ep.dir, ep.fragmentsDir || 'fragments');
  const frag = name => fs.readFileSync(path.join(fragDir, name), 'utf8');

  // two formats share the pipeline: Design Archive (style history) and "sites" (3 useful websites)
  const SITE_FMT = ep.format === 'sites';
  // ident cues are resolved in order (e.g. the 1st and 2nd "Style.")
  const identCues = {}; let from = 0;
  if (!SITE_FMT) for (const [k, phrase] of Object.entries(ep.scenes.ident.cues)) { const r = cue(words, 'ident', phrase, from); identCues[k] = r.t; from = r.i + 1; }

  const has = id => !!W[id];
  const mediaDir = path.resolve(ep.dir, ep.mediaDir || 'media');
  const hookItems = ep.scenes.hook?.gallery?.map((it, k) => { const t = cueIn('hook')(it.cue); return { ...it, src: `media/${it.src}`, t, t0: k === 0 && t < 0.35 }; }) || null;
  const mediaSize = name => { const [w, h] = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', path.join(mediaDir, name)], { encoding: 'utf8' }).trim().split(',').map(Number); return { w, h }; };
  const hook = SITE_FMT && ep.series?.title ? SITES.titleHook({ ep, win: W.hook, items: hookItems, cueIn: cueIn('hook') })
    : S.hook({ ep, win: W.hook, frag, emphTimes: emphStarts('hook'), items: hookItems });
  const introHtml = INTRO && S.intro({ win: W.intro, wordmark: ep.series?.working ? ep.series.name : null });
  const ident = !SITE_FMT && S.ident({ ep, win: W.ident, c: identCues });
  const origin = !SITE_FMT && S.origin({ ep, win: W.origin, cueIn: cueIn('origin') });
  const anatomy = !SITE_FMT && S.anatomy({ ep, win: W.anatomy, frag, cueIn: cueIn('anatomy') });
  const siteIds = SITE_FMT ? wins.map(w => w.id).filter(id => /^site\d+$/.test(id)) : [];
  const sites = siteIds.map((id, k) => ({ id, ...SITES.site({ id, n: k + 1, of: siteIds.length, cfg: ep.scenes[id], win: W[id], cueIn: cueIn(id), mediaSize }) }));
  const after = id => wins[wins.findIndex(w => w.id === id) + 1]?.id;
  // into the finale the contrast scene cuts hard instead of fading to black
  const contrast = has('contrast') && S.contrast({ ep, win: W.contrast, frag, cueIn: cueIn('contrast'), fadeOut: after('contrast') !== 'finale' });
  const today = has('today') && S.today({ ep, win: W.today, frag, cueIn: cueIn('today'), emphTimes: emphStarts('today') });
  const finShots = has('finale') ? S.finaleShots(FIN, W.finale, words) : null;
  const finale = finShots && S.finale({ win: W.finale, shots: finShots });
  const groups = captionGroups(words, { skipScenes: ['ident'], lightScenes: ['contrast'], maxChars: 30 });
  // the closing line reads as one caption when it fits (no orphaned last word)
  const [g1, g2] = groups.slice(-2);
  if (g1 && g2 && g1.scene === 'finale' && g2.scene === 'finale' && captionWidth([...g1.words, ...g2.words]) <= 1000) {
    g1.words.push(...g2.words); g1.close = g2.close; groups.pop(); }
  // as in ref1, the closing line stays on screen over the montage until the cut
  const lastG = groups[groups.length - 1];
  if (lastG && has('finale')) { lastG.close = total; lastG.toEnd = true; }
  groups.forEach(g => { const w = captionWidth(g.words); if (w > 1000) g.fontSize = +(57.306 * 1000 / w).toFixed(2); });
  const caps = S.captions({ groups, karaoke: ep.captions?.karaoke !== false });

  // ---- sound effects, placed so each hit lands one frame after its picture
  const sfx = [];
  const rot = {};
  const add = (kind, t, vol) => { const n = (rot[kind] = (rot[kind] || 0) + 1); const name = n % 2 || !SFX[`${kind}-2`] ? kind : `${kind}-2`; const s = SFX[name];
    sfx.push({ name: s.file || name, start: f(Math.max(0, t + 1 / 30 - s.hit)), dur: s.len, vol }); };
  // ratchet ticks while a year ruler travels: one per decade crossed, at least 90 ms apart, at most 4
  const decadeTicks = (start, dur, y0, y1) => { const out = []; let last = y0;
    for (let i = 0; i <= 90; i++) { const y = y0 + (y1 - y0) * S.spring(i / 90); const t = start + (i / 90) * dur;
      if (Math.floor(y / 10) !== Math.floor(last / 10) && (!out.length || t - out[out.length - 1] >= 0.09)) out.push(t); last = y; }
    return out.slice(0, 4); };
  const CUT = SITE_FMT ? 'pop' : 'click', CUTV = SITE_FMT ? 0.14 : 0.32;
  if (hookItems) hookItems.filter(it => !it.t0).forEach(it => add(CUT, it.t, CUTV));
  if (INTRO) add('click', W.intro.start + 0.72, 0.42);
  if (ident) {
    decadeTicks(ident.rulerStart, ident.rulerDur, ident.startYear, ident.center).forEach((t, k) => add('tick', t, f(Math.max(0.08, 0.22 - k * 0.025))));
    add('thump', identCues.title1, 0.5);
    ident.badgeTimes.forEach(t => add('pop', t, 0.14));
    origin.photoTimes.forEach(t => add('click', t, 0.32));   // every photo that appears = the site's click
    anatomy.ruleTimes.slice(1).forEach(t => add('pop', t, 0.12));
  }
  // sites: the quiet Design Archive kit (tick on a cursor press, pop on a cut, a light swish into each site)
  sites.forEach(s => { add('swish', W[s.id].start + 0.02, 0.14); s.pressTimes.forEach(t => add('tick', t, 0.3)); s.cutTimes.forEach(t => add('pop', t, 0.12)); });
  if (contrast) add('thump', W.contrast.start, 0.35);
  if (today) { add('pop', today.times.live, 0.16); add('swish', today.times.remake, 0.26); }
  // every picture switch in the finale gets the site's click (the last one is cut short by the end)
  if (finShots) finShots.forEach(s => add(CUT, s.t, CUTV));
  sfx.forEach(s => { s.dur = f(Math.min(s.dur, total - s.start)); });
  sfx.sort((a, b) => a.start - b.start);
  // effect lanes: the lowest lane the clip does not overlap
  const laneEnd = [];
  sfx.forEach(s => { let l = laneEnd.findIndex(e => s.start >= e); if (l < 0) { l = laneEnd.length; laneEnd.push(0); } s.lane = 12 + l; laneEnd[l] = s.start + s.dur; });

  // ---- write the HyperFrames project
  const out = path.join(ep.dir, 'build', voice + (overlay ? '-overlay' : ''));
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(path.join(out, 'compositions'), { recursive: true });
  fs.cpSync(path.join(TEMPLATE, 'assets'), path.join(out, 'assets'), { recursive: true });
  fs.copyFileSync(path.join(vdir, 'voice.mp3'), path.join(out, 'assets', 'vo.mp3'));
  const music = ep.music && path.join(ep.dir, 'audio', ep.music.file);
  const hasMusic = music && fs.existsSync(music);
  if (hasMusic) fs.copyFileSync(music, path.join(out, 'assets', 'music.mp3'));
  if (fs.existsSync(mediaDir)) fs.cpSync(mediaDir, path.join(out, 'assets', 'media'), { recursive: true });

  const comps = { hook, ...(INTRO ? { intro: introHtml } : {}), captions: caps };
  if (ident) Object.assign(comps, { ident: ident.html, origin: origin.html, anatomy: anatomy.html });
  sites.forEach(s => { comps[s.id] = s.html; });
  if (finale) comps.finale = finale.html;
  if (contrast) comps.contrast = contrast.html;
  if (today) comps.today = today.html;
  for (const [id, html] of Object.entries(comps)) fs.writeFileSync(path.join(out, 'compositions', `${id}.html`), typeof html === 'string' ? html : html.html);

  const Z = { hook: 10, intro: 11, ident: 12, origin: 13, anatomy: 14, today: 15, site1: 12, site2: 13, site3: 14, site4: 15, site5: 16, contrast: 40, finale: 41 };
  // a scene stays under the next one only while that one transitions in over it
  const OVERLAP = { contrast: 0.32 };
  const host = (id, start, dur, lane, z, kind = 'graphics') =>
    `      <div id="${id}" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="${f(start)}" data-duration="${f(dur)}" data-track-index="${lane}" data-track-kind="${kind}" data-width="1080" data-height="1920" style="z-index:${z}"></div>`;
  const hosts = wins.map((w, k) => host(w.id, w.start, w.end - w.start + (k < wins.length - 1 ? (OVERLAP[wins[k + 1].id] || 0) : 0), 1 + (k % 2), Z[w.id]));
  hosts.push(host('captions', 0, total, 4, 50, 'captions'));

  const musicLane = hasMusic ? (() => {
    const lane = { version: 1, lanes: [{ target: 'volume', points: [{ t: 0, v: ep.music.underVoice }, { t: f(voiceEnd), v: ep.music.underVoice }, { t: f(voiceEnd + 0.6), v: ep.music.tail }] }] };
    return `      <audio id="music" class="clip" src="assets/music.mp3" data-start="0" data-duration="${total}" data-volume="1" data-fade-in="0.3" data-fade-out="0.25" data-track-index="11" data-automation="${JSON.stringify(lane).replace(/"/g, '&quot;')}"></audio>`;
  })() : '';

  // voice clips: split around the intro so the gap is silent and nothing is re-recorded
  const voDur = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path.join(vdir, 'voice.mp3')], { encoding: 'utf8' }).trim();
  const voClips = !INTRO ? `      <audio id="vo" class="clip" src="assets/vo.mp3" data-start="0" data-volume="1" data-track-index="10"></audio>`
    : INTRO.position === 'start' ? `      <audio id="vo" class="clip" src="assets/vo.mp3" data-start="${INTRO.duration}" data-volume="1" data-track-index="10"></audio>`
    : `      <audio id="vo" class="clip" src="assets/vo.mp3" data-start="0" data-duration="${split}" data-volume="1" data-track-index="10"></audio>
      <audio id="vo2" class="clip" src="assets/vo.mp3" data-start="${f(split + INTRO.duration)}" data-media-start="${split}" data-volume="1" data-track-index="10"></audio>`;
  const overlayTag = overlay ? `      <img id="review-overlay" class="clip" src="assets/review/ig-safezones.png" alt="" data-layout-ignore data-start="0" data-duration="${total}" data-track-index="5" style="position:absolute;left:0;top:0;width:1080px;height:1920px;opacity:.22;z-index:99" />` : '';
  const index = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <title>${ep.series?.name || 'Design Archive'} Nº ${ep.no} — ${ep.style || ep.title} (voice ${voice})</title>
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { width: 1080px; height: 1920px; overflow: hidden; background: #000; }
      #frame-bg { position: absolute; inset: 0; background: #000; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${total}" data-width="1080" data-height="1920" data-fps="30">
      <div id="frame-bg"></div>
${hosts.join('\n')}
${overlayTag}
${voClips}
${musicLane}
${sfx.map((s, k) => `      <audio id="sfx${k}" class="clip" src="assets/sfx/${s.name}.mp3" data-start="${s.start}" data-duration="${s.dur}" data-volume="${s.vol}" data-track-index="${s.lane}"></audio>`).join('\n')}
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = gsap.timeline({ paused: true });
    </script>
  </body>
</html>
`;
  fs.writeFileSync(path.join(out, 'index.html'), index);
  fs.writeFileSync(path.join(out, 'meta.json'), JSON.stringify({ id: `${ep.id}-${voice}`, name: `${ep.series?.name || 'Design Archive'} Nº ${ep.no} ${ep.style || ep.title} (${voice})` }, null, 2));

  // timing report + subtitle sidecar (handy for checks; captions are burned in)
  const srt = groups.map((g, k) => { const ts = t => { const ms = Math.round(t * 1000); const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60; return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(ms % 1000).padStart(3, '0')}`; };
    return `${k + 1}\n${ts(g.open)} --> ${ts(g.close)}\n${g.words.map(w => w.text).join(' ')}\n`; }).join('\n');
  fs.writeFileSync(path.join(out, 'captions.srt'), srt);
  const report = { episode: ep.id, voice, total, voiceEnd: f(voiceEnd), wpm: Math.round(words.length / (voiceEnd - words[0].start) * 60), scenes: wins.map(w => ({ id: w.id, start: f(w.start), end: f(w.end) })), captionGroups: groups.length, sfx: sfx.length, music: !!hasMusic, warnings };
  fs.writeFileSync(path.join(out, 'build-report.json'), JSON.stringify(report, null, 2));
  return { out, report };
}

// Cover for the profile grid: a still HyperFrames composition, everything that matters inside the 3:4 crop (y 240–1680).
export function buildCover(epDir) {
  const ep = loadEpisode(epDir);
  if (ep.format === 'sites') return buildSitesCover(ep);
  const fragDir = path.resolve(ep.dir, ep.fragmentsDir || 'fragments');
  let spec = fs.readFileSync(path.join(fragDir, ep.cover?.specimen || 'specimen.html'), 'utf8');
  if (ep.cover?.align) spec = spec.replace(/preserveAspectRatio="[^"]*"/, `preserveAspectRatio="${ep.cover.align} slice"`);
  const out = path.join(ep.dir, 'build', 'cover');
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });
  fs.cpSync(path.join(TEMPLATE, 'assets', 'fonts'), path.join(out, 'assets', 'fonts'), { recursive: true });
  const fonts = fs.readFileSync(path.join(TEMPLATE, 'fonts.css'), 'utf8');
  const da = fs.readFileSync(path.join(TEMPLATE, 'design-archive.css'), 'utf8');
  const two = ep.style.length > 12;
  fs.writeFileSync(path.join(out, 'index.html'), `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <title>Design Archive Nº ${ep.no} — cover</title>
    <style>
${fonts}
${da}
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { width: 1080px; height: 1920px; overflow: hidden; background: #000; }
      #cover-spec [data-anno] { opacity: 0; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="cover" data-start="0" data-duration="1" data-width="1080" data-height="1920" data-no-timeline>
      <div id="cover-frame" class="da" style="position:absolute;inset:0;background:#000">
        <div style="position:absolute;left:72px;right:72px;top:262px;display:flex;justify-content:space-between;font:500 36px/1 var(--font-plex)"><span>Nº ${ep.no}</span><span style="color:var(--muted)">${S.mark(30)}&nbsp; Design Archive</span></div>
        <div class="da-card" style="left:72px;top:360px;width:936px;height:700px"><div id="cover-spec" data-layout-ignore style="position:absolute;inset:0">${spec}</div></div>
        <div class="da-black" style="position:absolute;left:72px;right:40px;top:1140px;font-size:${two ? 156 : 190}px;line-height:.84">${two ? ep.style.replace(' ', '<br>') : ep.style}</div>
        <div class="da-row" style="top:1440px"><span class="da-tag">${ep.spanLabel}</span></div>
      </div>
    </div>
  </body>
</html>
`);
  return out;
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const args = process.argv.slice(2);
  const dir = args.find(a => !a.startsWith('--'));
  const vi = args.indexOf('--voice');
  const voice = vi >= 0 ? args[vi + 1] : undefined;
  if (!dir) { console.error('usage: node tools/build.mjs <episodeDir> [--voice A|C] [--overlay]'); process.exit(1); }
  const { out, report } = build(dir, voice, { overlay: args.includes('--overlay') });
  console.log(`built ${out}`);
  console.log(JSON.stringify(report, null, 2));
}

// Cover for the sites format: the title and the three sites as cards, all inside the 3:4 grid crop (y 240–1680).
function buildSitesCover(ep) {
  const out = path.join(ep.dir, 'build', 'cover');
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(path.join(out, 'assets', 'media'), { recursive: true });
  fs.cpSync(path.join(TEMPLATE, 'assets', 'fonts'), path.join(out, 'assets', 'fonts'), { recursive: true });
  const cards = (ep.cover?.cards || ep.scenes.hook.gallery.map(g => g.src)).slice(0, 3);
  cards.forEach(c => fs.copyFileSync(path.join(ep.dir, ep.mediaDir || 'media', c), path.join(out, 'assets', 'media', c)));
  const fonts = fs.readFileSync(path.join(TEMPLATE, 'fonts.css'), 'utf8');
  const da = fs.readFileSync(path.join(TEMPLATE, 'design-archive.css'), 'utf8');
  const pos = [{ x: 72, y: 760, r: -4 }, { x: 560, y: 720, r: 4 }, { x: 300, y: 900, r: 0 }];
  fs.writeFileSync(path.join(out, 'index.html'), `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <title>${ep.series?.name || ''} Nº ${ep.no} — cover</title>
    <style>
${fonts}
${da}
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { width: 1080px; height: 1920px; overflow: hidden; background: #000; }
      .cv-card { position:absolute; width:460px; height:460px; border-radius:24px; overflow:hidden; box-shadow: 0 0 0 1.5px rgba(255,255,255,.14), 0 30px 60px rgba(0,0,0,.6); }
      .cv-card img { width:100%; height:100%; object-fit:cover; object-position: 0 0; display:block; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="cover" data-start="0" data-duration="1" data-width="1080" data-height="1920" data-no-timeline>
      <div class="da" style="position:absolute;inset:0;background:#000">
        ${ep.series?.title ? `<div style="position:absolute;left:72px;right:40px;top:290px"><div class="da-black" style="font-size:190px;line-height:.9">${ep.series.title[0]}</div><div style="margin-top:14px;font:600 128px/.95 var(--font-inter);letter-spacing:-.045em">${ep.series.title[1]}</div></div>`
          : `<div style="position:absolute;left:72px;right:72px;top:300px;font:600 150px/.95 var(--font-inter);letter-spacing:-.045em">${(ep.cover?.title || ep.title).replace(/\n/g, '<br>')}</div>`}
        ${cards.map((c, k) => `<div class="cv-card" data-layout-ignore style="left:${pos[k].x}px;top:${pos[k].y}px;transform:rotate(${pos[k].r}deg)"><img src="assets/media/${c}" alt=""></div>`).join('\n        ')}
      </div>
    </div>
  </body>
</html>
`);
  return out;
}
