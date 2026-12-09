// Episode script: display text, voiceover text, word alignment, cues and caption groups.
import fs from 'node:fs';
import path from 'node:path';

export const norm = s => s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');

export function loadEpisode(dir) {
  const ep = JSON.parse(fs.readFileSync(path.join(dir, 'episode.json'), 'utf8'));
  ep.dir = path.resolve(dir);
  return ep;
}

// Words as they appear on screen. "*word*" marks emphasis (may span several words).
export function displayTokens(ep) {
  const out = [];
  ep.script.forEach((line, li) => {
    let emph = false;
    for (const raw of line.text.split(/\s+/).filter(Boolean)) {
      let t = raw, close = false;
      if (t.startsWith('*')) { emph = true; t = t.slice(1); }
      if (t.endsWith('*')) { t = t.slice(0, -1); close = true; }
      out.push({ text: t, scene: line.scene, line: li, emph });
      if (close) emph = false;
    }
  });
  return out;
}

// Text sent to the TTS: emphasis markers removed, pronunciations swapped for IPA, delivery tags added.
export function voText(ep) {
  const rep = Object.entries(ep.pronunciation || {}).sort((a, b) => b[0].length - a[0].length);
  return ep.script.map(line => {
    let t = line.text.replace(/\*/g, '');
    for (const [word, ipa] of rep) t = t.split(word).join(ipa);
    return [line.vo, t, line.voAfter].filter(Boolean).join(' ');
  }).join(' ');
}

// Magnific `audio_timing_get` words -> spoken units: tags dropped, IPA spans merged into one unit.
export function spokenUnits(words) {
  const out = [];
  for (let i = 0; i < words.length; i++) {
    const t = words[i].text;
    if (t.startsWith('[')) { while (i < words.length && !words[i].text.includes(']')) i++; continue; }
    if (t.startsWith('/')) {
      const closes = (x, first) => { const c = x.replace(/[.,!?;:…'"’”)]+$/, ''); return c.endsWith('/') && !(first && c === '/'); };
      let j = i;
      while (j < words.length && !closes(words[j].text, j === i)) j++;
      out.push({ text: words.slice(i, j + 1).map(w => w.text).join(' '), start: words[i].startSeconds, end: words[Math.min(j, words.length - 1)].endSeconds, ipa: true });
      i = j; continue;
    }
    out.push({ text: t, start: words[i].startSeconds, end: words[i].endSeconds });
  }
  return out;
}

// Give every display word its spoken start/end. Hyphen splits ("sans-" + "serif") are re-joined.
export function align(ep, timing) {
  const disp = displayTokens(ep);
  const sp = spokenUnits(timing.words);
  const warnings = [];
  let j = 0;
  for (const d of disp) {
    if (j >= sp.length) throw new Error(`timing ran out at "${d.text}"`);
    if (sp[j].ipa) { d.start = sp[j].start; d.end = sp[j].end; j++; continue; }
    const target = norm(d.text);
    let acc = '', s = sp[j].start, e = sp[j].end;
    while (j < sp.length && !sp[j].ipa) { acc += norm(sp[j].text); e = sp[j].end; j++; if (acc.length >= target.length) break; }
    if (acc !== target) warnings.push(`"${d.text}" ≠ spoken "${acc}"`);
    d.start = s; d.end = e;
  }
  if (j !== sp.length) warnings.push(`${sp.length - j} spoken units left over`);
  return { words: disp.map((w, i) => ({ i, ...w })), duration: timing.durationSeconds, warnings };
}

// First occurrence of a phrase inside a scene (searching from index `from`).
export function cue(words, scene, phrase, from = 0) {
  const p = phrase.split(/\s+/).map(norm);
  for (let i = from; i < words.length; i++) {
    if (words[i].scene !== scene) continue;
    if (p.every((x, k) => words[i + k] && norm(words[i + k].text) === x)) return { t: words[i].start, i };
  }
  throw new Error(`cue not found in ${scene}: "${phrase}"`);
}

// Scene windows on the voice clock. `lead` = how early a scene starts before its first word.
// A scene listed in ep.scenes with `silent: true` and no script line (e.g. a wordless finale montage)
// is appended `gap` s after the last word and lasts `duration` s (or the sum of its shots' `dur` + `button`).
export function sceneWindows(ep, words, { lead = { ident: 0.34 }, defaultLead = 0.16, tail = ep.tail ?? 2 } = {}) {
  const order = [...new Set(ep.script.map(l => l.scene))];
  const wins = order.map((id, k) => {
    const first = words.find(w => w.scene === id);
    const start = k === 0 ? 0 : Math.max(0, first.start - (lead[id] ?? defaultLead));
    return { id, start };
  });
  const lastEnd = words[words.length - 1].end;
  const silent = Object.entries(ep.scenes || {}).filter(([id, s]) => s.silent && !order.includes(id));
  let cursor = lastEnd + (silent.length ? (silent[0][1].gap ?? 0.45) : tail);
  const silentDur = s => s.duration ?? (s.shots ? s.shots.slice(0, -1).reduce((a, x) => a + (x.dur ?? 0.5), 0) + (s.button ?? 0.27) : 3.4);
  const extra = silent.map(([id, s]) => { const w = { id, start: cursor, silent: true }; cursor += silentDur(s); w.end = cursor; return w; });
  const all = [...wins, ...extra];
  all.forEach((w, k) => { if (w.end == null) w.end = k < all.length - 1 ? all[k + 1].start : cursor; });
  return { order: all.map(w => w.id), wins: all, total: +cursor.toFixed(3), voiceEnd: lastEnd };
}

// Caption groups: 3–5 words, break at sentence ends, pauses ≥ 150 ms, scene changes or ~34 characters.
export function captionGroups(words, { skipScenes = [], maxWords = 5, maxChars = 34, bigScenes = [], lightScenes = [] } = {}) {
  const groups = [];
  let cur = null;
  const flush = () => { if (cur && cur.words.length) groups.push(cur); cur = null; };
  words.forEach((w, k) => {
    if (skipScenes.includes(w.scene)) { flush(); return; }
    const prev = words[k - 1];
    const brk = !cur || cur.scene !== w.scene || cur.words.length >= maxWords
      || (prev && /[.!?…:]$/.test(prev.text.replace(/["”’)]+$/, '')))
      || (prev && w.start - prev.end >= 0.15)
      || (cur.chars + w.text.length + 1 > maxChars);
    if (brk) { flush(); cur = { scene: w.scene, words: [], chars: 0 }; }
    cur.words.push(w); cur.chars += w.text.length + 1;
  });
  flush();
  groups.forEach((g, k) => {
    const next = groups[k + 1];
    const lastEnd = g.words[g.words.length - 1].end;
    g.open = Math.max(0.12, g.words[0].start - 0.06, k ? groups[k - 1].close : 0);
    g.close = lastEnd + 0.22;
    if (next) g.close = Math.min(g.close, next.words[0].start - 0.04);
    g.close = Math.max(g.close, lastEnd + 0.02, g.open + 0.3);
    if (k === 0 && g.words[0].start < 0.5) { g.open = 0; g.immediate = true; }  // the hook line is on frame 0
    g.big = bigScenes.includes(g.scene);
    g.light = lightScenes.includes(g.scene);
  });
  return groups;
}
