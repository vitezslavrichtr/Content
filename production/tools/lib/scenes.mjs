// Scene generators: each returns a HyperFrames sub-composition (static HTML) for one beat.
// Times passed in are ABSOLUTE (voice clock); helpers convert to scene-local seconds.
import fs from 'node:fs';
import path from 'node:path';

const TEMPLATE = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../template');
const FONTS = fs.readFileSync(path.join(TEMPLATE, 'fonts.css'), 'utf8');
const DA = fs.readFileSync(path.join(TEMPLATE, 'design-archive.css'), 'utf8');
export const MARK = fs.readFileSync(path.join(TEMPLATE, 'assets/brand/mark.svg'), 'utf8').match(/\sd="(M[^"]+)"/)[1];
export const mark = (size, color = 'currentColor') =>
  `<svg viewBox="0 0 68.03 68.02" width="${size}" height="${size}" style="display:inline-block;vertical-align:-0.12em"><path fill="${color}" d="${MARK}"/></svg>`;

// The site's --ease-spring linear() stops, as a function GSAP accepts as an ease.
export const SPRING_STOPS = [[0,0],[.01,.008],[.02,.032],[.044,.13],[.066,.26],[.13,.681],[.171,.891],[.19125,.968],[.2115,1.028],[.23175,1.073],[.252,1.103],[.2675,1.114],[.283,1.119],[.2985,1.12],[.314,1.115],[.344,1.098],[.416,1.042],[.454,1.017],[.495,.998],[.539,.988],[.604,.986],[.809,1.001],[1,1]];
export function spring(x) { if (x <= 0) return 0; if (x >= 1) return 1;
  for (let i = 1; i < SPRING_STOPS.length; i++) if (x <= SPRING_STOPS[i][0]) { const [x0, y0] = SPRING_STOPS[i - 1], [x1, y1] = SPRING_STOPS[i]; return y0 + (y1 - y0) * (x - x0) / (x1 - x0); } return 1; }
const EASE_JS = `const SP=${JSON.stringify(SPRING_STOPS)};const spring=x=>{if(x<=0)return 0;if(x>=1)return 1;for(let i=1;i<SP.length;i++)if(x<=SP[i][0]){const a=SP[i-1],b=SP[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);}return 1;};`;

const f = n => +(+n).toFixed(3);

export function composition({ id, css = '', body, script, light = false }) {
  return `<template>
  <style>
${FONTS}
${DA}
#root { position: absolute; inset: 0; }
#${id}-frame { position: absolute; inset: 0; }
${css}
  </style>
  <div id="root" data-composition-id="${id}" data-width="1080" data-height="1920">
    <div id="${id}-frame" class="da${light ? ' da-light' : ''}">
${body}
    </div>
  </div>
  <script>
    (function () {
      ${EASE_JS}
      const tl = gsap.timeline({ paused: true });
${script}
      window.__timelines["${id}"] = tl;
    })();
  </script>
</template>
`;
}

// Series label row ("Nº 002 … ✦ Design Archive")
const seriesRow = (id, no, top = 300) =>
  `<div id="${id}-series" style="position:absolute;left:96px;right:96px;top:${top}px;display:flex;justify-content:space-between;font:500 36px/1 var(--font-plex)"><span>Nº ${no}</span><span style="color:var(--muted)">${mark(30)}&nbsp; Design Archive</span></div>`;

// Year ruler: one tick per year, decades labelled; returns markup + the track id.
function yearRuler(id, { top, from, to, center, span }) {
  const px = 24, x = y => (y - from) * px;
  let t = '';
  if (span) t += `<div id="${id}-span" style="position:absolute;top:0;left:${x(span[0]) - 14}px;width:${(span[1] - span[0]) * px + 31}px;height:30px;border-radius:15px;background:var(--pill);transform-origin:left center"></div>`;
  for (let y = from; y <= to; y++) {
    const h = y % 10 === 0 ? 48 : y % 5 === 0 ? 34 : 22, c = y % 10 === 0 ? 'var(--muted)' : 'var(--tick)';
    t += `<div style="position:absolute;top:4px;left:${x(y) - 1.5}px;width:3px;height:${h}px;background:${c}"></div>`;
    if (y % 10 === 0) t += `<div style="position:absolute;top:66px;left:${x(y) - 60}px;width:120px;text-align:center;font:400 29px/1 var(--font-plex);color:var(--muted)">${y}</div>`;
  }
  const html = `<div data-layout-ignore style="position:absolute;left:0;width:1080px;top:${top}px;height:150px;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 16%,#000 84%,transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 16%,#000 84%,transparent 100%)">
        <div id="${id}-track" style="position:absolute;left:0;top:0;width:${x(to) + 40}px;height:150px">${t}</div>
      </div>
      <div style="position:absolute;top:${top - 18}px;left:538.5px;width:3px;height:84px;background:var(--ink)"></div>`;
  const offset = year => 540 - x(year);
  return { html, offset };
}

