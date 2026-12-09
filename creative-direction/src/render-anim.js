// Renders anim.html frame-by-frame (30 fps) and muxes VO + SFX into an MP4.
// Usage: node render-anim.js   (needs ffmpeg; voice + sfx files from the repo)
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs'), { execFileSync } = require('child_process');
process.on('unhandledRejection', e => { console.log('ERR', e.stderr ? e.stderr.toString().slice(-1500) : e); process.exit(1); });
(async () => {
  const root = path.resolve(__dirname, '..');
  const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'style-index-anim-'));
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  p.on('pageerror', e => console.log('pageerror:', e.message));
  await p.goto('file://' + path.join(__dirname, 'anim.html'), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(400);
  const { T } = await p.evaluate(() => window.TIMING);
  const ticks = await p.evaluate(() => window.tickTimes());
  const N = Math.round(T.end * 30);
  for (let i = 0; i < N; i++) {
    await p.evaluate(t => window.render(t), i / 30);
    await p.screenshot({ path: path.join(tmp, String(i).padStart(4, '0') + '.png'), clip: { x: 0, y: 0, width: 1080, height: 1920 } });
  }
  await b.close();
  console.log('frames', N, 'ticks', ticks.join(','));

  // ---- audio: VO + sfx placed on the timeline (onset-compensated) ----
  const vo = path.join(root, '../strategie/assets/voice-tests/C-nash-clements-horne.mp3');
  const S = f => path.join(root, 'sound', f);
  const ev = [ // [file, time s, gain dB, onset ms, trim s]
    ['swish-b.mp3', T.wipe, -14, 199, .7],
    ...ticks.map((t, i) => ['tick-b.mp3', t, -12 - i * 1.5, 23, .16]),
    ['thump-a.mp3', T.swiss, -2, 133, .6],
    ['pop-b.mp3', 6.30, -20, 111, .3], ['pop-b.mp3', 6.367, -22, 111, .3], ['pop-b.mp3', 6.433, -24, 111, .3],
  ];
  const args = ['-y', '-i', vo];
  ev.forEach(([f]) => args.push('-i', S(f)));
  let fc = `[0:a]aresample=48000,volume=0dB,apad=pad_dur=2[v];`;
  const labels = ['[v]'];
  ev.forEach(([, t, g, on, trim], i) => {
    const d = Math.max(0, Math.round(t * 1000 - on));
    fc += `[${i + 1}:a]aresample=48000,atrim=0:${trim},afade=t=out:st=${(trim - 0.05).toFixed(2)}:d=0.05,volume=${g}dB,adelay=${d}|${d}[e${i}];`;
    labels.push(`[e${i}]`);
  });
  fc += `${labels.join('')}amix=inputs=${labels.length}:normalize=0,atrim=0:${T.end},afade=t=out:st=${(T.end - 0.3).toFixed(2)}:d=0.3,loudnorm=I=-14:TP=-1:LRA=11[a]`;
  const outDir = path.join(root, 'motion'); fs.mkdirSync(outDir, { recursive: true });
  const wav = path.join(tmp, 'mix.wav');
  execFileSync('ffmpeg', [...args, '-filter_complex', fc, '-map', '[a]', '-ar', '48000', wav], { stdio: ['ignore','ignore','pipe'] });
  const mp4 = path.join(outDir, 'swiss-hook-ident-preview.mp4');
  execFileSync('ffmpeg', ['-y', '-framerate', '30', '-i', path.join(tmp, '%04d.png'), '-i', wav,
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '17', '-preset', 'slow', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', mp4], { stdio: ['ignore','ignore','pipe'] });
  console.log('wrote', mp4);
  // poster frames for the doc
  for (const [name, t] of [['hook', 1.5], ['wipe', 5.08], ['ruler-overshoot', 5.46], ['ident-land', 6.2], ['ident-final', 10.4]]) {
    const i = Math.round(t * 30);
    fs.copyFileSync(path.join(tmp, String(i).padStart(4, '0') + '.png'), path.join(outDir, `still-${name}.png`));
  }
})();
