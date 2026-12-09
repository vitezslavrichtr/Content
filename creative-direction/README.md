# Creative Direction — vizuální ukázky

- `frames/` — koncepční rámce 1080×1920 (PNG) a mřížka profilu
- `motion/swiss-hook-ident-preview.mp4` — 10,6s motion ukázka (hook → ruler wipe → ident) se zvukem; `still-*.png` jsou klíčové snímky
- `sound/` — zvukový kit v0 vygenerovaný v Magnific (tick, thump, pop, swish; varianty a/b)
- `src/` — HTML/CSS zdroj ukázek postavený z tokenů webu (`system.css`), originální vzorky stylů (`specimens.js`)

Vzorky stylů jsou originální koncepční ilustrace, nejde o reprodukce historických děl.

## Přegenerování

```bash
cd creative-direction/src
node render.js          # všechny rámce → ../frames/*.png
node render-anim.js     # motion ukázka → ../motion/ (potřebuje ffmpeg a hlasovou ukázku C)
```
