# DESIGN-SYSTEM.md — Design Archive (v0.2)

> **Stav:** platný návrh · 9. 12. 2026 · jediný zdroj pravdy pro šablony série.
> **Zdroj hodnot:** CSS webu chilldesign.net, konkrétně jeho **invert (černý) režim** (`html[data-invert] { filter: invert(1) }`), přepočtené pro telefon **× 2,77**. Viz [audit](../strategie/02-audit-vizualni-identity-webu.md).
> **Implementace:** [`production/template/design-archive.css`](../production/template/design-archive.css) (tokeny a komponenty) a [`production/tools/lib/scenes.mjs`](../production/tools/lib/scenes.mjs) (scény a pohyb). Videa se vyrábí v HyperFrames: [`production/README.md`](../production/README.md).
> Změny proti v0.1: název **Design Archive**, **černý rám**, rozměry podle bezpečné zóny Reels z HyperFrames, titulky, pohyb v GSAP.

---

## 1. Principy

1. **Černý rám, barevný vzorek.** Rám je černý invert režim webu; barvy, písma a efekty stylu žijí jen uvnitř karty se vzorkem.
2. **Archiv.** Každá epizoda je očíslovaný záznam (Nº 001…). Mřížka profilu vypadá jako Design grid webu v černém režimu.
3. **Pravítko nelže.** Rozpětí místo vymyšlených let. Klasifikace M/S/A/T/C zůstává jen v datech epizody (plánování), v obraze se neukazuje. Zdroje jsou v popisku příspěvku, ne v obraze.
4. **Pohyb jako web.** Křivky a délky z CSS webu; všechno časování podle hlasu.

---

## 2. Tokeny

### 2.1 Barvy: černý rám (výchozí)

Každá neutrální barva je přesná inverze tokenu světlého webu. Akcenty si drží odstín (web je předinvertuje).

| Token | Hodnota | Inverze z webu | Použití |
|---|---|---|---|
| `surface` | `#000000` | `#FFFFFF` | Pozadí rámu |
| `ink` | `#FFFFFF` | `#000000` | Text, blackletter, střed pravítka, hvězda |
| `raised` | `#CCCCCC` (text `#000`) | `#333333` | Tooltip |
| `muted` | `#898989` | `#767676` | Hodnoty, zdroje |
| `soft` | `#9A9A9A` | `#656565` | Neaktivní navigace |
| `tick` | `#656565` | `#9A9A9A` | Čárky pravítka |
| `pill` | `#171717` | `#E8E8E8` | Aktivní pilulka, rozpětí na ose |
| `marker` | `#191919` | `#E6E6E6` | (rezerva) |
| `glass` | `rgba(90,90,90,.20)` | `rgba(165,165,165,.20)` | Tagy |
| `hairline` | `rgba(51,54,54,.50)` | `rgba(204,201,201,.50)` | Tenké okraje |
| `card-edge` | `rgba(255,255,255,.06)` | `rgba(0,0,0,.04)` | Okraj karet |
| `cap-up` | `#5C5C5C` | — | Slova titulků, která ještě nezazněla |
| `live` | `#12A012` + tint `rgba(18,160,18,.16)` | (drží odstín) | **Jen** „Still in use“ |
| `pin` | `#E5362D` | (drží odstín) | **Jen** špendlík na mapě |

### 2.2 Barvy: světlý rám (jen „invert flip“)

Původní tokeny webu (`#FFF` / `#000` / `#E8E8E8` / …), použité jen pro jeden zvrat v epizodě (sekce *Contrast*). Třída `.da-light`.

### 2.3 Typografie (lokální woff2, licence OFL)

