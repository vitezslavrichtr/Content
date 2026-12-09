# Audit vizuální identity — chilldesign.net

> **Zdroj dat:** živý web `https://chilldesign.net`, staženo 9. 12. 2026. Hodnoty níže jsou přečtené přímo z CSS a HTML webu (design tokeny v `:root`, `@keyframes`, transitions), ne odhadnuté z obrázků. Screenshoty jsou ve složce [`assets/web-audit/`](assets/web-audit/).
>
> CSS odkazuje na soubor `DESIGN-SYSTEM.md` („Tokens (see DESIGN-SYSTEM.md)“), který není veřejně dostupný (404). Pokud ho máš, pošli mi ho — bude to přesnější zdroj pravdy než tento audit.

---

## 1. Celkový charakter

Web stojí na jednom silném kontrastu:

| Vrstva | Charakter |
|---|---|
| **Rám (UI webu)** | Tichý, monochromatický, galerijní. Černá na bílé, šedé odstíny, jemné linky, skleněné (blur) prvky, hodně bílého prostoru. Typografie je střízlivá (Inter, IBM Plex Sans). |
| **Obsah (tvoje práce)** | Hlasitý: esport a sport, červeno-černé kompozice, výrazná display typografie, fotky hráčů, textury, kontrast. |
| **Podpis** | Gotické písmo (blackletter) *Manufacturing Consent* — jen pro tvé jméno v patičce a pro názvy case studies. Jediný „ornamentální“ hlas v jinak strohém rámu. |

Klíčový princip je zapsaný přímo v komentáři CSS u indikátoru dostupnosti:

> *„Availability: the page's one colour, a faint green tint and one green dot, for the one thing that is live.“*

To znamená, že **rám nemá vlastní barvu. Barvu dostává jen to, co je „živé“** (dostupnost) **a samotná práce.** Tenhle princip přebírám jako základ celého Instagram systému.

Screenshoty: [About](assets/web-audit/01-about-desktop.png) · [Design grid](assets/web-audit/02-design-grid.png) · [Invert](assets/web-audit/03-invert-mode.png) · [Case study](assets/web-audit/04-case-study-title.png) · [Ruler jako oddělovač](assets/web-audit/05-case-study-ruler-divider.png) · [Archive](assets/web-audit/06-archive.png) · [Mobil](assets/web-audit/07-about-mobile.png)

---

## 2. Barvy (přesné hodnoty z `:root`)

### Rám — monochrom

| Token | Hodnota | Použití na webu |
|---|---|---|
| `--ink` | `#000000` | Hlavní text, blackletter, střed pravítka |
| `--surface` | `#FFFFFF` | Pozadí |
| `--ink-raised` | `#333333` | Tmavé „zvednuté“ karty (mapa, tooltip s datem), hover tlačítek |
| `--ink-muted` | `#767676` | Sekundární text |
| `--ink-soft` | `#656565` | Neaktivní položky menu |
| `--ink-body` | `#6C6A6A` | Odstavce |
| `--tick` | `#9A9A9A` | Čárky pravítka, tečkované podtržení |
| `--pill` | `#E8E8E8` | Pozadí pilulek / tagů |
| `--marker` / `--marker-active` | `#E6E6E6` / `#D4D4D4` | Písmenkové badge kategorií |
| `--glass` | `rgba(165,165,165,.2)` + `backdrop-filter: blur(10px)` | Tagy, menu |
| `--button-glass` | `rgba(205,205,205,.5)` + blur 17.8px | Kruhová tlačítka (zavřít, invert, šipky) |
| `--hairline` | `rgba(204,201,201,.5)` | Tenké okraje (0.22–0.44 px) |
| `--card-edge` | `rgba(0,0,0,.04)` | Okraj karet |

### Funkční akcenty — jen pro „živé“ věci

| Hodnota | Použití | V invert (černém) režimu se zobrazí |
|---|---|---|
| `#12A012` (+ tint `rgba(18,160,18,.1)`) | Zelená tečka a podbarvení „Currently available“ | **stále zelená** (v CSS zapsaná předinvertovaně jako `#ED5FED`) |
| `#E5362D` (`--pin`) | Špendlík na mapě (Litoměřice) | **stále červená** (v CSS `#1AC9D2`) |
| `#F4C3BF` | Výplň okresu na mapě | stále světle růžová (v CSS `#0B3C40`) |
| `#8DB5FF` | Focus outline (přístupnost) | — |

