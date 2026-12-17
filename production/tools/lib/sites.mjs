// Scenes for the "3 useful websites" format (series working name: Open Tabs).
// Same frame as Design Archive: black, Inter / IBM Plex Sans, Figma captions, the site's click on every switch.
// A site scene = counter + URL, the site's name, and a square "browser" card that plays screen captures:
// a long page scrolls under its sticky header, stills cut on the voice's words, and a cursor moves to what it
// clicks just before the cut (click sound on the press).
import { composition, gallery } from './scenes.mjs';

const f = n => +(+n).toFixed(3);
export const CARD = { x: 96, y: 520, w: 802, h: 802, vw: 1200 };   // captures are 1200 × 1200 viewport shots
const S = CARD.w / CARD.vw;

// Cursor: a plain arrow, white with a black edge (reads on light and dark pages)
const CURSOR = `<svg viewBox="0 0 24 24" width="46" height="46" style="display:block;overflow:visible"><path d="M3 2 L3 19 L7.6 14.8 L10.6 21.6 L13.6 20.3 L10.7 13.6 L17 13.4 Z" fill="#fff" stroke="#000" stroke-width="1.4" stroke-linejoin="round"/></svg>`;

export function site({ id, n, of, cfg, win, cueIn, mediaSize }) {
  const L = t => f(t - win.start);
  const shots = cfg.shots.map((s, k) => ({ ...s, t: k === 0 ? win.start : cueIn(s.cue) }));
  shots.forEach((s, k) => { s.end = k < shots.length - 1 ? shots[k + 1].t : win.end; });
  const actions = (cfg.clicks || []).map(c => ({ ...c, t: cueIn(c.cue) }));
  // every cut that has a click target, plus cursor-only clicks, in time order
  const presses = [...shots.filter(s => s.clickAt).map(s => ({ at: s.clickAt, t: s.t })), ...actions.map(a => ({ at: a.at, t: a.t }))].sort((a, b) => a.t - b.t);

  const shotHtml = shots.map((s, k) => {
    const style = k === 0 ? '' : 'opacity:0;';
    if (s.scroll) {
      const H = mediaSize(s.src).h * S;
      return `<div id="${id}-s${k}" class="st-shot" style="${style}">
          <img id="${id}-s${k}-page" src="assets/media/${s.src}" alt="" style="position:absolute;left:0;top:0;width:${CARD.w}px;height:${f(H)}px">
          ${s.header ? `<div class="st-head" style="height:${f(s.header * S)}px;background:url(assets/media/${s.src}) 0 0 / ${CARD.w}px auto no-repeat"></div>` : ''}
        </div>`;
    }
    return `<div id="${id}-s${k}" class="st-shot" style="${style}"><img id="${id}-s${k}-img" src="assets/media/${s.src}" alt="" style="position:absolute;left:0;top:0;width:${CARD.w}px;height:${CARD.h}px;transform-origin:${s.focus ? `${f(s.focus[0] * S)}px ${f(s.focus[1] * S)}px` : '50% 30%'}"></div>`;
  }).join('\n        ');

  const shotScript = shots.map((s, k) => {
    const lines = [];
    if (k) lines.push(`tl.set("#${id}-s${k}", { opacity: 1 }, ${L(s.t)});`);
    const dur = f(s.end - s.t);
    if (s.scroll) {
      const H = mediaSize(s.src).h * S;
      const travel = f(Math.min(H - CARD.h, s.scroll * S));
      lines.push(`tl.fromTo("#${id}-s${k}-page", { y: 0 }, { y: ${-travel}, duration: ${dur}, ease: "power1.inOut" }, ${L(s.t)});`);
    } else {
      lines.push(`tl.fromTo("#${id}-s${k}-img", { scale: 1 }, { scale: 1.03, duration: ${f(dur + 0.2)}, ease: "none" }, ${L(s.t)});`);
    }
    return lines.join('\n      ');
  }).join('\n      ');

  // camera: after a cut the card zooms to the shot's `zoom` around `focus` (viewport px); 1 = whole page
  const camAt = s => { const z = s.zoom || 1; if (z === 1) return { x: 0, y: 0, scale: 1 };
    const fx = (s.focus ? s.focus[0] : CARD.vw / 2) * S, fy = (s.focus ? s.focus[1] : CARD.vw / 2) * S;
    const cl = (v, lo) => Math.min(0, Math.max(lo, v));
    return { x: f(cl(CARD.w / 2 - z * fx, CARD.w - z * CARD.w)), y: f(cl(CARD.h / 2 - z * fy, CARD.h - z * CARD.h)), scale: z }; };
  let camScript = `tl.set("#${id}-cam", { x: 0, y: 0, scale: 1, transformOrigin: "0 0" }, 0);`;
  let prevCam = { x: 0, y: 0, scale: 1 };
  const seen = (c, at) => { const X = c.x + c.scale * at[0] * S, Y = c.y + c.scale * at[1] * S; return X > 8 && X < CARD.w - 8 && Y > 8 && Y < CARD.h - 8; };
  const ZOOM_OUT = { x: 0, y: 0, scale: 1 };
  shots.forEach((s, k) => {
    // a click target outside the zoomed view: pull back to the whole page while the cursor travels
    if (s.clickAt && prevCam.scale !== 1 && !seen(prevCam, s.clickAt)) {
      camScript += `\n      tl.fromTo("#${id}-cam", { x: ${prevCam.x}, y: ${prevCam.y}, scale: ${prevCam.scale} }, { x: 0, y: 0, scale: 1, duration: 0.45, ease: "power3.inOut", immediateRender: false }, ${L(s.t - 0.62)});`;
      prevCam = ZOOM_OUT; }
    const c = camAt(s); if (c.x === prevCam.x && c.y === prevCam.y && c.scale === prevCam.scale) return;
    camScript += `\n      tl.fromTo("#${id}-cam", { x: ${prevCam.x}, y: ${prevCam.y}, scale: ${prevCam.scale} }, { x: ${c.x}, y: ${c.y}, scale: ${c.scale}, duration: ${f(Math.min(0.5, (shots[k + 1] ? shots[k + 1].t - (shots[k + 1].clickAt ? 0.62 : 0) + 0.12 : win.end) - s.t - 0.17))}, ease: "expo.inOut", immediateRender: false }, ${L(s.t + 0.12)});`;
    prevCam = c; });

  // cursor path: appears before the first press, glides to each target, presses on the cut
  let cursorScript = '';
  if (presses.length) {
    const pos = at => ({ x: f(at[0] * S), y: f(at[1] * S) });
    const p0 = pos(presses[0].at);
    const t0 = Math.max(win.start + 0.25, presses[0].t - 0.75);
    cursorScript += `tl.fromTo("#${id}-cur", { opacity: 0, x: ${f(p0.x + 140)}, y: ${f(p0.y + 160)} }, { opacity: 1, duration: 0.2, ease: "power2.out" }, ${L(t0)});\n      `;
    let prevT = t0;
    presses.forEach(pr => {
      const p = pos(pr.at);
      const moveStart = Math.max(prevT + 0.05, pr.t - 0.55);
      cursorScript += `tl.to("#${id}-cur", { x: ${p.x}, y: ${p.y}, duration: ${f(Math.max(0.18, pr.t - 0.08 - moveStart))}, ease: "power3.inOut" }, ${L(moveStart)});
      tl.to("#${id}-cur svg", { scale: 0.82, duration: 0.06, ease: "power2.in" }, ${L(pr.t - 0.06)});
      tl.to("#${id}-cur svg", { scale: 1, duration: 0.14, ease: "power2.out" }, ${L(pr.t)});
      `;
      prevT = pr.t;
    });
    cursorScript += `tl.to("#${id}-cur", { opacity: 0, duration: 0.2, ease: "power2.in" }, ${L(Math.min(win.end - 0.25, prevT + 0.7))});`;
  }

  return {
    pressTimes: presses.map(p => p.t),
    cutTimes: shots.slice(1).filter(s => !s.clickAt).map(s => s.t),
    nameTime: cueIn(cfg.nameCue),
    html: composition({
      id,
      css: `.st-shot { position:absolute; inset:0; overflow:hidden; background:#111; }
            .st-head { position:absolute; left:0; top:0; width:${CARD.w}px; overflow:hidden; z-index:2; }
            #${id}-cam { position:absolute; left:0; top:0; width:${CARD.w}px; height:${CARD.h}px; }
            #${id}-card { position:absolute; left:${CARD.x}px; top:${CARD.y}px; width:${CARD.w}px; height:${CARD.h}px; border-radius:28px; overflow:hidden;
              background:#111; box-shadow: 0 0 0 1.5px rgba(255,255,255,.14); }
            #${id}-cur { position:absolute; left:0; top:0; z-index:20; opacity:0; }
            #${id}-cur svg { transform-origin: 3px 2px; }
            #${id}-name, #${id}-row { opacity:0; }`,
      body: `
      <div id="${id}-bg" style="position:absolute;inset:0;background:#000"></div>
      <div id="${id}-row" class="da-row" style="top:300px;left:96px"><span class="da-counter">${n} / ${of}</span></div>
      <div id="${id}-name" style="position:absolute;left:90px;top:376px;font:600 104px/1 var(--font-inter);letter-spacing:-.035em;white-space:nowrap">${cfg.name}</div>
      <div id="${id}-card" data-layout-ignore>
        <div id="${id}-cam">
        ${shotHtml}
        <div id="${id}-cur" data-layout-ignore>${CURSOR}</div>
        </div>
      </div>`,
      script: `
      tl.fromTo("#${id}-row", { opacity: 0, filter: "blur(6px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.3, ease: "power2.out" }, 0.05);
      tl.fromTo("#${id}-name", { opacity: 0, y: 70 }, { opacity: 1, y: 0, duration: 0.65, ease: spring }, ${f(Math.max(0.08, L(cueIn(cfg.nameCue)) - 0.05))});
      tl.fromTo("#${id}-card", { opacity: 0, y: 160, scale: 1.12 }, { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: "expo.out" }, 0.03);
      ${shotScript}
      ${camScript}
      ${cursorScript}
      `,
    }),
  };
}

