# New episode skeleton

1. Copy this folder to `episodes/<NNN-style-slug>/`.
2. Fill `episode.json` (script, cues, metadata, sources). Cues are words exactly as written in `script` (punctuation included).
3. Replace the fragments in `fragments/` with the episode's own art (SVG/HTML exported from Illustrator or Figma):
   - `specimen.html` — groups with `data-reveal="grid|rule1|rule2|rule3"` and labels with `data-anno="rule1|rule2|rule3"`
   - `contrast-left.html`, `contrast-right.html`, `today-ui.html` (lines to draw: `data-draw`), `remake.html`
   - no `id` attributes and no CSS/SVG `transform` on animated elements
4. Fotky a obrázky (ze složky `video` na ploše) dej do `media/` a v `episode.json → scenes.hook.gallery` jim urči pozici (`slot` 0–5 z Figmy) a slovo, na které cvaknou (`cue`).
   Konec videa (`scenes.finale`, podle `ref1`): 3–5 prací ve stylu jako rychlá montáž (`bleed` / `pair` / `fit`) a poslední záběr = stejný obrázek a slot jako první obrázek hooku, aby se Reel zacyklil. Poslední řádek scénáře je jedna shrnující věta se `"scene": "finale"`, bez výzvy a bez „next episode“.
5. Voiceover: `node tools/vo.mjs text episodes/<id>` → generate in Magnific for voice A and C → import each.
6. Render: `node tools/render.mjs episodes/<id> --voice all`.