**Jak funguje černý režim** *(opraveno 9. 12.: v první verzi auditu jsem chybně uvedl, že se akcenty mění na magentu a tyrkys)*: tlačítko ◐ nastaví `html[data-invert] { filter: invert(1) }`. Celá stránka se matematicky invertuje: pozadí `#FFF` → **`#000`**, černý text → bílý, každá šedá → její inverze. Obrázky prací (`.art`, `.media-file`) dostanou druhý `invert(1)`, takže zůstanou v původních barvách. Akcenty jsou v CSS zapsané předinvertovaně (`#ED5FED`, `#1AC9D2`), aby **po inverzi vyšly zase zelená a červená.** Stín se inverzí mění v jemnou světlou záři. Volba se ukládá do `localStorage`.

→ Design Archive používá právě tento černý režim jako rám (tokeny v [`system/DESIGN-SYSTEM.md`](../system/DESIGN-SYSTEM.md)).

---

## 3. Typografie

Fonty se načítají z Google Fonts (licence OFL → volně použitelné i ve videu):

| Font | Řezy | Role na webu |
|---|---|---|
| **Inter** (variabilní `opsz 14–32`) | 400, 500, 600 | Hlavní text, nadpisy sekcí, statement, UI |
| **IBM Plex Sans** | 400, 500 | Navigace, tagy, metadata (datumy, kategorie, nástroje) |
| **Manufacturing Consent** (blackletter) | 400 | Velké jméno v patičce, názvy case studies. Podporuje českou diakritiku (ě, í ve „Vítězslav“). |

### Typografická hierarchie (z CSS)

| Úroveň | Font | Velikost | Proklad | Tracking |
|---|---|---|---|---|
| Název case study | Manufacturing Consent 400 | `clamp(56px, 7vw, 104px)` | 80 % | −2 px |
| Velké logo / jméno | Manufacturing Consent 400 | přes celou šířku (SVG) | — | — |
| Statement (About) | Inter 500 | `clamp(26px, 3.1vw, 40px)`, mobil 26 px | 1.16 | −0.022em |
| Nadpis sekce | Inter 500 | 20 px | normal | — |
| Text / seznamy | Inter 400–500 | 16 px | 1.4 | — |
| Tagy, navigace, meta | IBM Plex Sans 400 | 14 px | normal | — |
| Badge kategorie | Inter 600 | 11 px | — | — |
| Plakátové „art“ karty | Inter 600 | relativně (cqmin) | 0.86 | −0.06em / −0.045em; verzálky +0.08em |

Pozorování: typografie je úsporná — **váhy 400/500/600, žádný bold 700+**, negativní tracking u větších velikostí, verzálky jen výjimečně.

---

## 4. Tvary, linky, komponenty

| Komponenta | Popis | Hodnoty |
|---|---|---|
| **Pravítko (ruler)** — signaturní prvek | Horizontální řada čárek se silnější svislou čárou uprostřed. Funguje jako navigace, kterou lze táhnout (scrubber), jako loader i jako oddělovač sekcí. | Čárka 1 px široká, 8 px vysoká, rozestup 13 px, barva `#9A9A9A`; středový ukazatel 1 × 24 px `#000`; jako oddělovač s opacitou 55 % |
| **Pilulka aktivní položky** | Šedá pilulka za aktivní položkou menu (About / Design / Archive) | `#E8E8E8`, plně zaoblená |
| **Písmenkové badge** | Kategorie práce mají písmeno ve čtverečku: C (Case studies), E (Esports), S (Sports), M (Social Media), T (Thumbnails), P (Posters), A (Apparel). Badge je i v rohu každé karty v gridu. | 16–24 px, radius 5–8 px |
| **Tagy** | Skleněné obdélníčky s malým zaoblením | Plex 14 px, padding 4×8, radius 4–5 px |
| **Karty prací** | Masonry grid 4 sloupce, max. šířka 1440 px | radius **24 px**, okraj 1 px `rgba(0,0,0,.04)`, stín na hover `0 12px 31px rgba(0,0,0,.12)` |
| **Kruhová tlačítka** | Zavřít, invert, šipky — sklo s blurem | 32 px, hover `#333` |
| **Meta mřížka case study** | Year / Client / Role / Type / Tools ve dvou sloupcích | Inter: label černý, hodnota šedá |
| **Tmavá mapová karta** | Mapa ČR, červený špendlík, souřadnice | `#333`, radius 16 px |
| **Tečkované podtržení** | „Czech Republic“ v textu = interaktivní pojem (tooltip s mapou) | tečkované, `#9A9A9A`, offset 0.16em |
| **Ikony** | Minimum ikon; jen funkční (◐ invert, ×, šipky ↗) | — |
| **Logo / značka** *(doplněno 9. 12.)* | Čtyřcípá hvězda s konkávními stranami (`favicon.svg`), černá; při `prefers-color-scheme: dark` bílá. Kopie: [`assets/brand/chilldesign-mark.svg`](assets/brand/chilldesign-mark.svg). Název v manifestu: „Chill Design“ | viewBox 68 × 68 |

