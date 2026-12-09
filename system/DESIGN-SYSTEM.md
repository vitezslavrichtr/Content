# DESIGN-SYSTEM.md — Style Index (návrh v0.1)

> **Stav:** návrh · 9. 12. 2026 · jediný zdroj pravdy pro všechny šablony série (Figma, After Effects, Premiere, covery).
> **Zdroj hodnot:** CSS tokeny webu chilldesign.net (viz [audit](../strategie/02-audit-vizualni-identity-webu.md)), přepočtené pro telefon **× 2,77** (1 CSS px na mobilu ≈ 2,77 px ve videu 1080 px).
> **Referenční implementace:** [`creative-direction/src/system.css`](../creative-direction/src/system.css) (HTML/CSS verze tokenů a komponent, ze které jsou vyrenderované ukázky).
> Na konci je seznam podkladů, které mi ještě chybí.

---

## 1. Principy

1. **Tichý rám, hlasitý vzorek.** Rám nikdy nepřebírá barvy, písma ani efekty stylu.
2. **Archiv.** Každá epizoda je očíslovaný záznam; grid profilu = Design grid webu.
3. **Pravítko nelže.** Rozpětí místo vymyšlených let, klasifikace M/S/A/T/C, zdroje na obrazovce.
4. **Pohyb jako web.** Jen křivky a délky z CSS webu.

---

## 2. Tokeny

### 2.1 Barvy

| Token | Light (výchozí) | Invert | Použití |
|---|---|---|---|
| `ink` | `#000000` | `#FFFFFF` | Text, blackletter, střed pravítka |
| `surface` | `#FFFFFF` | `#000000` | Pozadí rámu |
| `ink-raised` | `#333333` | `#1D1D1D` | Tooltip, mapová karta |
| `ink-muted` | `#767676` | `#8A8A8A` | Hodnoty v meta mřížce, budoucí slova v titulcích |
| `ink-soft` | `#656565` | `#9A9A9A` | Neaktivní položky navigace |
| `tick` | `#9A9A9A` | `#5C5C5C` | Čárky pravítka, tečkované podtržení |
| `pill` | `#E8E8E8` | `#1F1F1F` | Aktivní pilulka, rozpětí na časové ose |
| `marker` | `#E6E6E6` | `#222222` | Badge M/S/A/T/C |
| `glass` | `rgba(165,165,165,.20)` | `rgba(120,120,120,.28)` | Tagy |
| `button-glass` | `rgba(205,205,205,.50)` + blur 18 px | `rgba(60,60,60,.60)` | Kruhová tlačítka |
| `hairline` | `rgba(204,201,201,.50)` | `rgba(80,80,80,.60)` | Okraje |
| `card-edge` | `rgba(0,0,0,.04)` | `rgba(255,255,255,.06)` | Okraj karet |
| `live` | `#12A012` (tint `rgba(18,160,18,.10)`) | `#ED5FED` | **Jen** „Still in use“ |
| `pin` | `#E5362D` | `#1AC9D2` | **Jen** špendlík na mapě |

Barvy stylu (3–5 swatchů na epizodu) **jen uvnitř karty vzorku** a jako swatch tagy s hex kódem.

### 2.2 Typografie

| Úroveň | Font | Velikost | Proklad | Tracking | Použití |
|---|---|---|---|---|---|
| `t1-title` | Manufacturing Consent 400 | 160–220 px (ident 190, cover 158–190) | 0.80–0.84 | −0.015em | Název stylu, podpis „Chill Design“ |
| `t2-statement` | Inter 600 | 84 px | 1.08 | −0.026em | Hook, velké výroky |
| `t3-caption` | Inter 600 | 60 px | 1.18 | −0.012em | Titulky (max. 2 řádky, šířka 860 px) |
| `t-meta-l` | Inter 500 | 44 px | 1.25 | 0 | Label v meta mřížce |
| `t-meta-v` | Inter 400 | 44 px | 1.30 | 0 | Hodnota v meta mřížce |
| `t4-label` | IBM Plex Sans 400/500 | 36–40 px | 1.1 | 0 | Tagy, Nº, navigace |
| `t-nav` | Inter 500 | 39 px | 1 | 0 | Navigace epizod |
| `t-badge` | Inter 600 | 30 px | 1 | 0 | Písmeno v badge |
| `t5-micro` | IBM Plex Sans 400 | 29 px | 1.3 | 0 | Zdroje, roky na pravítku (minimum) |

Fonty: Google Fonts (open-source licence). Licenci Manufacturing Consent ověřím v jeho OFL.txt před produkcí.