// Intro curve exported from the Figma file (Workplace, node 1226:13 "Test"): the logo travels 924 px → 0
// in 72.381 % of 2 s with this linear() timing function, then holds.
export const FIGMA_INTRO_EASE = [0, 0.0216, 0.0747, 0.1458, 0.2255, 0.3076, 0.3879, 0.4638, 0.5339, 0.5974, 0.6542, 0.7044, 0.7484, 0.7866, 0.8196, 0.8479, 0.8722, 0.8928, 0.9103, 0.9251, 0.9375, 0.948, 0.9568, 0.9642, 0.9703, 0.9754, 0.9797, 0.9832, 0.9862, 0.9886, 0.9906, 0.9923, 0.9936, 0.9948, 0.9957, 0.9965, 0.9971, 0.9976, 0.9981, 0.9984, 0.9987, 0.9989, 0.9991, 0.9993, 0.9994, 0.9995, 0.9996, 0.9997, 0.9997, 0.9998, 0.9998, 1];
export const introEase = x => { if (x <= 0) return 0; if (x >= 1) return 1; const n = FIGMA_INTRO_EASE.length - 1, i = Math.floor(x * n), r = x * n - i; return FIGMA_INTRO_EASE[i] + (FIGMA_INTRO_EASE[i + 1] - FIGMA_INTRO_EASE[i]) * r; };
const INTRO_EASE_JS = `const FE=${JSON.stringify(FIGMA_INTRO_EASE)};const figmaEase=x=>{if(x<=0)return 0;if(x>=1)return 1;const n=FE.length-1,i=Math.floor(x*n),r=x*n-i;return FE[i]+(FE[i+1]-FE[i])*r;};`;
export const INTRO_TRAVEL = 1.4476;   // 0.72381 × 2 s

// Image slots from the Figma frame "Safe zones" (node 1229:65), 1080 × 1920, in paint order (last on top).
export const FIGMA_SLOTS = [
  { x: 389, y: 706, w: 209.455, h: 117.818 },
  { x: 482, y: 1011, w: 418.909, h: 235.636 },
  { x: 179, y: 1037, w: 418.909, h: 235.636 },
  { x: 549, y: 648, w: 352.036, h: 446.836 },
  { x: 206, y: 882, w: 392.727, h: 172.582 },
  { x: 343, y: 789, w: 117.818, h: 209.455 },
];

// A run of images that "click" in one by one (site click sound), stacked in the Figma slots or custom boxes.
export function gallery(id, items, L) {
  const html = items.map((it, k) => { const s = it.box || FIGMA_SLOTS[(it.slot ?? k) % FIGMA_SLOTS.length];
    return `<div id="${id}-g${k}" class="da-gal" data-layout-ignore style="left:${s.x}px;top:${s.y}px;width:${s.w}px;height:${s.h}px;z-index:${(it.slot ?? k) + 1};${it.t0 ? '' : 'opacity:0'}"><img src="assets/${it.src}" alt=""></div>`; }).join('\n        ');
  const script = items.map((it, k) => it.t0 ? '' : `tl.fromTo("#${id}-g${k}", { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 0.14, ease: "power3.out" }, ${L(it.t)});`).join('\n      ');
  return { html, script };
}

// ---------------------------------------------------------------- INTRO (Design Archive logo)
export function intro({ win }) {
  let svg = fs.readFileSync(path.join(TEMPLATE, 'assets/brand/design-archive-logo.svg'), 'utf8');
  let n = 0;
  svg = svg.replace(/<path /g, () => `<path class="intro-p${n < 7 ? ' intro-d' : ' intro-a'}" data-i="${n++}" `).replace(/style="display: block;"/, 'style="display:block;overflow:visible"');
  return composition({
    id: 'intro',
    body: `
      <div id="intro-bg" style="position:absolute;inset:0;background:#000"></div>
      <div id="intro-logo" style="position:absolute;left:192px;top:831px;width:697px;height:257px">${svg}</div>`,
    script: `
      ${INTRO_EASE_JS}
      // the Figma move: the whole lockup arrives from +924 px with the exported curve
      tl.fromTo("#intro-logo", { x: 924 }, { x: 0, duration: ${INTRO_TRAVEL}, ease: figmaEase }, 0);
      // inside it, "Design" letters close up one after another and "Archive" rises in, letter by letter
      tl.fromTo("#intro-logo .intro-d", { x: i => (i + 1) * 26, opacity: 0 }, { x: 0, opacity: 1, duration: 1.1, stagger: 0.035, ease: figmaEase }, 0.02);
      tl.fromTo("#intro-logo .intro-a", { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.05, ease: "expo.out" }, 0.22);
    `,
  });
}

