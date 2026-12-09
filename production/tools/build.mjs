#!/usr/bin/env node
// Build a HyperFrames project for one episode and one voice.
//   node tools/build.mjs episodes/002-swiss-style --voice C
// Everything time-based (scenes, captions, sound effects, punch-ins) is derived from the
// chosen voice's word timings, so switching --voice A/C re-times the whole video.
import fs from 'node:fs';
import path from 'node:path';
import { loadEpisode, align, sceneWindows, cue, captionGroups } from './lib/script.mjs';
import * as S from './lib/scenes.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const TEMPLATE = path.join(ROOT, 'template');
const f = n => +(+n).toFixed(3);

// Where each sound effect's hit sits inside its file (s), measured once for the kit.
const SFX = {
  tick: { hit: 0.023, len: 0.12 }, 'tick-2': { hit: 0.058, len: 0.14 },
  pop: { hit: 0.111, len: 0.35 }, 'pop-2': { hit: 0.032, len: 0.3 },
  thump: { hit: 0.133, len: 0.6 }, 'thump-2': { hit: 0.0, len: 0.5 },
  swish: { hit: 0.199, len: 0.8 }, 'swish-2': { hit: 0.082, len: 0.7 },
};

export function build(epDir, voice) {
  const ep = loadEpisode(epDir);
  voice = voice || ep.voice.default;
  const vdir = path.join(ep.dir, 'vo', voice);
  const timing = JSON.parse(fs.readFileSync(path.join(vdir, 'timing.json'), 'utf8'));
  const { words, warnings } = align(ep, timing);
  if (warnings.length) console.warn('alignment warnings:\n  ' + warnings.join('\n  '));
  const { wins, total, voiceEnd } = sceneWindows(ep, words);
  const W = Object.fromEntries(wins.map(w => [w.id, w]));
  const cueIn = scene => phrase => cue(words, scene, phrase).t;
  const emphStarts = scene => words.filter((w, k) => w.scene === scene && w.emph && !(words[k - 1] && words[k - 1].emph)).map(w => w.start);
  const fragDir = path.resolve(ep.dir, ep.fragmentsDir || 'fragments');
  const frag = name => fs.readFileSync(path.join(fragDir, name), 'utf8');

  // ident cues are resolved in order (e.g. the 1st and 2nd "Style.")
  const identCues = {}; let from = 0;
  for (const [k, phrase] of Object.entries(ep.scenes.ident.cues)) { const r = cue(words, 'ident', phrase, from); identCues[k] = r.t; from = r.i + 1; }

  const has = id => !!W[id];
  const hook = S.hook({ ep, win: W.hook, frag, emphTimes: emphStarts('hook') });
  const ident = S.ident({ ep, win: W.ident, c: identCues });
  const origin = S.origin({ ep, win: W.origin, words, cueIn: cueIn('origin') });
  const anatomy = S.anatomy({ ep, win: W.anatomy, frag, cueIn: cueIn('anatomy') });
  const contrast = has('contrast') && S.contrast({ ep, win: W.contrast, frag, cueIn: cueIn('contrast') });
  const today = has('today') && S.today({ ep, win: W.today, frag, cueIn: cueIn('today'), emphTimes: emphStarts('today') });
  const outro = S.outro({ ep, win: W.outro, cueIn: cueIn('outro') });
  const chromeWin = { start: W.origin.start, end: W.outro.start };
  const chrome = S.chrome({ ep, win: chromeWin, steps: ['anatomy', 'today'].filter(has).map(id => W[id].start),
    hide: has('contrast') ? [[W.contrast.start, W.contrast.end]] : [] });
  const groups = captionGroups(words, { skipScenes: ['ident', 'outro'], bigScenes: ['hook'], lightScenes: ['contrast'] });
  const caps = S.captions({ groups });

  // ---- sound effects, placed so each hit lands one frame after its picture
  const sfx = [];
  const rot = {};
  const add = (kind, t, vol) => { const n = (rot[kind] = (rot[kind] || 0) + 1); const name = n % 2 ? kind : `${kind}-2`; const s = SFX[name];
    sfx.push({ name, start: f(Math.max(0, t + 1 / 30 - s.hit)), dur: s.len, vol }); };
  // ratchet ticks while a year ruler travels: one per decade crossed, at least 90 ms apart, at most 4
  const decadeTicks = (start, dur, y0, y1) => { const out = []; let last = y0;
    for (let i = 0; i <= 90; i++) { const y = y0 + (y1 - y0) * S.spring(i / 90); const t = start + (i / 90) * dur;
      if (Math.floor(y / 10) !== Math.floor(last / 10) && (!out.length || t - out[out.length - 1] >= 0.09)) out.push(t); last = y; }
    return out.slice(0, 4); };
  add('swish', W.ident.start, 0.22);
  decadeTicks(ident.rulerStart, ident.rulerDur, ident.startYear, ident.center).forEach((t, k) => add('tick', t, f(Math.max(0.08, 0.22 - k * 0.025))));
  add('thump', identCues.title1, 0.5);
  ident.badgeTimes.forEach(t => add('pop', t, 0.14));
  ['origin', 'anatomy', 'today'].filter(has).forEach(id => add('tick', W[id].start + 0.02, 0.18));
  origin.pinTimes.forEach(t => add('pop', t, 0.16));
  anatomy.ruleTimes.slice(1).forEach(t => add('pop', t, 0.12));
  if (contrast) add('thump', W.contrast.start, 0.35);
  if (today) { add('pop', today.times.live, 0.16); add('swish', today.times.remake, 0.26); }
  decadeTicks(outro.ruler.start, outro.ruler.dur, outro.ruler.from, outro.ruler.to).forEach((t, k) => add('tick', t, f(Math.max(0.08, 0.2 - k * 0.03))));
  add('thump', outro.times.style, 0.45);
  sfx.sort((a, b) => a.start - b.start);
  // effect lanes: the lowest lane the clip does not overlap
  const laneEnd = [];
  sfx.forEach(s => { let l = laneEnd.findIndex(e => s.start >= e); if (l < 0) { l = laneEnd.length; laneEnd.push(0); } s.lane = 12 + l; laneEnd[l] = s.start + s.dur; });

  // ---- write the HyperFrames project
  const out = path.join(ep.dir, 'build', voice);
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(path.join(out, 'compositions'), { recursive: true });
  fs.cpSync(path.join(TEMPLATE, 'assets'), path.join(out, 'assets'), { recursive: true });
  fs.copyFileSync(path.join(vdir, 'voice.mp3'), path.join(out, 'assets', 'vo.mp3'));
  const music = ep.music && path.join(ep.dir, 'audio', ep.music.file);
  const hasMusic = music && fs.existsSync(music);
  if (hasMusic) fs.copyFileSync(music, path.join(out, 'assets', 'music.mp3'));

  const comps = { hook, ident: ident.html, origin: origin.html, anatomy: anatomy.html, outro: outro.html, chrome, captions: caps };
  if (contrast) comps.contrast = contrast.html;
  if (today) comps.today = today.html;
  for (const [id, html] of Object.entries(comps)) fs.writeFileSync(path.join(out, 'compositions', `${id}.html`), typeof html === 'string' ? html : html.html);

  const Z = { hook: 10, ident: 11, origin: 12, anatomy: 13, today: 14, contrast: 40, outro: 41 };
  // a scene stays under the next one only while that one transitions in over it
  const OVERLAP = { ident: 0.45, contrast: 0.32 };
  const host = (id, start, dur, lane, z, kind = 'graphics') =>
    `      <div id="${id}" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="${f(start)}" data-duration="${f(dur)}" data-track-index="${lane}" data-track-kind="${kind}" data-width="1080" data-height="1920" style="z-index:${z}"></div>`;
  const hosts = wins.map((w, k) => host(w.id, w.start, w.end - w.start + (k < wins.length - 1 ? (OVERLAP[wins[k + 1].id] || 0) : 0), 1 + (k % 2), Z[w.id]));
  hosts.push(host('chrome', chromeWin.start, chromeWin.end - chromeWin.start, 3, 30));
  hosts.push(host('captions', 0, total, 4, 50, 'captions'));

  const musicLane = hasMusic ? (() => {
    const lane = { version: 1, lanes: [{ target: 'volume', points: [{ t: 0, v: ep.music.underVoice }, { t: f(voiceEnd), v: ep.music.underVoice }, { t: f(voiceEnd + 0.6), v: ep.music.tail }] }] };
    return `      <audio id="music" class="clip" src="assets/music.mp3" data-start="0" data-duration="${total}" data-volume="1" data-fade-in="0.3" data-fade-out="1.4" data-track-index="11" data-automation="${JSON.stringify(lane).replace(/"/g, '&quot;')}"></audio>`;
  })() : '';

  const index = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <title>Design Archive Nº ${ep.no} — ${ep.style} (voice ${voice})</title>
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
      <audio id="vo" class="clip" src="assets/vo.mp3" data-start="0" data-volume="1" data-track-index="10"></audio>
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
  fs.writeFileSync(path.join(out, 'meta.json'), JSON.stringify({ id: `${ep.id}-${voice}`, name: `Design Archive Nº ${ep.no} ${ep.style} (${voice})` }, null, 2));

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
        <div class="da-card" style="left:72px;top:360px;width:936px;height:700px"><div id="cover-spec" data-layout-ignore style="position:absolute;inset:0">${spec}</div><div class="corner">${ep.class}</div></div>
        <div class="da-black" style="position:absolute;left:72px;right:40px;top:1140px;font-size:${two ? 156 : 190}px;line-height:.84">${two ? ep.style.replace(' ', '<br>') : ep.style}</div>
        <div class="da-row" style="top:1440px"><span class="da-badge"><i>${ep.class}</i>${S.CLASS_NAMES[ep.class]}</span><span class="da-tag">${ep.spanLabel}</span></div>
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
  if (!dir) { console.error('usage: node tools/build.mjs <episodeDir> [--voice A|C]'); process.exit(1); }
  const { out, report } = build(dir, voice);
  console.log(`built ${out}`);
  console.log(JSON.stringify(report, null, 2));
}