### 2.3 Rozměry a rozvržení (1080 × 1920)

| Token | Hodnota |
|---|---|
| Okraj stran `m` | 64 px |
| Radius karty | 66 px (web 24) · mapová karta 44 px (web 16) |
| Radius tagu | 14 px (web 5) · badge 14 px · rohový badge karty 22 px (web 8) |
| Stín „lift“ | `0 33px 86px rgba(0,0,0,.14)` (web `0 12px 31px rgba(0,0,0,.12)`) |
| Pravítko epizody | y = 236; čárky 3 × 22 px po 36 px; střed 3 × 66 px |
| Navigace epizod | y = 330 |
| Řada badge / počítadlo | y = 430 |
| Karta vzorku (stage) | x 64–1016, y 520–1120/1200 |
| Titulky | y ≈ 1300 (max. 2 řádky) |
| Řádek zdroje | y ≈ 1450–1470 |
| **Bezpečná zóna (odhad)** | x 64–1016 pro y 236–1100; x 64–940 pro y 1100–1480. Pod y 1480 nic podstatného |
| Cover — výřez gridu 3:4 | y 240–1680 (1080 × 1440) |

---

## 3. Komponenty

| Komponenta | Specifikace | Chování |
|---|---|---|
| **Pravítko epizody** | Řada čárek, maska do ztracena na krajích (18 % / 82 %), středový ukazatel | Při přechodu kapitol posun o 1 čárku (pill, 13 sn.) |
| **Časová osa (year ruler)** | 1 čárka = 1 rok (24 px); 5 let vyšší (34 px), dekády 48 px + rok v Plex 29 px; rozpětí jako pilulka `pill` 30 px; nad ní label rozpětí | Ident: projede od 1900 a pružně dosedne (spring 0,7 s); rozpětí se roztáhne (expo, 0,45 s) |
| **Navigace epizod** | Předchozí / **aktuální v pilulce** / další (55 % opacity) | Statická v kapitole |
| **Badge** | Čtverec 50 px s písmenem M/S/A/T/C + label (Movement / Style / Aesthetic / Trend / Craft) | Pop: spring, scale 0,6 → 1 |
| **Tag** | Sklo, Plex 39 px, padding 11 × 22 | Pop se staggerem 2 snímky |
| **Počítadlo** | Pilulka `ink` s „1 / 3“ + název znaku v Interu 600 | Změna čísla = hard cut |
| **Live pill** | Zelená tečka 20 px + „Still in use“ na tintu | Jen v sekci Today |
| **Karta vzorku** | Radius 66, okraj `card-edge`, varianta *lift* se stínem; rohový badge vlevo dole | Nájezd jako na webu: z translateY +300–500 px a scale 1,5 → 1, expo, 45–54 sn. |
| **Mapová karta** | `#333`, radius 44, tečkový rastr, špendlíky `pin` 34 px s halem, popisky Inter + souřadnice Plex | Špendlíky pop se staggerem |
| **Meta mřížka** | 2 sloupce: label (Inter 500, `ink`) / hodnota (Inter 400, `ink-muted`). Pole: Era, Origin, Key figures, Type, Roots | Řádky najíždějí po 2 snímcích |
| **Tooltip** | `ink-raised`, Plex 34 px, radius 14, šipka 22 px | Fade + 12 px posun, 8 sn. |
| **Pojem** | Tečkované podtržení `tick` 5 px, offset 0,16em | Podtržení se „dokreslí“ za 6 sn. |
| **Titulky** | Inter 600 60 px; vyslovená slova `ink`, budoucí `tick` / `ink-muted` | Slovo po slově podle časů z Magnific |
| **Řádek zdroje** | „Ref — Autor, *Dílo*, rok“ v Plex 29 px `ink-muted` | Statický |
| **Kruhové tlačítko** | 104 px, `button-glass` + blur | „vs“, šipky |
| **Cover** | Nº vlevo, „✦ Style Index“ vpravo (y 262); karta y 340–1220; název y 1262; badge + rozpětí y 1590 | Vždy světlý |
| **End card** | Pravítko k dalšímu dílu, „Next“ + název, hvězda 84 px, „Chill Design“ v blackletteru 232 px, tagy kontaktů | — |
| **Značka (hvězda)** | [`chilldesign-mark.svg`](../strategie/assets/brand/chilldesign-mark.svg), `ink` | Avatar, podpis série, end card |

---

## 4. Pohyb

### 4.1 Křivky (z CSS webu)

