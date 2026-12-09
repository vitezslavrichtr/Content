# Creative Direction — Design Archive (v2)

> **Stav:** finální směr k odsouhlasení · 9. 12. 2026 · nahrazuje v1 (bílý rám, pracovní název; v git historii, commit 52539d3)
> **Rozhodnuto:** název **Design Archive** · **černý rám** (invert režim webu) · výroba v **HyperFrames** · **anglické vypálené titulky** · hlasy **A a C** zůstávají kandidáty · primární platforma **Instagram Reels**
> **Finální videa:** [`production/episodes/002-swiss-style-quick/out/`](../production/episodes/002-swiss-style-quick/out/) (MP4 pro hlas A i C + cover) · **výroba:** [`production/README.md`](../production/README.md) · **design system:** [`system/DESIGN-SYSTEM.md`](../system/DESIGN-SYSTEM.md)

---

## 1. Směr v jedné větě

**Každá epizoda je záznam v archivu tvého webu přepnutého do černého režimu: tichý černý rám s pravítkem, Interem, IBM Plex Sans a hvězdou z loga. V něm na necelou minutu ožije jeden barevný designový styl. Na konci ho předěláš do současnosti.**

### Principy (beze změny, jen černý rám)

| # | Princip | V praxi |
|---|---|---|
| 1 | **Archiv, ne feed** | Očíslované záznamy (Nº 001…). Mřížka profilu = Design grid webu v černém režimu. |
| 2 | **Černý rám, barevný vzorek** | Rám nikdy nepřebírá barvy ani efekty stylu; barva žije jen v kartě se vzorkem. Přesně jako web: v invert režimu se UI otočí, ale obrázky prací zůstanou barevné. |
| 3 | **Pravítko nelže** | Rozpětí místo vymyšlených let; klasifikace M/S/A/T/C jen v datech; zdroje v popisku příspěvku (obraz zůstává čistý). |
| 4 | **Ukázat, ne vyprávět** | Vzorek se staví živě přesně na slovech hlasu. |
| 5 | **Remake jako odměna** | Vrchol plné epizody je tvůj remake. |

### Proč černá a ne bílá

Tvůj web má černý režim (◐). Technicky je to `filter: invert(1)` přes celou stránku: pozadí je přesně `#000`, každá šedá je inverzí světlé a zelená a červená zůstávají zelená a červená. Design Archive používá **přesně tyto inverzní hodnoty**, takže nejde o novou identitu, ale o druhý režim té stávající. Světlý režim webu zůstává jen jako jeden záměrný zvrat (*invert flip*) v sekci Contrast.

---

## 2. Jak to vypadá: snímky z finálního MP4 (hlas A)

Snímky jsou z testovací verze `002-swiss-style-quick-test`. Obrázky v ní jsou **testovací obrázky třetích stran** ze složky `Video` (GTA VI aj.), jen na kontrolu rozvržení a pohybu. Fotky v origin zastupují portréty designérů.

| | | | |
|---|---|---|---|
| ![0 s](assets/production-stills/A_000.0s.png) | ![2,3 s](assets/production-stills/A_002.3s.png) | ![5,6 s](assets/production-stills/A_005.6s.png) | ![9,8 s](assets/production-stills/A_009.8s.png) |
| **0,0 s — snímek 0.** První obrázek a hook titulek už na obrazovce, bez štítku série. | **2,3 s — hook.** Obrázky cvakají do pozic z tvé Figmy; zvýrazněné slovo silnějším řezem Interu. | **5,6 s — intro.** Logo Design Archive přijede zprava s křivkou z Figmy. | **9,8 s — ident.** Hard cut z intra; osa dosedne na 1950s–60s; blackletter, „aka“, tagy. Bez ikonky třídy. |
| ![16,6 s](assets/production-stills/A_016.6s.png) | ![25,5 s](assets/production-stills/A_025.5s.png) | ![29,6 s](assets/production-stills/A_029.6s.png) | ![31,2 s](assets/production-stills/A_031.2s.png) |
| **16,6 s — origin.** Datum, místo a portréty, které cvakají. Jméno a roky jen u Müller-Brockmanna. | **25,5 s — anatomy 3/3.** Vrstvy vzorku se odkryjí na cue, bez zdroje v obraze. | **29,6 s — invert flip.** Světlý režim webu: „Decoration“ vs „Clarity“, bez horní lišty. | **31,2 s — finale.** Montáž a tvrdý střih; na konci 8 snímků prvního obrázku → smyčka. |

