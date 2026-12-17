# Design Archive — produkce na HyperFrames

Opakovatelná výroba epizod pro Instagram Reels. Každé video vzniká v **HyperFrames** (HTML + GSAP → deterministické MP4 přes headless Chrome a FFmpeg) a končí **finálním MP4 připraveným k publikování**, ne HTML náhledem.

```
scénář + data epizody  ──►  voiceover (Magnific, hlas A i C)  ──►  časy slov
        │                                                            │
        └──────────────►  build (scény, titulky, zvuky z časů)  ◄────┘
                                   │
                     hyperframes check (Reels safe zone)
                                   │
                     hyperframes render  ──►  Instagram finishing  ──►  ověření  ──►  MP4 + cover
```

## Požadavky

- Node.js ≥ 22.19, FFmpeg, Chrome (HyperFrames si najde systémový). Ověření: `npx hyperframes doctor`.
- Jednou: `cd production && npm install` (HyperFrames CLI je **pevně na verzi 0.10.29** (stejná jako plugin), aby se staré epizody renderovaly stejně; Playwright 1.63.0 pro `rasterize.mjs`).
- **HyperFrames plugin pro Claude Code** (skills `hyperframes`, `hyperframes-cli`, `media-use`, `figma`, `reverse-any-video`, …):
  ```bash
  claude plugin marketplace add heygen-com/hyperframes
  claude plugin install hyperframes@hyperframes
  ```
  V cloudovém prostředí „Content“ to dělá **setup skript** při startu každé nové relace (spolu s `npm install` a vypnutím telemetrie).
