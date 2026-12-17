# Nová série: užitečné weby pro grafiky (pracovní název Open Tabs)

> **Stav:** první díl vyrobený · 17. 12. 2026 · název série čeká na tvůj výběr a logo.

## 1. Formát

- **Obsah dílu:** 3 užitečné weby pro grafiky.
- **Délka:** ~40–45 s, angličtina, hlas A (Weston Doyle King).
- **Vizuál:** stejný rám jako Design Archive, tedy černá, Inter a IBM Plex Sans, titulky z Figmy, cvaknutí z webu při každém přepnutí obrazu a konec montáží s tvrdým střihem.
- **Nikdy v obraze:** štítky série, ikonky ani zdroje.
- **Struktura:**

| Scéna | Obsah | Pohyb |
|---|---|---|
| Hook (~3,5 s) | Tři náhledy webů naskočí s cvaknutím | Koláž; snímek 0 = první karta (náhled ve feedu) |
| Intro (2 s) | Logo série (zatím text „Open Tabs“) | Pohyb z Figmy jako u Design Archive |
| Web 1–3 (~10–13 s každý) | „1 / 3“ + adresa, název webu, karta prohlížeče se záběry | Scroll stránky pod lepící hlavičkou; kurzor dojede na tlačítko a klikne; střih na nový stav a přiblížení kamery |
| Finale (~4 s) | Mobilní verze tří webů přes celý rám, poslední věta | Montáž, 8 snímků první karty hooku → smyčka |

Výroba je druhý formát ve stejné pipeline (`episode.json → "format": "sites"`, scény v `production/tools/lib/sites.mjs`). Popis je v `production/README.md`.

## 2. Návrhy názvu série

| Název | Proč | Riziko |
|---|---|---|
| **Open Tabs** (doporučuji) | Weby, které stojí za to mít otevřené v záložce. Krátké, zapamatovatelné, motiv záložky prohlížeče se hodí na logo i animaci intra. | Na Substacku existuje občasný přehled zdrojů „Open Tabs“ (creativeunfold); instagramovou sérii jsem nenašel. |
| **Bookmarked** | Kurátorský tón („tohle si ulož“), sedí na formát. | Hodně obecné slovo, častý titulek článků. |
| **Tab Index** | Sourozenec Design Archive: archiv = minulost, index = nástroje dneška. | Méně hravé, „Index“ připomíná pracovní název Style Index. |
| **Saved for Later** | Naráží na ukládání příspěvků na Instagramu. | Delší, hůř se z něj dělá logo. |

Rychlá kontrola kolizí byla jen přes webové vyhledávání, ne na Instagramu. Před finálním rozhodnutím ověř handle a hashtag přímo v aplikaci.

## 3. Scénář dílu 001 (hlas A, 41,7 s)

| Scéna | Text |
|---|---|
| Hook | Three free websites every designer should keep *open.* |
| 1 | One: Logosystem. Over sixteen hundred curated logos, and you can filter them by style, shape or *color.* Bonus: its free tool, Sequence, turns your images into a looping video. |
| 2 | Two: DesignBookmark. Almost three thousand design tools in one place, sorted into fifty-nine categories. Filter by *free,* freemium or paid. |
| 3 | Three: svgl. Brand logos as clean SVGs. Search, then copy the code or download light and dark versions. Just check each brand’s *guidelines* first. |
| Finale | Three tabs. Zero excuses for a blank canvas. |

- **Výslovnost:** „svgl“ jako S‑V‑G‑L (IPA), „DesignBookmark“ jako dvě slova.
- **Kredity:** 582 znaků, 118 kreditů.

## 4. Fakta (ověřeno přímo na webech 17. 12. 2026)

| Web | Údaj ve videu | Zdroj na webu |
|---|---|---|
| [logosystem.co](https://logosystem.co/) | 1 600+ kurátorovaných log, filtr podle stylu, tvaru a barvy, zdarma | Titulek a text úvodní stránky („free logo inspiration library — 1,600+ … filter by color, style, shape and industry“) |
| [logosystem.co/sequence](https://logosystem.co/sequence) | Sequence je zdarma, z obrázků dělá smyčkové video | „free online tool … turns images into a motion video … Every motion preset loops seamlessly“ |
| [designbookmark.com](https://designbookmark.com/) | Skoro 3 000 nástrojů, 59 kategorií, filtr Free / Freemium / Paid | „free directory of 2,939 design tools … across 59 categories“, filtr ceny |
| [svgl.app](https://svgl.app/) | Loga značek v SVG, kopírování jako kód, stažení světlé a tmavé verze, ověřit svolení značky | Tlačítka „Copy SVG … React TSX / JSX“, „Download Light & Dark variants“, upozornění „Permission must be obtained before using a logo“ |

- **Čísla se mění:** weby přidávají položky průběžně. Před publikací je zkontroluj, případně uprav text (např. „over sixteen hundred“).
- **Záběry:** vznikly v Chromu (Playwright) 17. 12. 2026, okno 1200 × 1200 a mobil 390 px. Jsou to snímky veřejných stránek pro komentář a doporučení. Loga značek, která se na nich objevují, patří jejich vlastníkům.