---

## 5. Animace a interakce (z `transition` a `@keyframes`)

### Easing křivky (tokeny)

| Token | Hodnota | Charakter |
|---|---|---|
| `--ease-out-expo` | `cubic-bezier(.16, 1, .3, 1)` | Rychlý start, dlouhé měkké dojetí. Hlavní křivka webu. |
| `--ease-spring` | `linear(...)` s překmitem na ~1.12 kolem 31 % a dosednutím | Pružina, použitá na pohyb pravítka a karet |
| `--ease-pill` | `cubic-bezier(.22, .61, .36, 1)` | Klidnější ease-out pro posun pilulky a čárek |

### Délky

| Typ | Délka |
|---|---|
| Mikro (barva, opacity) | 160 ms |
| Transformace (posun, zvětšení) | 450 ms expo-out |
| Pružina (pravítko, zdvih karty) | 650 ms spring |
| Nájezd karet do gridu | 1.5–1.8 s expo-out, zpoždění `0.15 s + dávka × 0.06 s` (stagger) |
| Loader | Pravítko „tiká“ o jednu čárku (13 px) každých 0.6 s, po 4 s zmizí (fade 0.3 s) |
| Invert | Fade 0.3 s |

### Mikrointerakce

- Hover karty: `scale(1.015)` + stín se zjeví; stisk: `scale(.97)`.
- „Art“ karty mají smyčkové animace: rotace, pulz, přepínač, posun odstínu, pohupování, kymácení, drift (2–6 s, `alternate`).
- Otevření projektu: rozmazané bílé pozadí (`blur 20px` → 0) za 450 ms.

---

## 6. Co z toho plyne pro Instagram

1. **Rám = web.** Černý rám (invert režim webu, rozhodnuto 9. 12.; bílý jen pro „invert flip“), Inter + Plex, pravítko, pilulky, badge a karty s radiusem. Přenáším 1:1, jen přeškálované pro telefon.
2. **Barva = obsah.** Rám nikdy nepřebírá barvy probíraného stylu. Barvu má jen „vzorek“ stylu, plus zelená tečka pro jednu věc, která je „živá“.
3. **Blackletter = podpis.** Jako na webu: jen pro název stylu (titulní karta, cover) a závěrečné jméno. Nikdy pro běžný text.
4. **Pravítko = časová osa designu.** Nejsilnější prvek, který web má a Instagram ho může rozvinout: pravítko se roztočí a zastaví na roce vzniku stylu.
5. **Pohyb = webové křivky.** Expo-out, spring a pill easing se stejnými délkami, aby videa „hýbala“ stejně jako web.

### Přepočet velikostí pro video

Reels 1080 px na šířku se na telefonu zobrazí zhruba na 390 bodech šířky. **1 CSS px na mobilu ≈ 2,77 px ve videu.** Proto beru mobilní velikosti webu × 2,77:

| Na webu (mobil) | Ve videu 1080×1920 |
|---|---|
| Tag 14 px | ~39 px |
| Text 16 px | ~44 px |
| Statement 26 px | ~72 px |
| Radius karty 24 px | ~66 px |
| Rozestup čárek pravítka 13 px / čárka 1 px / výška 8 px | 36 px / 3 px / 22 px |
| Středový ukazatel 24 px | ~66 px |