- **Skill `ffmpeg-usage`** ([ychoi-kr/claude-ffmpeg-skill](https://github.com/ychoi-kr/claude-ffmpeg-skill), MIT, zamčený na prověřený commit `b88cb5c`) v `~/.claude/skills/ffmpeg-usage`, pro jednorázové úpravy (střih, GIF, extrakce zvuku, převody referenčních videí). Jeho obecné presety pro Instagram (CRF 23, limity délky) **nepoužíváme**: export pro Reels řídí `tools/render.mjs`.
- Telemetrie HyperFrames je vypnutá (`npx hyperframes telemetry disable`).

## Struktura

```
production/
  template/                     sdílené pro všechny epizody (neupravuje se per epizoda)
    design-archive.css          tokeny černého rámu (= invert režim webu) + komponenty
    fonts.css, assets/fonts/    Inter, IBM Plex Sans, Manufacturing Consent, Archivo (lokálně, OFL)
    assets/vendor/gsap.min.js   GSAP lokálně (render nesahá na síť)
    assets/brand/mark.svg       hvězda z loga
    assets/sfx/                 zvukový kit (tick, pop, thump, swish; 2 takes) + click z webu
    assets/brand/               hvězda (mark.svg) a logo Design Archive z Figmy
    assets/review/              podklad safe zón z Figmy pro kontrolní render
  tools/
    vo.mjs                      text pro voiceover + import časů slov
    build.mjs                   epizoda + hlas → HyperFrames projekt (+ cover)
    render.mjs                  check → render → Instagram finishing → ověření (--overlay, --export)
    rasterize.mjs               HTML/SVG fragment → PNG (např. obrázky do galerie)
    lib/script.mjs              scénář, výslovnost, zarovnání slov, cue, skupiny titulků
    lib/scenes.mjs              generátory scén (hook, intro, ident, origin, anatomy, contrast, today, finale, titulky)
  episodes/
    _template/                  kostra nové epizody
    002-swiss-style/            plná 55s epizoda (čeká na voiceover)
    002-swiss-style-quick/      30s Quick verze — vyrenderovaná pro hlas A i C
      episode.json              VŠECHNA data epizody
      fragments/                grafika vzorků (SVG/HTML)
      vo/A, vo/C                voice.mp3 + timing.json pro každý hlas
      build/<hlas>/             vygenerovaný HyperFrames projekt (negitovaný, vždy se přegeneruje)
      out/                      finální MP4, cover, titulky .srt, report
```

## Postup výroby jedné epizody

| # | Krok | Kdo | Příkaz / nástroj |
|---|---|---|---|
| 1 | Zkopírovat `episodes/_template` → `episodes/NNN-styl` | Claude | — |
| 2 | Research, scénář, cue slova, výslovnost (IPA), zdroje → `episode.json` | Claude, ty schvaluješ | — |
| 3 | Grafika vzorku, kontrastu a remaku → `fragments/*.html` (SVG z Illustratoru/Figmy) | **ty** (Claude připraví předlohu) | viz kontrakt níže |
| 4 | Text pro voiceover | Claude | `node tools/vo.mjs text episodes/NNN-styl` |
| 5 | Voiceover pro **A i C** v Magnific (ElevenLabs v4) + časy slov | Claude | Magnific `audio_tts` + `audio_timing_get` |
| 6 | Import a kontrola zarovnání | Claude | `node tools/vo.mjs import episodes/NNN-styl C vo/C/timing.json vo/C/voice.mp3` |
| 7 | (volitelně) hudební podkres → `audio/music.mp3` | Claude | Magnific Lyria, 80 kr. |
| 8 | Build + kontrola + render + finishing + cover | Claude | `node tools/render.mjs episodes/NNN-styl --voice all` |
| 9 | Kontrola videa, výběr hlasu, publikace (cover, popisek ze `caption`, **štítek AI**) | **ty** | Instagram / Meta Business Suite |

Rychlý náhled během ladění: `node tools/render.mjs episodes/NNN-styl --voice C --draft` (~40 s).
Interaktivní náhled v prohlížeči: `cd episodes/NNN-styl/build/C && npx hyperframes preview`. Změny dělej v `episode.json`, `fragments/` nebo `template/`, ne v `build/` (ten se při každém buildu přepíše).

## Synchronizace voiceoveru a titulků

1. **Jeden zdroj textu.** `script[].text` je text na obrazovce i pro hlas. `vo.mjs text` z něj udělá text pro TTS: odstraní `*zvýraznění*`, nahradí jména z `pronunciation` za IPA (`/ˈmʏlɐ ˈbrɔkman/`) a přidá režijní tagy (`vo`, `voAfter`).
2. **Časy slov z Magnific.** `audio_timing_get` vrátí začátek a konec každého slova. `lib/script.mjs` je zarovná na zobrazovaná slova: přeskočí tagy, spojí IPA zpět na jedno jméno a spojí rozdělená slova („sans-“ + „serif“). Nesoulad nahlásí jako varování.
3. **Všechno časování se odvodí z hlasu:**
   - začátky scén (první slovo scény minus náběh),
   - **cue** v `episode.json` (např. pravítko dosedne na slovo „Swiss“, špendlík na mapě na „Zurich“, pravidlo 2 na „Clean“),
   - titulky, punch-in kamery na zvýrazněná slova, zvukové efekty (dopadají snímek po obrazu).
4. **Titulky jsou vypálené do videa** (`compositions/captions.html`, jedna stopa *captions* v HyperFrames):
   - Skupiny po 3–5 slovech na jeden řádek, zlom na konci věty, pauze ≥ 150 ms nebo ~30 znacích; šířka se měří skutečným fontem Inter a delší řádek se zmenší, aby nepřetekl.
   - Styl je **CC box z tvé Figmy** (viz níže): bílý box, Inter SemiBold 57,3 px, horní hrana y 1564.
   - Slova se „rozsvěcí“ přesně v okamžiku vyslovení (šedá → černá).
   - `*zvýrazněné*` slovo je stejný Inter, jen silnější řez **ExtraBold 800** (zbytek řádku SemiBold 600). Žádný box ani jiné písmo. Šířka řádku se měří i s ním.
   - V identu se titulky nezobrazují: řečený název stylu je tam přímo grafikou.
   - Poslední věta zůstává na obrazovce přes závěrečnou montáž až do střihu (jako v `ref1`).
   - Kopie titulků jako `.srt` je v `out/` (pro kontrolu, případně pro titulky v aplikaci).

## Výměna hlasu A ↔ C

Hlasy jsou kandidáti v `episode.json → voice.candidates`. Každý má vlastní `vo/<hlas>/voice.mp3` a `timing.json`. Grafika, scény ani titulky se ručně neupravují: **build všechno přepočítá z časů zvoleného hlasu.**

```bash
node tools/render.mjs episodes/002-swiss-style-quick --voice A     # jen A
node tools/render.mjs episodes/002-swiss-style-quick --voice C     # jen C
node tools/render.mjs episodes/002-swiss-style-quick --voice all   # oba (každý hlas, který má nahrávku)
```

**Vybraný hlas je A** (Weston Doyle King): `voice.default: "A"` ve všech epizodách a v šabloně. Render bez `--voice` použije A. C zůstává v `candidates`, kdyby ses k němu chtěl vrátit. Nový kandidát (např. B) = další položka v `candidates` + jeho nahrávka.

## Export pro Instagram Reels

`tools/render.mjs → IG`:

| Parametr | Hodnota | Proč |
|---|---|---|
| Rozlišení | 1080 × 1920 (9:16) | Nativní Reels |
| Snímková frekvence | 30 fps, konstantní | Doporučení Instagramu |
| Video | H.264 High, yuv420p, **CRF 14** (`--quality delivery`), klíčový snímek každé 2 s | Vysoká kvalita zdroje; Instagram stejně překóduje, takže mu dáváme co nejčistší vstup |
| Audio | AAC-LC 48 kHz stereo, 256 kb/s | — |
| Hlasitost | **−14 LUFS** integrovaně, true peak **≤ −1 dBTP** (dvouprůchodový loudnorm) | Standard pro sociální sítě, bez ořezu |
| Kontejner | MP4, `+faststart` (moov na začátku) | Rychlé načtení a upload |
| Kontrola obsahu | `hyperframes check --safe-zone reels`: text v pásmu **y 269–1248, x 65–1015**, žádný text pod 28 px | Nic důležitého pod UI Instagramu |

Po renderu se soubor automaticky ověří (`ffprobe` + `ebur128`) a do `out/*.report.json` se zapíše `instagramReady: true/false` s důvody.

**Cover** (`out/*_cover.png` a `.jpg`, 1080×1920): vše podstatné je ve výřezu 3:4 (y 240–1680) pro mřížku profilu. Nahraj ho v Instagramu jako „Cover“. První snímek videa je také kompletní (hook + text), takže funguje i jako náhled ve feedu.

## Podle tvé Figmy (Workplace)

Figma je zdroj pravdy pro tyto prvky. Hodnoty jsou převzaté přesně z `get_design_context`:

| Prvek | Figma | V šabloně |
|---|---|---|
| **Titulky (CC)** | node 1226:44 / 1229:61 | Bílý box, Inter SemiBold **57,306 px**, tracking **−1,7192 px**, padding 1,07 × 12,627 px, radius 2,14 px, vystředěný, **horní hrana y 1564**. Slova se rozsvěcí z šedé do černé, zvýraznění = Inter ExtraBold 800 (bez boxu) (`captions.karaoke: false` vypne rozsvěcení). |
| **Intro s logem** | node 1226:13 (animace) | Logo `template/assets/brand/design-archive-logo.svg` přijede z +924 px na střed za **1,4476 s** s křivkou exportovanou z Figmy (`FIGMA_INTRO_EASE`), drží do 2 s. Navíc se „Design“ složí po písmenech a „Archive“ vyjede zespodu; při dosednutí zazní **cvaknutí z webu**. |
| **Bezpečné zóny** | node 1229:52 | Podklad `template/assets/review/ig-safezones.png` (22 %) jen pro kontrolní render `--overlay`. |
| **Obrázky v safe zóně** | node 1229:65 | 6 pozic `FIGMA_SLOTS` (koláž v x 179–901, y 648–1272). Každé přepnutí obrázku = **cvaknutí z webu** (`template/assets/sfx/click*.mp3`, vytažené přímo z kódu chilldesign.net). |

### Intro: kde ve videu

`episode.json → "intro": { "position": "afterHook", "duration": 2.0 }`

- `afterHook` (výchozí): hook → logo → ident. První sekundy patří hooku, protože snímek 0 je náhled ve feedu a logo na začátku snižuje udržení diváka.
- `start`: logo hned na začátku, pokud ho chceš první.

Hlas se kolem intra **rozdělí** (dvě audio stopy se stejného souboru s posunem), takže se nic nepřegenerovává a všechno ostatní se posune samo.

### Galerie obrázků (fotky z tvé složky `video`)

```json
"scenes": { "hook": { "gallery": [
  { "src": "fotka-1.jpg", "slot": 3, "cue": "You’ve" },
  { "src": "fotka-2.jpg", "slot": 2, "cue": "seen" }
] } }
```

Soubory patří do `episodes/<id>/media/` (nebo do sdílené složky přes `mediaDir`). `slot` je pozice z Figmy (0–5; vrstvení podle Figmy), `cue` je slovo, na kterém obrázek cvakne. Vlastní pozice: `"box": { "x": 120, "y": 700, "w": 400, "h": 300 }`. Obrázek s cue v prvních 0,35 s je vidět už na snímku 0.

### Konec videu: montáž místo závěrečné karty (podle `ref1`)

Žádná end card, logo ani „Next“. Video končí rychlou montáží prací ve stylu a tvrdým střihem:

```json
"scenes": { "finale": {
  "hold": 0.6, "button": 0.27,
  "shots": [
    { "src": "tall.png", "kind": "bleed" },
    { "pair": ["a.png", "b.png"] },
    { "src": "c.png", "kind": "fit" },
    { "src": "fotka-1.jpg", "kind": "slot", "slot": 3 }
  ]
} }
```

- **S hlasem** (plná epizoda): poslední řádek scénáře má `"scene": "finale"` a jednu shrnující větu bez výzvy. Střihy padají na začátky slov a ke konci zrychlují. Poslední záběr montáže drží `hold` s po posledním slově.
- **Bez hlasu** (Quick): `"silent": true`, každý záběr má `dur` (s), montáž začne `gap` s po poslední větě.
- **Druhy záběrů:**
  - `bleed`: přes celý rám, ideálně obrázek 9:16;
  - `fit`: na šířku, vystředěný na černé;
  - `pair`: dvě práce pod sebou;
  - `slot`: pozice z Figmy jako v hooku;
  - `small`: malá, vystředěná na černé.
- **Každý střih** = cvaknutí z webu. Práce po střihu dosedne (1,04 → 1, `expo.out`).
- **Poslední záběr (`button`, 0,27 s ≈ 8 snímků):** jedna práce na černé, pak tvrdý střih. Když je to **stejný obrázek ve stejném slotu jako první obrázek hooku**, Reel se plynule zacyklí do snímku 0.
- **Poslední titulek** zůstane až do střihu. Kontrola HyperFrames proto hlásí `line_unread` (poslední štítek je krátce). Render ho u epizod s finale vede jako akceptovaný, s důvodem v reportu.

### Origin: datum a portréty (místo mapy)

```json
"origin": {
  "date":  { "text": "1950s", "cue": "1950s," },
  "place": { "text": "Zurich · Basel", "cue": "Zurich" },
  "people": [
    { "name": "Emil Ruder", "years": "1914–1970", "src": "ruder.jpg", "cue": "designers" },
    { "name": "Armin Hofmann", "years": "1920–2020", "src": "hofmann.jpg", "cue": "designers", "delay": 0.2 },
    { "name": "Josef Müller-Brockmann", "years": "1914–1996", "src": "mueller-brockmann.jpg", "cue": "Josef", "label": true }
  ]
}
```

- Max. 3 osoby: levá, pravá, hlavní (nahoře).
- Každý portrét naskočí na svém slově s cvaknutím z webu.
- Jméno a roky má jen osoba s `label: true`, tedy ta, kterou hlas jmenuje.
- Bez `src` se ukáže zástupný rámeček s iniciálami.
- Portréty musí mít licenci (fotograf / archiv). Dokud je nemáš, zůstávají zástupné rámečky.

### Kontrolní render s overlayem a export do složky

```bash
node tools/render.mjs episodes/002-swiss-style-quick --voice C --overlay          # náhled s UI Instagramu (22 %), nikdy k publikaci
node tools/render.mjs episodes/002-swiss-style-quick --voice all --export "<cesta>/Design Archive/export"
```

`--export` (nebo proměnná `DA_EXPORT_DIR`) zkopíruje hotová MP4, covery a `.srt` do zadané složky.

### Kontrola bezpečných zón

`hyperframes check --safe-zone reels` hlídá obecné pásmo textu (y 269–1248). Titulky jsou podle tvé Figmy níž (y 1564). Render je proto vede jako **akceptované** (`check.accepted` v reportu), ne jako chybu. Ostatní text musí v pásmu zůstat. Druhá akceptovaná výjimka je `line_unread` u konce s montáží (viz výše).

## Druhý formát: 3 užitečné weby (série „Websites You Should Know“)

Stejná pipeline, jen jiné scény: `"format": "sites"` v `episode.json`. Ukázka je `episodes/ot-001-three-sites`, koncept a návrhy názvu v `strategie/05-websites-you-should-know.md`.

```json
"site1": { "name": "Logosystem", "url": "logosystem.co", "nameCue": "Logosystem.", "shots": [
  { "src": "ls-scroll.jpg", "scroll": 2200, "header": 66 },
  { "src": "ls-filter.jpg", "cue": "filter", "clickAt": [740, 33], "zoom": 1.7, "focus": [620, 190] }
], "clicks": [ { "cue": "download", "at": [391, 358] } ] }
```

- **Záběry:** snímky okna 1200 × 1200 z Chromu (Playwright). Dlouhé stránky se skládají z několika snímků, aby se stihly načíst obrázky.
- **Scény `site1…n`:** „1 / 3“ + adresa, název webu a čtvercová karta prohlížeče (802 × 802).
- **Druhy záběrů v kartě:**
  - `scroll`: stránka jede pod lepící hlavičkou (`header` = výška hlavičky v px).
  - `clickAt`: kurzor dojede na místo na předchozím snímku, klikne (cvaknutí z webu) a obraz se přestřihne.
  - `zoom` + `focus`: kamera se po střihu přiblíží. Když je další cíl kliknutí mimo výřez, sama odjede zpátky.
  - `clicks`: kliknutí bez střihu (např. stažení).
- **Intro:** dokud série nemá logo, `series.working: true` ukáže název jako textové logo se stejným pohybem z Figmy.
- **Cover:** titulek (`cover.title`) a tři karty webů.

## Kontrakt pro grafiku (fragmenty)

- **`specimen.html`:** SVG/HTML se skupinami `data-reveal="grid|rule1|rule2|rule3"`, které se objeví na cue pravidel, a `data-anno="rule1|2|3"` pro popisky, které se objeví na zvýrazněném slově. ViewBox 1000 × 560 se `slice`; důležité prvky drž v x 110–890.
- **`contrast-left.html` / `contrast-right.html`:** dvě karty pro bílý invert mezidíl, viewBox 400 × 500.
- **`today-ui.html`:** dnešní použití; čáry gridu označ `data-draw`.
- **`remake.html`:** tvůj remake, viewBox 1000 × 576. Fiktivní týmy a značky, pokud klient neschválí jinak.
- Bez `id` atributů a bez `transform` na animovaných prvcích. Fonty: Archivo, Inter, IBM Plex Sans (lokálně), nebo přibalené fonty HyperFrames (např. Playfair Display). Jiný font = soubor do `template/assets/fonts` + `@font-face`.
- Žádné AI obrázky vydávané za historické příklady.

## Stav a limity

- 🧪 **`002-swiss-style-quick-test`** je stejná Quick epizoda (hlas A) s testovacími obrázky ze složky `Video` na Drive. Jsou to obrázky třetích stran (GTA VI aj.), proto **jen na test, nepublikovat**. Fotky v origin jsou zástupné výřezy z nich, ne designéři.
- ✅ **`002-swiss-style-quick`** je vyrenderovaná pro **A i C** (`out/`) s novým koncem podle `ref1`. Kontrola HyperFrames: 0 chyb, 0 neakceptovaných varování. Export je `instagramReady`.
- ⏸ **`002-swiss-style`** (plná 55s verze) má hotová data i grafiku; projde buildem i kontrolou (otestováno se syntetickým časováním). Čeká jen na voiceover. Poslední věta je teď „Seventy years on, the *grid* is still holding it all together.“ místo „Next on Design Archive: Memphis.“. Magnific aktuálně odmítá generovat kvůli **nezaplacené platbě předplatného**. Po opravě: ~161 kr. za hlas.
- Hudební podkres zatím chybí (stejný důvod). Pipeline ho přimíchá automaticky z `audio/music.mp3` s duckingem pod hlasem.
- Záložní přepis řeči (whisper.cpp přes `hyperframes transcribe`) není nainstalovaný. Časy slov bereme z Magnific, což je přesnější.