| Úroveň | Font | Velikost | Proklad / tracking | Použití |
|---|---|---|---|---|
| `title` | Manufacturing Consent 400 | 190 px (cover 156–190, podpis 136) | 0.8 / −0.015em | Název stylu, podpis „Design Archive“ |
| `caption-hook` | Inter 600 | 80 px | 1.08 / −0.026em | Titulky hooku |
| `caption` | Inter 600 | 60 px | 1.18 / −0.012em | Titulky (max. 2 řádky) |
| `label` | Inter 600 | 44 px | 1.1 | Název pravidla („A strict grid“) |
| `date` | Inter 600, −0,045em | 210 px | 1 | Origin: datum („1950s“) |
| `person` | Inter 600 / Plex 400 | 44 / 36 px | 1.1 / 1 | Origin: jméno a roky pod hlavním portrétem |
| `next` | Inter 600 | 84 px | 1 / −0.026em | „Memphis Design“ v outru |
| `tag`, `series` | IBM Plex Sans 400 / 500 | 36–39 px | 1.1 | Tagy, „Nº 002“, „✦ Design Archive“ |
| `micro` | IBM Plex Sans 400 | 29 px | 1.3 | Zdroje, roky na ose |

**Minimum čitelnosti 28 px** (vynucuje `hyperframes check`). Menší text smí být jen dekorativní uvnitř vzorku (`data-layout-ignore`).

### 2.4 Rozvržení (1080 × 1920)

**Bezpečná plocha podle tvé Figmy** (podklad Workplace 1229:52, změřeno z průhledné oblasti):

| Pásmo | Bezpečně pro obsah |
|---|---|
| y 290–920 | x 92–988 |
| y 920–1440 | x 92–898 (vpravo sloupec ikon) |
| pod y 1440 | UI Instagramu; tam jsou záměrně jen titulky (CC box, y 1564) |

V kódu: `SAFE` v `production/tools/lib/scenes.mjs`. Kontrolní render s podkladem: `render.mjs --overlay`.

| Prvek | Pozice |
|---|---|
| Okraj vlevo | 96 px; obsah pod y 920 končí na x 898 |
| Řádek počítadla / live | y 466 |
| Karta vzorku (Anatomy, Today) | x 96–898, y 556–1076 |
| Remake | x 96–898, y 572–1032 |
| Origin | datum y 300, místo y 528; portréty: levý 96/700 (270 × 360), pravý 628/660 (270 × 360), hlavní 318/620 (375 × 500); jméno a roky pod hlavním (končí y ≤ 1248) |
| Kontrast: dvě karty | x 96–488 a 506–898, y 480–1000 |
| Hook: koláž obrázků | 6 pozic z Figmy v x 179–901, y 648–1272 |
| Ident | název y 540, „aka“ y 748, tagy y 828, rozpětí y 960, osa y 1038 |
| Intro | logo 697 × 257 na středu (x 192, y 831) |
| Titulky (CC) | horní hrana y 1564, vystředěné |
| Cover: výřez mřížky 3:4 | y 240–1680; karta y 360–1060; název y 1140; rozpětí y 1440 |

### 2.5 Tvary a efekty

Radius karty 66 px, mapová karta 44 px, tag 14 px. Stín světlého webu se v černém režimu mění v záři. Používáme ji minimálně; karty oddělují okraj `card-edge` a kontrast vzorku.

---

## 3. Komponenty

| Komponenta | Specifikace | Chování |
|---|---|---|
| **Časová osa** | 1 čárka = 1 rok, dekády 48 px + rok; rozpětí jako pilulka | Ident: projede od (rozpětí − 57 let) a pružně dosedne (spring 0,75 s) na slovo s názvem stylu |
| **Počítadlo pravidel** | „1 / 3“ + název pravidla | Přepne se na cue pravidla |
| **Karta vzorku** | Radius 66, `card-edge`, bez rohové ikonky | Nástup: y +160, scale 1,12 → 1, `expo.out` 0,8 s |
| **Remake** | Karta 936 × 540 | Nástup jako karta na webu: y +300, scale 1,5 → 1, `expo.out` 1,1 s; tag „Remake — Chilldesign“ |
| **Origin: datum + portréty** | Velké datum, místo (`muted`), max. 3 portréty 3:4 jako koláž; popisek jen u osoby, kterou hlas jmenuje | Datum spring y 60 → 0; portrét naskočí s cvaknutím (opacity + scale 1,08 → 1, 0,14 s); bez fotky zástupný rámeček s iniciálami v blackletteru |
| **Titulky** | Viz kapitola 5 | — |
| **Live pill** | Zelená tečka + „Still in use“ | Pop spring |
| **Hvězda** | `mark.svg` z faviconu webu | Cover |
| **Cover** | „Nº“ + „✦ Design Archive“, karta, název v blackletteru, rozpětí | Statický snímek z HyperFrames |

