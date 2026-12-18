# Nová série: Websites You Should Know

> **Stav:** první díl vyrobený · 17. 12. 2026 · název série vybraný: **Websites You Should Know** (video jím začíná).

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

## 3. Scénář dílu 001 (hlas A, 31 s, verze 2)

| Scéna | Text | Přednes |
|---|---|---|
| Hook | Websites you should *know.* | [excited] |
| 1 | Logosystem is a library of sixteen hundred hand-picked logos you can filter by style, shape and *color.* Plus a free tool that turns your images into looping videos. | [upbeat], [impressed] |
| 2 | DesignBookmark is a directory of almost three thousand design tools in fifty-nine categories. | [upbeat] |
| 3 | Are you always looking for brand logos in high quality? There’s svgl, a library of brand logos as clean SVGs. Search, copy the code, or grab light and dark *versions.* | [curious], [upbeat] |
| Konec | Comment *websites* and get all the links in your DMs. | [warm, inviting] |

- **Pravidla:** bez číslování ve větách („One:“), bez adres webů v obraze i v hlase. Odkazy dostanou lidé do DM po komentáři „websites“, což zvyšuje engagement.
- **Hlas:** ElevenLabs v4, stability 0,3 a tagy přednesu, takže zní méně monotónně. 592 znaků, 120 kreditů.
- **Zvuk série:** klik myši na kliknutí kurzorem a krátký švih na střihy. Oba efekty jsou z Magnific SFX (`template/assets/sfx/mouse-click.mp3`, `whoosh.mp3`), cvaknutí z webu zůstává jen pro Design Archive.
- **Titulek série:** „Websites“ v blackletteru Manufacturing Consent a „you should know“ v Interu 600, stejně jako na coveru.

## 4. Fakta (ověřeno přímo na webech 17. 12. 2026)

| Web | Údaj ve videu | Zdroj na webu |
|---|---|---|
| [logosystem.co](https://logosystem.co/) | 1 600+ kurátorovaných log, filtr podle stylu, tvaru a barvy, zdarma | Titulek a text úvodní stránky („free logo inspiration library — 1,600+ … filter by color, style, shape and industry“) |
| [logosystem.co/sequence](https://logosystem.co/sequence) | Sequence je zdarma, z obrázků dělá smyčkové video | „free online tool … turns images into a motion video … Every motion preset loops seamlessly“ |
| [designbookmark.com](https://designbookmark.com/) | Skoro 3 000 nástrojů, 59 kategorií, filtr Free / Freemium / Paid | „free directory of 2,939 design tools … across 59 categories“, filtr ceny |
| [svgl.app](https://svgl.app/) | Loga značek v SVG, kopírování jako kód, stažení světlé a tmavé verze, ověřit svolení značky | Tlačítka „Copy SVG … React TSX / JSX“, „Download Light & Dark variants“, upozornění „Permission must be obtained before using a logo“ |

- **Čísla se mění:** weby přidávají položky průběžně. Před publikací je zkontroluj, případně uprav text (např. „over sixteen hundred“).
- **Záběry:** vznikly v Chromu (Playwright) 17. 12. 2026, okno 1200 × 1200 a mobil 390 px. Jsou to snímky veřejných stránek pro komentář a doporučení. Loga značek, která se na nich objevují, patří jejich vlastníkům.

## 5. Popisek příspěvku (vzor)

```
Websites you should know 👀

3 free sites I keep coming back to as a designer:

1. <Název>: <co umí, jedna věta s číslem>
2. <Název>: …
3. <Název>: …

Comment “Websites” and I’ll send you all the links 📩

Save this for your next project.

Voiceover: AI

#graphicdesign #designresources #designtools #<téma dílu> #designinspiration
```

- Bez adres a @označení webů: odkazy jen do DM po komentáři.
- **Max. 5 hashtagů** (aktuální limit Instagramu). Čtyři stálé, pátý podle tématu dílu (#logodesign, #typography, #colorpalette…).
- „Voiceover: AI“ v textu + štítek AI info při publikování.