// Safe area measured from the Figma overlay (Workplace 1229:52): x 92–988 for y 290–920, x 92–898 for y 920–1440.
export const SAFE = { left: 96, rightTop: 984, right: 898, top: 290, splitY: 920, bottom: 1440 };

// ---------------------------------------------------------------- HOOK
export function hook({ ep, win, frag, emphTimes, items = null }) {
  const L = t => f(t - win.start);
  const punches = emphTimes.map(t => `tl.set("#hook-punch", { scale: 1.05 }, ${L(t)});`).join('\n');
  const gal = items && gallery('hook', items, L);
  return composition({
    id: 'hook',
    css: `#hook-cam, #hook-punch { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; transform-origin: 540px 960px; }
          #hook-spec [data-anno] { opacity: 0; }`,
    body: `
      <div id="hook-cam"><div id="hook-punch">
        ${gal ? gal.html : `<div id="hook-card" class="da-card" style="left:48px;top:350px;width:984px;height:700px"><div id="hook-spec" data-layout-ignore style="position:absolute;inset:0">${frag('specimen.html')}</div></div>`}
      </div></div>
      <div id="hook-label" style="position:absolute;left:96px;top:296px;font:500 34px/1 var(--font-plex)">${mark(28)}&nbsp; Design Archive&nbsp;&nbsp;<span style="color:var(--muted)">Nº ${ep.no}</span></div>`,
    script: `
      tl.fromTo("#hook-cam", { scale: 1 }, { scale: 1.035, duration: ${f(win.end - win.start + 0.5)}, ease: "none" }, 0);
      ${gal ? gal.script : `// frame 0 is the thumbnail: the composition is complete from the first frame, only motion follows
      tl.fromTo("#hook-card", { scale: 1.03 }, { scale: 1, duration: 0.9, ease: "expo.out" }, 0);
      tl.fromTo("#hook-spec [data-reveal='rule3']", { scale: 0.9, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.65, ease: spring }, 0);
      tl.fromTo("#hook-spec [data-reveal='rule2']", { y: 24 }, { y: 0, duration: 0.7, stagger: 0.04, ease: "expo.out" }, 0);
      tl.fromTo("#hook-spec [data-reveal='grid']", { opacity: 0.35 }, { opacity: 1, duration: 0.6, stagger: 0.04, ease: "expo.out" }, 0);`}
      tl.set("#hook-punch", { scale: 1 }, 0);
${punches}
    `,
  });
}