---

## 4. Pohyb (GSAP v HyperFrames, 30 fps)

| Token | Web (CSS) | GSAP | Použití |
|---|---|---|---|
| `expo` | `cubic-bezier(.16,1,.3,1)` | `expo.out` (shodná křivka easeOutExpo) | Nástupy karet, textu |
| `pill` | `cubic-bezier(.22,.61,.36,1)` | `power2.out` (easeOutCubic) | Pravítko, posuny |
| `spring` | `linear(…)` s překmitem 1,12 | vlastní funkce ze stejných bodů (`scenes.mjs → SPRING_STOPS`) | Dosednutí názvu, tagů, data v origin |
| `micro` | 160 ms | 0,08–0,13 s | Barva slov titulků, fade skupin |

**Přechody (jen tyto):**
1. **Hard cut** mezi kapitolami (i intro → ident). Svislé pravítko ani wipe s pravítkem se už nepoužívají.
2. **Invert flip** (0,3 s fade do světlého rámu a zpět): sekce Contrast.
3. **Card lift**: odhalení remaku.

**Kamera:** hook driftuje +3,5 %. Punch-in (+3,5–5 %) jako hard cut na zvýrazněné slovo. Žádné „dýchající“ smyčky.

**Pravidla HyperFrames:** `fromTo` místo `from`, žádný CSS `transform` na animovaných prvcích, počáteční skrytí v CSS (ne `tl.set` v čase 0), žádné `Math.random`/`Date.now`.

---

## 5. Titulky (vypálené, anglicky) — CC komponenta z Figmy

| Vlastnost | Hodnota (Figma, Workplace 1229:61) |
|---|---|
| Box | bílý `#FFF`, padding 1,07 × 12,627 px, radius 2,14 px, šířka podle textu, vystředěný |
| Text | Inter SemiBold (600) **57,306 px**, tracking **−1,7192 px** (−0,03em), černý, jeden řádek |
| Pozice | horní hrana **y 1564** (mimo obecné pásmo HyperFrames, záměrně podle Figmy) |
| Skupiny | 3–5 slov, max. ~30 znaků; šířka měřená fontem, delší řádek se zmenší pod 1000 px |
| Slova | šedá `#808080` (kontrast 3,9:1) → černá v okamžiku vyslovení (lze vypnout: `captions.karaoke: false`) |
| **Zvýraznění** | `*slovo*` → stejný Inter, jen silnější řez **ExtraBold 800** (zbytek řádku SemiBold 600). Bez boxu, bez jiného písma, rozsvítí se jako ostatní slova |
| Animace | nástup 0,16 s (opacity + y 10 → 0, `expo.out`), konec 0,08 s |
| Výjimky | Intro a ident bez titulků. Poslední věta zůstává přes závěrečnou montáž až do střihu, bez fade |

### 5.1 Intro (Figma 1226:13)

Logo Design Archive („Design“ Inter + „Archive“ blackletter, 697 × 257 px) na černé, vystředěné. Pohyb z Figmy: posun **+924 px → 0** za **1,4476 s** (72,381 % ze 2 s) s exportovanou `linear()` křivkou, pak drží. Doplněno: písmena „Design“ se staggerem 35 ms, „Archive“ vyjede o 34 px se staggerem 50 ms; cvaknutí z webu při dosednutí. Pozice ve videu: po hooku (výchozí) nebo na začátku.

### 5.2 Obrázky (Figma 1229:65)

Koláž v bezpečné ploše, 6 pozic (x, y, w × h): (389, 706, 209 × 118) · (482, 1011, 419 × 236) · (179, 1037, 419 × 236) · (549, 648, 352 × 447) · (206, 882, 393 × 173) · (343, 789, 118 × 209). Ostré rohy, vrstvení podle Figmy. Každé přepnutí = cvaknutí z webu + nástup 0,14 s (opacity, scale 1,08 → 1).