| Token | CSS | After Effects (2 keyframy, 1D vlastnost) |
|---|---|---|
| `expo-out` | `cubic-bezier(.16, 1, .3, 1)` | Out: influence 16 %, rychlost ≈ 6,25× průměr · In: influence 70 %, rychlost 0 |
| `pill` | `cubic-bezier(.22, .61, .36, 1)` | Out: influence 22 %, rychlost ≈ 2,8× průměr · In: influence 64 %, rychlost 0 |
| `spring` | `linear(0, … 1.12 @ ~30 %, 0.986 @ 60 %, 1)` | Keyframy 0 → 112 % (30 %) → 98,6 % (60 %) → 100 % |

(Plugin Flow umí vložit `cubic-bezier` přímo.)

### 4.2 Délky (30 fps)

| Token | ms | Snímky |
|---|---|---|
| `micro` | 160 | 5 |
| `move` | 450 | 13–14 |
| `spring` | 650 | 20 |
| `card-in` | 1 500–1 800 | 45–54 |
| `stagger` | 60–67 | 2 |
| `invert` | 300 | 9 |

### 4.3 Přechody (jen tyto čtyři)

Ruler wipe (mezi kapitolami) · Card lift (do detailu) · Invert flip (zvrat) · Hard cut na slovo (rytmus).

### 4.4 Kamera

Kontinuální drift +2–4 % za záběr; punch-in +6–15 % jako hard cut na důrazné slovo; nikdy statický záběr přes 3 s.

---

## 5. Zvuk

| Token | Soubor (kit v0) | Mix (vůči VO) |
|---|---|---|
| `tick` | [`tick-b.mp3`](../creative-direction/sound/tick-b.mp3) (oříznout na 0,16 s) | −12 až −21 dB, klesající |
| `thump` | [`thump-a.mp3`](../creative-direction/sound/thump-a.mp3) | −2 dB |
| `pop` | [`pop-b.mp3`](../creative-direction/sound/pop-b.mp3) | −20 až −24 dB |
| `swish` | [`swish-b.mp3`](../creative-direction/sound/swish-b.mp3) | −14 dB |
| Hudební podkres | (fáze 2, Lyria) minimal electronic 100–115 BPM | −18 až −22 dB, auto-ducking |
| Master | — | −14 LUFS integrovaně, true peak −1 dBTP |

---

## 6. Obsahová pravidla v designu

- **Klasifikace:** M Movement · S Style · A Aesthetic · T Trend · C Craft (definice ve [strategii, sekce 3.3](../strategie/01-strategie-faze-1.md)).
- **Časová osa:** rozpětí; jeden rok jen u doložené události.
- **Zdroj:** u každé historické reference.
- **Číslování:** Nº 001… podle pořadí publikace.
- **Remake:** fiktivní týmy a značky, pokud klient výslovně neschválí použití.

---

## 7. Soubory a pojmenování

`SI_<Nº>_<styl>_<asset>_v<verze>`, např. `SI_002_swiss_cover_v03.psd`. Texty v repozitáři (`epizody/002-swiss-style/`), velké soubory v Creative Cloud / Drive.

---

## 8. Co mi ještě chybí (konkrétní podklady)

| # | Podklad | Proč | Nutné? |
|---|---|---|---|
| 1 | **Originál DESIGN-SYSTEM.md webu** (pokud existuje), nebo **Figma soubor webu** | Přesné tokeny a pojmenování 1:1; teď vycházím z CSS | Doporučené |
| 2 | **Hvězda ve vektoru v plném rozlišení** + případné varianty loga / wordmarku (AI/SVG) | Teď mám jen favicon 68 px viewBox | Ano |
| 3 | **Podpis na end cardu:** „Chill Design“, „Chilldesign“, nebo „Vítězslav Richtr“ (jako v patičce webu)? | Jednotné jméno značky | Ano |
| 4 | **Instagram handle a profilovka** | Cover, end card, bio | Ano |
| 5 | **Které tvoje práce smím ukazovat nebo remakovat** (klientská práva: SINNERS, GMG Hockey, Fortuna…) | Remake a odkazy na portfolio | Ano |
| 6 | **Verze AE / Premiere**, máš Flow nebo Overlord? | Kompatibilita šablon | Ano |
| 7 | Preferovaný hudební směr (2–3 reference) | Podkres série | Volitelné |
| 8 | Případné zakázané styly / témata | Backlog | Volitelné |

*Pozn.: design system lze později převést i do Figmy (proměnné + komponenty) nebo jako samostatný „Design System“ artefakt; tento soubor zůstane zdrojem pravdy.*