// ---------------------------------------------------------------- IDENT
export function ident({ ep, win, c }) {
  const L = t => f(t - win.start);
  const center = Math.round((ep.span[0] + ep.span[1]) / 2 - 0.5);
  const yr = yearRuler('ident-yr', { top: 1038, from: ep.span[0] - 80, to: ep.span[1] + 40, center, span: ep.span });
  const startYear = ep.span[0] - 57;
  const rulerStart = Math.max(0.42, L(c.title1) - 0.55), rulerDur = 0.75;
  const titleWords = ep.style.split(' ');
  const t = [L(c.title1), L(c.title2 ?? c.title1)];
  const akaWords = ep.aka.split(' ');
  const akaT = [L(c.aka), L(c.aka1 ?? c.aka), L(c.aka2 ?? c.aka1 ?? c.aka), L(c.aka3 ?? c.aka2 ?? c.aka)];
  return {
    rulerStart: win.start + rulerStart, rulerDur, startYear, center,
    html: composition({
      id: 'ident',
      css: `#ident-wipe { position:absolute; top:0; left:0; width:1240px; height:1920px; background:#000; }
            #ident-wipe::before { content:""; position:absolute; left:0; top:0; bottom:0; width:40px;
              background-image: linear-gradient(180deg, transparent 0 16.5px, #656565 16.5px 19.5px, transparent 19.5px 36px); background-size: 22px 36px; }
            #ident-wipe::after { content:""; position:absolute; left:0; top:952px; width:66px; height:3px; background:#fff; }`,
      body: `
      <div id="ident-wipe"></div>
      ${seriesRow('ident', ep.no)}
      <div style="position:absolute;left:0;right:0;top:540px;height:170px;text-align:center;font-size:190px;white-space:nowrap" class="da-black">
        ${titleWords.map((w, k) => `<span id="ident-t${k}" style="display:inline-block">${w}</span>`).join(' ')}
      </div>
      <div style="position:absolute;left:0;right:0;top:748px;text-align:center;font:400 40px/1 var(--font-plex);color:var(--muted)">
        <span id="ident-a0" style="display:inline-block">aka</span> ${akaWords.map((w, k) => `<span id="ident-a${k + 1}" style="display:inline-block">${w}</span>`).join(' ')}
      </div>
      <div id="ident-spanlabel" style="position:absolute;left:0;right:0;top:960px;text-align:center;font:500 34px/1 var(--font-plex)">${ep.spanLabel}</div>
      ${yr.html}
      <div class="da-row center" style="top:828px">
        <span id="ident-b0" class="da-badge"><i>${ep.class}</i>${CLASS_NAMES[ep.class]}</span>${ep.tags.map((g, k) => `<span id="ident-b${k + 1}" class="da-tag">${g}</span>`).join('')}
      </div>`,
      script: `
      tl.fromTo("#ident-wipe", { x: 1080 }, { x: -100, duration: 0.42, ease: "expo.out" }, 0);
      tl.fromTo("#ident-series", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" }, 0.38);
      tl.fromTo("#ident-yr-track", { x: ${yr.offset(startYear)} }, { x: ${yr.offset(center)}, duration: ${rulerDur}, ease: spring }, ${f(rulerStart)});
      tl.fromTo("#ident-yr-span", { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "expo.out" }, ${f(t[0] + 0.05)});
      tl.fromTo("#ident-spanlabel", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" }, ${f(t[0] + 0.1)});
      ${titleWords.map((w, k) => `tl.fromTo("#ident-t${k}", { opacity: 0, y: 150 }, { opacity: 1, y: 0, duration: 0.65, ease: spring }, ${f(t[Math.min(k, 1)])});`).join('\n      ')}
      ${['a0', ...akaWords.map((_, k) => 'a' + (k + 1))].map((a, k) => `tl.fromTo("#ident-${a}", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, ease: "expo.out" }, ${f(akaT[Math.min(k, akaT.length - 1)])});`).join('\n      ')}
      ${[0, ...ep.tags.map((_, k) => k + 1)].map(k => `tl.fromTo("#ident-b${k}", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.65, ease: spring }, ${f(t[1] + 0.25 + k * 0.067)});`).join('\n      ')}
      `,
    }),
    badgeTimes: [0, ...ep.tags.map((_, k) => k + 1)].map(k => win.start + t[1] + 0.25 + k * 0.067),
  };
}

export const CLASS_NAMES = { M: 'Movement', S: 'Style', A: 'Aesthetic', T: 'Trend', C: 'Craft' };