### 5.3 Konec: montáž a tvrdý střih (podle reference `ref1`)

Bez závěrečné karty, loga, „Next“ i výzvy k akci.

| | Pravidlo |
|---|---|
| **Montáž** | Práce ve stylu, střih ~1,5 s zrychlující k ~1 s (Quick bez hlasu: 0,6 / 0,55 / 0,5 s) |
| **Záběry** | `bleed` přes celý rám (9:16) · `fit` na šířku na černé · `pair` dvě práce pod sebou · `slot` / `small` jedna práce na černé |
| **Pohyb** | Tvrdý střih, práce dosedne 1,04 → 1 (`expo.out` 0,5 s). Contrast do montáže střihem, ne stmívačkou |
| **Zvuk** | Každý střih = cvaknutí z webu. Hudba jde až do střihu (fade-out 0,25 s) |
| **Text** | Poslední věta hlasu (plná verze) jde přes montáž. Titulek zůstává do střihu |
| **Konec** | Poslední záběr montáže drží 0,6 s po posledním slově, pak 0,27 s (8 snímků) jedna práce na černé a střih |
| **Smyčka** | Ta poslední práce je ve stejném slotu jako první obrázek hooku, takže konec plynule navazuje na snímek 0 |

## 6. Zvuk

| Prvek | Soubor | Úroveň (data-volume) | Kdy |
|---|---|---|---|
| Voiceover | `vo.mp3` (hlas A nebo C) | 1.0 | Hodiny celého videa |
| `tick` (2 takes) | `template/assets/sfx/tick*.mp3` | 0,08–0,22 | Pravítko: dekády (max. 4, ≥ 90 ms od sebe), nová kapitola |
| `thump` (2) | `thump*.mp3` | 0,35–0,5 | Dosednutí názvu, invert flip, další styl |
| `pop` (2) | `pop*.mp3` | 0,12–0,16 | Tagy, pravidla, live pill |
| `swish` (2) | `swish*.mp3` | 0,22–0,26 | Remake |
| **`click` (z webu)** | `click-norm.mp3` (originál `click.mp3` z kódu chilldesign.net, hlasitostně srovnaný) | 0,32–0,42 | **Každé přepnutí obrázku**, dosednutí loga v intru |
| Hudba | `audio/music.mp3` (volitelně) | 0,12 pod hlasem → 0,32 po konci hlasu | Ducking automaticky |
| **Master** | — | **−14 LUFS**, true peak ≤ −1 dBTP | Dvouprůchodový loudnorm při exportu |

Každý efekt dopadá snímek po obrazu; takes se střídají, aby se zvuk neopakoval.

---

## 7. Obsahová pravidla v designu

- Klasifikace: **M** Movement · **S** Style · **A** Aesthetic · **T** Trend · **C** Craft. Jen v datech a plánu, **nikdy jako ikonka v obraze**.
- **Nikdy v obraze:** ikonky třídy (M, „M Movement“), svislé pravítko, štítky série „✦ Design Archive Nº“, navigace epizod, zdroje.
- Časová osa: rozpětí; jeden rok jen u doložené události.
- Zdroj u každé historické reference (v popisku příspěvku); když vzorek používá jiný font než historický originál, řekneme to („type shown: Archivo“).
- Remake: fiktivní týmy a značky, pokud klient neschválí jinak.
- Vypravěč bez první osoby (hlas není tvůj).

---

## 8. Soubory a pojmenování

`DA-<id>_voice-<A|C>.mp4`, `DA-<id>_cover.png/.jpg`, `DA-<id>_voice-<X>.srt` a `.report.json` v `production/episodes/<id>/out/`.

## 9. Co ještě chybí

| # | Podklad | Proč |
|---|---|---|
| 1 | Hvězda ve vektoru v plném rozlišení (pokud existuje jiná než favicon) | Teď používám path z faviconu (vektor, funguje) |
| 2 | Instagram handle a profilovka | Bio, cover |
| 3 | Které tvoje práce smím ukazovat nebo remakovat (práva klientů) | Remake |
| 4 | Preferovaný hudební směr (2–3 reference) | Podkres série |