Kontrolní video s UI Instagramu (předchozí verze): `production/episodes/002-swiss-style-quick/out/DA-002-swiss-style-quick_voice-C_review-overlay.mp4` · Boardy: [bezpečná zóna Reels](../creative-direction/frames/f01-safezones.png) · [cover s výřezem 3:4](../creative-direction/frames/f02-cover-guides.png) · [mřížka profilu](../creative-direction/frames/f03-profile-grid.png)

---

## 3. Struktura epizody

Plná epizoda (~55 s) má 7 scén, Quick (~30 s) jich má 6 (bez Today). Všechny časy se počítají z hlasu.

| Scéna | Obsah | Přechod dovnitř |
|---|---|---|
| **Hook** | Koláž obrázků cvaká do pozic z Figmy, hook titulek od snímku 0, punch-in na zvýrazněném slově. Bez štítku série | — |
| **Ident** | Časová osa, název v blackletteru, „aka“, tagy (bez titulků) | Hard cut |
| **Origin** | Velké datum, místo, portréty klíčových lidí (cvaknutí). Jméno a roky jen u toho, koho hlas jmenuje | Hard cut |
| **Anatomy** | 3 pravidla, vzorek se staví po vrstvách, anotace na zvýrazněném slově | Hard cut |
| **Contrast** | Světlý režim webu, dvě karty (s čím se styl plete vs. styl) | Invert flip |
| **Today** | „Still in use“ + dnešní použití → **remake** (card lift) | Invert flip zpět |
| **Finale** | Montáž prací ve stylu (přes celý rám / dvojice / na černé), poslední věta a titulek až do střihu, 8 snímků jedné práce na černé = smyčka do snímku 0. Bez end card a „Next“ (podle `ref1`) | Hard cut + cvaknutí |

Bez horní lišty (pravítko + navigace epizod), štítků „✦ Design Archive Nº …“ a zdrojů v obraze. Rám je čistý: obsah a titulky. Značka je v intru (logo) a v coveru.

---

## 4. Titulky, intro a obrázky podle tvé Figmy