// ---------------------------------------------------------------- CHROME (ruler + episode nav, over origin → today)
export function chrome({ ep, win, steps, hide = [] }) {
  const L = t => f(t - win.start);
  return composition({
    id: 'chrome',
    body: `
      <div id="chrome-all" style="position:absolute;inset:0"><div id="chrome-ruler" class="da-ruler" data-layout-ignore style="top:300px"><div class="mask" data-layout-allow-overflow><div id="chrome-ticks" class="ticks"></div></div><div class="marker"></div></div>
      <div id="chrome-nav" class="da-nav" style="top:356px"><span class="dim">${ep.nav.prev}</span><span class="on">${ep.style}</span><span class="dim">${ep.nav.next}</span></div></div>`,
    script: `
      ${hide.map(([a, b]) => `tl.fromTo("#chrome-all", { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "power2.in", immediateRender: false }, ${L(a)});
      tl.fromTo("#chrome-all", { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power2.out", immediateRender: false }, ${f(L(b) - 0.05)});`).join('\n      ')}
      tl.fromTo("#chrome-ruler", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" }, 0);
      tl.fromTo("#chrome-nav", { opacity: 0, filter: "blur(6px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.3, ease: "power2.out" }, 0.05);
      tl.set("#chrome-ticks", { x: 0 }, 0);
      ${steps.map((s, k) => `tl.fromTo("#chrome-ticks", { x: ${-36 * k} }, { x: ${-36 * (k + 1)}, duration: 0.45, ease: "power2.out", immediateRender: false }, ${L(s)});`).join('\n      ')}
    `,
  });
}

// ---------------------------------------------------------------- ORIGIN
export function origin({ ep, win, words, cueIn }) {
  const S = ep.scenes.origin, L = t => f(t - win.start);
  const pins = S.pins.map((p, k) => ({ ...p, t: cueIn(p.cue) }));
  const meta = S.meta.map(m => ({ ...m, t: cueIn(m.cue) }));
  const W = 888, H = 380;
  return {
    pinTimes: pins.map(p => p.t),
    html: composition({
      id: 'origin',
      css: `#origin-map { background: var(--raised); color: var(--raised-ink); border: 0; border-radius: 44px; }
            #origin-dots { position:absolute; inset:0; background-image: radial-gradient(rgba(0,0,0,.22) 2.4px, transparent 2.6px); background-size: 30px 30px; }
            .origin-pin { position:absolute; width:34px; height:34px; margin:-17px 0 0 -17px; border-radius:50%; background: var(--pin); border:4px solid var(--raised); box-shadow: 0 0 0 14px rgba(229,54,45,.22); }
            .origin-pl { position:absolute; font: 500 38px/1.1 var(--font-inter); color: #000; white-space:nowrap; }
            .origin-wide .da-meta-v { white-space: nowrap; }
            .origin-pl small { display:block; font: 400 28px/1.3 var(--font-plex); color: #444; }`,
      body: `
      <div id="origin-bg" style="position:absolute;inset:0;background:#000"></div>
      <div id="origin-map" class="da-card" style="left:96px;top:466px;width:${W}px;height:${H}px">
        <div id="origin-dots"></div>
        ${pins.map((p, k) => `<div id="origin-pin${k}" class="origin-pin" style="left:${Math.round(p.x * W)}px;top:${Math.round(p.y * H)}px"></div>
        <div id="origin-pl${k}" class="origin-pl" style="left:${Math.round(p.x * W) + 40}px;top:${Math.round(p.y * H) - 26}px">${p.name}<small>${p.coords}</small></div>`).join('\n        ')}
        <div style="position:absolute;left:36px;bottom:30px;font:500 40px/1 var(--font-inter);color:#000">${S.region}</div>
      </div>
      <div style="position:absolute;left:96px;width:802px;top:880px;display:grid;grid-template-columns:1fr 1fr;column-gap:40px;row-gap:26px">
        ${meta.map((m, k) => `<div id="origin-m${k}" class="${m.wide ? 'origin-wide' : ''}" style="${m.wide ? 'grid-column:1/3' : ''}"><div class="da-meta-l">${m.label}</div><div class="da-meta-v">${m.value}</div></div>`).join('\n        ')}
      </div>
      <div id="origin-src" class="da-micro" style="position:absolute;left:96px;width:802px;top:1176px">${S.source}</div>`,
      script: `
      tl.fromTo("#origin-map", { opacity: 0, y: 160, scale: 1.12 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "expo.out" }, 0.05);
      ${pins.map((p, k) => `tl.fromTo("#origin-pin${k}", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.65, ease: spring }, ${L(p.t)});
      tl.fromTo("#origin-pl${k}", { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: 0.45, ease: "expo.out" }, ${L(p.t + 0.06)});`).join('\n      ')}
      ${meta.map((m, k) => `tl.fromTo("#origin-m${k}", { opacity: 0, filter: "blur(6px)", y: 14 }, { opacity: 1, filter: "blur(0px)", y: 0, duration: 0.45, ease: "expo.out" }, ${L(m.t)});`).join('\n      ')}
      tl.fromTo("#origin-src", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" }, 0.7);
      `,
    }),
  };
}

// ---------------------------------------------------------------- ANATOMY
export function anatomy({ ep, win, frag, cueIn }) {
  const S = ep.scenes.anatomy, L = t => f(t - win.start);
  const rules = S.rules.map(r => ({ ...r, t: cueIn(r.cue), at: r.annoCue ? cueIn(r.annoCue) : null }));
  return {
    ruleTimes: rules.map(r => r.t),
    html: composition({
      id: 'anatomy',
      css: `#anatomy-spec [data-reveal], #anatomy-spec [data-anno], .anatomy-row { opacity: 0; }`,
      body: `
      <div id="anatomy-bg" style="position:absolute;inset:0;background:#000"></div>
      ${rules.map((r, k) => `<div id="anatomy-row${k}" class="da-row anatomy-row" style="top:466px;left:96px"><span class="da-counter">${k + 1} / ${rules.length}</span><span class="da-label">${r.label}</span></div>`).join('\n      ')}
      <div id="anatomy-card" class="da-card" style="left:96px;top:556px;width:802px;height:520px">
        <div id="anatomy-spec" data-layout-ignore style="position:absolute;inset:0">${frag(S.specimen)}</div>
        <div class="corner" data-layout-ignore>${ep.class}</div>
      </div>
      <div id="anatomy-src" class="da-micro" style="position:absolute;left:96px;width:802px;top:1092px">${S.source}</div>`,
      script: `
      tl.fromTo("#anatomy-card", { opacity: 0, y: 160, scale: 1.12 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "expo.out" }, 0.05);
      ${rules.map((r, k) => `
      tl.fromTo("#anatomy-row${k}", { opacity: 0, filter: "blur(6px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.25, ease: "power2.out" }, ${L(r.t)});
      ${k < rules.length - 1 ? `tl.fromTo("#anatomy-row${k}", { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "power2.in", immediateRender: false }, ${f(L(rules[k + 1].t) - 0.12)});` : ''}
      tl.fromTo("#anatomy-spec [data-reveal='${r.reveal}']", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: "expo.out" }, ${f(L(r.t) + 0.1)});
      ${k === 0 ? `tl.fromTo("#anatomy-spec [data-reveal='grid']", { opacity: 0, scaleY: 0, transformOrigin: "50% 0%" }, { opacity: 1, scaleY: 1, duration: 0.6, stagger: 0.05, ease: "expo.out" }, ${f(L(r.t) + 0.05)});` : ''}
      ${r.at != null ? `tl.fromTo("#anatomy-spec [data-anno='${r.reveal}']", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5, ease: spring }, ${L(r.at)});` : ''}`).join('')}
      tl.fromTo("#anatomy-src", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" }, 0.7);
      `,
    }),
  };
}

// ---------------------------------------------------------------- CONTRAST (the invert flip: the site's light theme)
export function contrast({ ep, win, frag, cueIn, fadeOut = true }) {
  const S = ep.scenes.contrast, L = t => f(t - win.start);
  const dur = win.end - win.start;
  const l = { card: cueIn(S.left.cue) - 0.9, label: cueIn(S.left.labelCue) };
  const r = { card: cueIn(S.left.labelCue) + 0.35, label: cueIn(S.right.labelCue) };
  return {
    times: { flip: win.start, outFade: win.end - 0.3, l, r },
    html: composition({
      id: 'contrast',
      light: true,
      body: `
      <div id="contrast-all" data-layout-allow-overlap style="position:absolute;inset:0">
        <div style="position:absolute;inset:0;background:#fff"></div>
        <div class="da-ruler" data-layout-ignore style="top:300px"><div class="mask" data-layout-allow-overflow><div class="ticks" style="left:-180px"></div></div><div class="marker"></div></div>
        <div class="da-nav" style="top:356px"><span class="dim">${ep.nav.prev}</span><span class="on">${ep.style}</span><span class="dim">${ep.nav.next}</span></div>
        <div id="contrast-L" class="da-card" style="left:96px;top:480px;width:392px;height:520px;background:#f1efe9"><div data-layout-ignore style="position:absolute;inset:0">${frag(S.left.fragment)}</div>
          <div class="label"><span id="contrast-Ll" class="da-tag" style="background:#000;color:#fff">${S.left.label}</span></div></div>
        <div id="contrast-R" class="da-card" style="left:506px;top:480px;width:392px;height:520px;background:#f1efe9"><div data-layout-ignore style="position:absolute;inset:0">${frag(S.right.fragment)}</div>
          <div class="label"><span id="contrast-Rl" class="da-tag" style="background:#000;color:#fff">${S.right.label}</span></div></div>
      </div>`,
      script: `
      tl.fromTo("#contrast-all", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" }, 0);
      tl.fromTo("#contrast-L", { opacity: 0, y: 120, scale: 1.1 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "expo.out" }, ${f(Math.max(0.15, L(l.card)))});
      tl.fromTo("#contrast-Ll", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.65, ease: spring }, ${L(l.label)});
      tl.fromTo("#contrast-R", { opacity: 0, y: 120, scale: 1.1 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "expo.out" }, ${L(r.card)});
      tl.fromTo("#contrast-Rl", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.65, ease: spring }, ${L(r.label)});
      ${fadeOut ? `tl.fromTo("#contrast-all", { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "power2.inOut", immediateRender: false }, ${f(dur - 0.3)});` : ''}
      `,
    }),
  };
}

// ---------------------------------------------------------------- TODAY (+ remake payoff)
export function today({ ep, win, frag, cueIn, emphTimes }) {
  const S = ep.scenes.today, L = t => f(t - win.start);
  const tLive = cueIn(S.live.cue), tEx = cueIn(S.examples.cue), tRem = cueIn(S.remake.cue);
  return {
    times: { live: tLive, examples: tEx, remake: tRem },
    html: composition({
      id: 'today',
      css: `#today-cam { position:absolute; left:0; top:0; width:1080px; height:1920px; transform-origin: 540px 760px; }
            #today-row2, #today-note { opacity: 0; }`,
      body: `
      <div id="today-bg" style="position:absolute;inset:0;background:#000"></div>
      <div id="today-row" class="da-row" style="top:466px;left:96px"><span class="da-live"><b></b>${S.live.label}</span></div>
      <div id="today-row2" class="da-row" style="top:466px;left:96px"><span class="da-tag">${S.remake.tag}</span></div>
      <div id="today-ex" class="da-card" style="left:96px;top:556px;width:802px;height:520px;background:#111"><div data-layout-ignore style="position:absolute;inset:0">${frag(S.examples.fragment)}</div></div>
      <div id="today-cam">
        <div id="today-rem" class="da-card" style="left:96px;top:572px;width:802px;height:460px"><div data-layout-ignore style="position:absolute;inset:0">${frag(S.remake.fragment)}</div></div>
      </div>
      <div id="today-note" class="da-micro" style="position:absolute;left:96px;width:802px;top:1092px">${S.remake.note}</div>`,
      script: `
      tl.fromTo("#today-row", { opacity: 0, scale: 0.7, transformOrigin: "0% 50%" }, { opacity: 1, scale: 1, duration: 0.65, ease: spring }, ${L(tLive)});
      tl.fromTo("#today-ex", { opacity: 0, y: 160, scale: 1.12 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "expo.out" }, ${f(Math.max(0.1, L(tEx) - 0.15))});
      tl.fromTo("#today-ex [data-draw]", { opacity: 0, scaleY: 0, transformOrigin: "50% 0%" }, { opacity: 1, scaleY: 1, duration: 0.6, stagger: 0.05, ease: "expo.out" }, ${f(L(tEx) + 0.3)});
      tl.fromTo("#today-ex", { opacity: 1, scale: 1, filter: "blur(0px)" }, { opacity: 0, scale: 0.94, filter: "blur(8px)", duration: 0.25, ease: "power3.in", immediateRender: false }, ${f(L(tRem) - 0.1)});
      tl.fromTo("#today-row", { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "power2.in", immediateRender: false }, ${f(L(tRem) - 0.1)});
      tl.fromTo("#today-rem", { opacity: 0, y: 300, scale: 1.5 }, { opacity: 1, y: 0, scale: 1, duration: 1.1, ease: "expo.out" }, ${L(tRem)});
      tl.fromTo("#today-row2, #today-note", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out", immediateRender: false }, ${f(L(tRem) + 0.3)});
      tl.set("#today-cam", { scale: 1 }, 0);
      ${emphTimes.map(t => `tl.set("#today-cam", { scale: 1.035 }, ${L(t)});`).join('\n      ')}
      `,
    }),
  };
}

// ---------------------------------------------------------------- FINALE (the ending: a fast montage of works, then a hard cut)
// Built after the reference ending (ref1): no end card. Works cut in one after another (each cut = the site's
// click), the last montage shot holds a beat after the final word, then one small work on black flashes for a
// few frames and the video cuts. Placing that last work in the hook's frame-0 slot makes the Reel loop.
// Shot kinds: "bleed" (fills 1080×1920), "fit" (full width, centred), "pair" (two works full width, stacked),
// "slot" (a Figma gallery slot, as in the hook), "small" (one work centred on black).
export function finale({ win, shots }) {
  const L = t => f(t - win.start);
  const img = (src, style = '') => `<img src="assets/media/${src}" alt="" style="display:block;${style}">`;
  const shot = (s, k) => {
    const id = `finale-s${k}`, first = k === 0 ? '' : 'opacity:0;';
    let inner;
    if (s.kind === 'bleed') inner = `<div class="fin-in" style="position:absolute;inset:0">${img(s.srcs[0], 'width:1080px;height:1920px;object-fit:cover;object-position:' + (s.position || '50% 50%'))}</div>`;
    else if (s.kind === 'fit' || s.kind === 'pair') inner = `<div class="fin-in" style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding-bottom:${s.lift ?? 40}px">${s.srcs.map(x => img(x, 'width:1080px;height:auto')).join('')}</div>`;
    else if (s.kind === 'slot') { const b = s.box || FIGMA_SLOTS[s.slot ?? 0];
      inner = `<div class="da-gal" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px">${img(s.srcs[0], 'position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover')}</div>`; }
    else inner = `<div class="fin-in" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding-bottom:${s.lift ?? 120}px">${img(s.srcs[0], `width:${s.width ?? 560}px;height:auto`)}</div>`;
    return `<div id="${id}" class="fin-shot" data-layout-ignore style="${first}z-index:${k + 1}">${inner}</div>`;
  };
  return {
    html: composition({
      id: 'finale',
      css: `.fin-shot { position:absolute; inset:0; background:#000; overflow:hidden; }`,
      body: `
      <div id="finale-all" data-layout-allow-overlap style="position:absolute;inset:0">
        ${shots.map(shot).join('\n        ')}
      </div>`,
      script: shots.map((s, k) => {
        const t = L(s.t);
        const cut = k === 0 ? '' : `tl.set("#finale-s${k}", { opacity: 1 }, ${t});`;
        // a cut, then the work settles (the site's ease-out-expo); the last shot does not move: it is the loop frame
        const settle = s.kind === 'slot' || k === shots.length - 1 ? '' : `tl.fromTo("#finale-s${k} .fin-in", { scale: 1.04 }, { scale: 1, duration: 0.5, ease: "expo.out" }, ${t});`;
        return [cut, settle].filter(Boolean).join('\n      ');
      }).join('\n      '),
    }),
  };
}

// Montage times. Silent: each shot has its own `dur`. Voiced: cuts fall on word starts across the closing line,
// getting quicker towards the end; the last montage shot holds `hold` s after the final word, then the button shot.
export function finaleShots(cfg, win, words) {
  const norm = x => (Array.isArray(x.pair) ? { ...x, kind: 'pair', srcs: x.pair } : { ...x, kind: x.kind || 'bleed', srcs: [x.src] });
  const all = cfg.shots.map(norm);
  const button = all[all.length - 1], montage = all.slice(0, -1);
  const buttonDur = cfg.button ?? 0.27;
  if (win.silent) {
    let t = win.start;
    montage.forEach(s => { s.t = t; t += s.dur ?? 0.5; });
    button.t = t;
    return all;
  }
  const ws = words.filter(w => w.scene === 'finale');
  const end = win.end - buttonDur;                    // = last word end + hold
  const span = end - win.start;
  // weights shrink towards the end (ref1: ~2 s shots slowing to ~1 s ones)
  const wts = montage.map((_, k) => 1 - 0.35 * (k / Math.max(1, montage.length - 1)));
  const sum = wts.reduce((a, b) => a + b, 0);
  let acc = 0;
  montage.forEach((s, k) => {
    const ideal = win.start + span * acc / sum; acc += wts[k];
    if (k === 0) { s.t = win.start; return; }
    const near = ws.map(w => w.start).filter(x => Math.abs(x - ideal) <= 0.25).sort((a, b) => Math.abs(a - ideal) - Math.abs(b - ideal))[0];
    s.t = s.cue ? ws.find(w => w.text.replace(/[^\w’']/g, '') === s.cue)?.start ?? ideal : near ?? ideal;
  });
  button.t = end;
  return all;
}

// ---------------------------------------------------------------- CAPTIONS (one host on the captions track)
export function captions({ groups, karaoke = true }) {
  const g = groups.map((grp, k) => {
    const words = grp.words.map((w, j) => `<span id="cap${k}w${j}" class="w${w.emph ? ' em' : ''}">${w.text}</span>`).join(' ');
    const fs = grp.fontSize ? ` style="font-size:${grp.fontSize}px"` : '';
    return `<div id="cap${k}" class="da-cc" style="${grp.immediate ? '' : 'opacity:0;visibility:hidden'}"><span class="box"${fs}>${words}</span></div>`;
  }).join('\n        ');
  const s = groups.map((grp, k) => {
    const lines = grp.immediate ? [] : [
      `tl.set("#cap${k}", { visibility: "visible" }, ${f(grp.open)});`,
      `tl.fromTo("#cap${k}", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.16, ease: "expo.out" }, ${f(grp.open)});`,
    ];
    grp.words.forEach((w, j) => {
      if (karaoke) lines.push(`tl.fromTo("#cap${k}w${j}", { color: "#808080" }, { color: "${w.emph ? '#fff' : '#000'}", duration: 0.06, ease: "none" }, ${f(w.start)});`);
      else if (w.emph) lines.push(`tl.fromTo("#cap${k}w${j}", { color: "#000" }, { color: "#fff", duration: 0.06, ease: "none" }, ${f(w.start)});`);
      if (w.emph) lines.push(`tl.fromTo("#cap${k}w${j}", { backgroundColor: "rgba(0,0,0,0)", scale: 0.94 }, { backgroundColor: "#000", scale: 1, duration: 0.3, ease: "expo.out" }, ${f(w.start)});`);
    });
    if (!grp.toEnd) {   // the closing line is cut with the picture, not faded
      lines.push(`tl.fromTo("#cap${k}", { opacity: 1 }, { opacity: 0, duration: 0.08, ease: "power2.in", immediateRender: false }, ${f(grp.close - 0.08)});`);
      lines.push(`tl.set("#cap${k}", { opacity: 0, visibility: "hidden" }, ${f(grp.close)});`);
    }
    return lines.join('\n      ');
  }).join('\n      ');
  return composition({
    id: 'captions',
    body: `
      <div class="da-ccs" data-layout-allow-caption-zone>
        ${g}
      </div>`,
    script: s,
  });
}
