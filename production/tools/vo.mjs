#!/usr/bin/env node
// Voiceover helper.
//   node tools/vo.mjs text   <episodeDir>                         -> vo/script.txt (text to send to Magnific)
//   node tools/vo.mjs import <episodeDir> <A|C> <timing.json> <audio.mp3>
//        -> vo/<voice>/voice.mp3 + timing.json, checks the word alignment and prints the pace.
// The timing file is Magnific's `audio_timing_get` result (all pages merged into one `words` array).
import fs from 'node:fs';
import path from 'node:path';
import { loadEpisode, voText, align } from './lib/script.mjs';

const [cmd, dir, voice, timingFile, audioFile] = process.argv.slice(2);
if (!cmd || !dir) { console.error('usage: vo.mjs text <episodeDir> | vo.mjs import <episodeDir> <voice> <timing.json> <audio.mp3>'); process.exit(1); }
const ep = loadEpisode(dir);

if (cmd === 'text') {
  const t = voText(ep);
  fs.mkdirSync(path.join(ep.dir, 'vo'), { recursive: true });
  fs.writeFileSync(path.join(ep.dir, 'vo', 'script.txt'), t + '\n');
  console.log(t);
  console.log(`\n${t.length} characters ≈ ${Math.ceil(t.length * 0.204)} credits per take on ElevenLabs v4 (measured 0.204 cr/char)`);
} else if (cmd === 'import') {
  const vdir = path.join(ep.dir, 'vo', voice);
  fs.mkdirSync(vdir, { recursive: true });
  const timing = JSON.parse(fs.readFileSync(timingFile, 'utf8'));
  const { words, warnings, duration } = align(ep, timing);
  if (path.resolve(timingFile) !== path.join(vdir, 'timing.json')) fs.writeFileSync(path.join(vdir, 'timing.json'), JSON.stringify(timing, null, 2));
  if (audioFile && path.resolve(audioFile) !== path.join(vdir, 'voice.mp3')) fs.copyFileSync(audioFile, path.join(vdir, 'voice.mp3'));
  const speech = words[words.length - 1].end - words[0].start;
  console.log(`${voice}: ${words.length} words, ${duration}s, ${Math.round(words.length / speech * 60)} wpm`);
  console.log(warnings.length ? 'warnings:\n  ' + warnings.join('\n  ') : 'alignment OK');
  if (warnings.length) process.exitCode = 2;
} else {
  console.error('unknown command'); process.exit(1);
}