**Aktualizace (Figma Workplace):** titulky používají tvůj **CC box** (bílý box, Inter SemiBold 57,3 px, y 1564). Video má **intro s logem Design Archive** s animací z Figmy (po hooku). Obrázky se **cvakají** do pozic z frame „Safe zones s obrázkama“ se zvukem cvaknutí z webu. Detail: [`production/README.md`](../production/README.md#podle-tvé-figmy-workplace). Text níže popisuje původní variantu titulků a platí jen tam, kde tomu Figma neodporuje.

### Původní popis

Každé video má **anglické titulky vypálené do obrazu**, generované automaticky z časů slov voiceoveru (nic se nepřidává ručně):

- skupiny po 3–5 slovech, max. 2 řádky, Inter 600 (60 px, hook 80 px), zarovnání vlevo jako text na webu,
- spodní hrana na y 1240, uvnitř bezpečného pásma Reels,
- slovo se rozsvítí z šedé do bílé **ve chvíli, kdy zazní**,
- **zvýraznění** (`*slovo*` ve scénáři): bílý štítek s černým textem a krátký stisk; nejvýš jedno na skupinu,
- v identu a outru titulky nejsou, protože řečený text je tam přímo grafikou,
- `.srt` kopie pro kontrolu je u každého MP4.

---

## 5. Hlas A a C

**Vybraný hlas: A** (Weston Doyle King), výchozí ve všech epizodách. C zůstává v repozitáři jako záloha. Výměna je pořád jeden přepínač (`--voice A|C`), protože se celé časování přepočítá z hlasu.

| | Hlas A — Weston Doyle King | Hlas C — Nash Clements Horne |
|---|---|---|
| Charakter | Teplý americký baryton, „friendly guy explaining“ | Britsko-mezinárodní, artikulovaný, suchý humor |
| Tempo | 114 slov/min (Quick 32,7 s) | 117 slov/min (Quick 31,9 s) |
| Soubor | `DA-002-swiss-style-quick_voice-A.mp4` | `DA-002-swiss-style-quick_voice-C.mp4` |

---

## 6. Instagram

- **Formát:** 1080 × 1920, 30 fps, H.264 High, AAC 48 kHz, −14 LUFS, faststart (detail v [production/README](../production/README.md#export-pro-instagram-reels)).
- **Bezpečné zóny:** všechen text v pásmu y 269–1248, x 65–1015. Automaticky ověřeno `hyperframes check --safe-zone reels` (0 chyb, 0 varování).
- **Hook:** snímek 0 = kompletní vzorek + hook titulek; ident přichází ve 4.–5. sekundě.
- **Cover:** černý, vše podstatné ve výřezu 3:4; generuje se s každou epizodou (`out/*_cover.png/.jpg`).
- **Při publikaci:** nahrát MP4 + cover, popisek z `episode.json → caption` (obsahuje zdroje), **zapnout štítek „AI info“** (realistický AI hlas).

---

## 7. Pravidla systému

**Vždy:** černý rám (světlý jen v invert flipu) · Inter + IBM Plex Sans + hvězda · blackletter jen pro název stylu · rozpětí na ose · titulky z časů hlasu · zdroj v popisku příspěvku · text v pásmu Reels · min. 28 px.

**Nikdy:** barvy či efekty stylu v rámu · štítky série, navigace a zdroje v obraze · ikonky třídy (M) · svislé pravítko · jiné písmo v titulcích · AI obrázek jako historický příklad · první osoba v hlase · ruční časování titulků.

---

## 8. Co se mění proti v1

| Téma | v1 | v2 (teď) |
|---|---|---|
| Název | Style Index (pracovní) | **Design Archive** |
| Rám | bílý (invert jako zvrat) | **černý** (bílý jako zvrat) |
| Výroba | After Effects + Premiere | **HyperFrames → MP4** (scény generované z dat epizody) |
| Titulky | ruční styl v AE | **automaticky z časů slov**, vypálené |
| Covery | světlé | **černé** |
| Bezpečná zóna | odhad (14 % / 35 %) | **ověřená `hyperframes check` (Reels)** |
| Hlas | doporučen C | **A i C jako kandidáti, výměna jedním přepínačem** |
| Konec | end card (osa k dalšímu stylu, podpis) | **montáž prací + tvrdý střih podle `ref1`, smyčka do snímku 0** |
| Zvýraznění v titulcích | černý štítek | **stejný Inter, jen ExtraBold 800**, bez boxu |
| Ikonky třídy, přechod do identu | „M Movement“, rohové „M“, wipe se svislým pravítkem | **odstraněno, hard cut** |
| Origin | mapa, Era / Origin / Key figures, zdroj | **datum + portréty lidí**, popisek jen u jmenovaného |
| Horní lišta, štítky série | pravítko + navigace, „✦ Design Archive Nº“ | **odstraněno** |
| Vybraný hlas | A nebo C | **A** (Weston Doyle King) |

---

## 9. K odsouhlasení

1. Černý rám a celkový vzhled podle snímků v kapitole 2 a finálních MP4.
2. Styl titulků (rozsvěcení slov, zvýraznění tloušťkou písma, pozice).
3. Struktura scén a přechody.
4. ✅ Hlas: vybrán **A**.
5. Portréty pro origin: zdroj a licence fotek (do té doby zástupné rámečky).