// Hook = the series title, set like the cover: "Websites" in the series blackletter, the rest in Inter 600.
// The first word is on frame 0 (thumbnail); the others rise in on the voice; the sites click in below.
export function titleHook({ ep, win, items, cueIn }) {
  const L = t => f(t - win.start);
  const [first, rest] = ep.series.title;
  const restWords = rest.split(' ');
  const gal = gallery('hook', items, L);
  const tw = restWords.map(w => { try { return cueIn(w); } catch { return null; } });
  return composition({
    id: 'hook',
    css: `#hook-cam { position:absolute; inset:0; transform-origin: 540px 960px; }
          .hk-w { display:inline-block; opacity:0; }`,
    body: `
      <div id="hook-cam">
        ${gal.html}
      </div>
      <div id="hook-title" style="position:absolute;left:72px;right:66px;top:300px;color:#fff">
        <div class="da-black" style="font-size:180px;line-height:.9">${first}</div>
        <div style="margin-top:12px;font:600 112px/.95 var(--font-inter);letter-spacing:-.045em;white-space:nowrap">${restWords.map((w, k) => `<span id="hook-w${k}" class="hk-w">${w}</span>`).join(' ')}</div>
      </div>`,
    script: `
      tl.fromTo("#hook-cam", { scale: 1 }, { scale: 1.04, duration: ${f(win.end - win.start + 0.3)}, ease: "none" }, 0);
      ${gal.script}
      ${restWords.map((w, k) => `tl.fromTo("#hook-w${k}", { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.5, ease: spring }, ${f(Math.max(0.05, L(tw[k] ?? win.start + 0.2 + k * 0.15) - 0.04))});`).join('\n      ')}
    `,
  });
}
