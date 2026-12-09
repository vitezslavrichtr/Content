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
| 3 | **Pravítko nelže** | Rozpětí místo vymyšlených let; klasifikace M/S/A/T/C; zdroj na obrazovce. |
| 4 | **Ukázat, ne vyprávět** | Vzorek se staví živě přesně na slovech hlasu. |
| 5 | **Remake jako odměna** | Vrchol plné epizody je tvůj remake. |

### Proč černá a ne bílá

Tvůj web má černý režim (◐). Technicky je to `filter: invert(1)` přes celou stránku: pozadí je přesně `#000`, každá šedá je inverzí světlé a zelená a červená zůstávají zelená a červená. Design Archive používá **přesně tyto inverzní hodnoty**, takže nejde o novou identitu, ale o druhý režim té stávající. Světlý režim webu zůstává jen jako jeden záměrný zvrat (*invert flip*) v sekci Contrast.

---

## 2. Jak to vypadá: snímky z finálního MP4 (hlas C)

| | | | |
|---|---|---|---|
| ![0 s](assets/production-stills/C_000.0s.png) | ![1,6 s](assets/production-stills/C_001.6s.png) | ![5,6 s](assets/production-stills/C_005.6s.png) | ![9,4 s](assets/production-stills/C_009.4s.png) |
| **0,0 s — snímek 0.** První obrázek a hook titulek (CC box) už na obrazovce. | **1,6 s — hook.** Obrázky cvakají do pozic z tvé Figmy, zvuk cvaknutí z webu; zvýrazněné slovo v černém boxu. | **5,6 s — intro.** Logo Design Archive přijede zprava s křivkou z Figmy, písmena se skládají. | **9,4 s — ident.** Osa dosedne na 1950s–60s na „Swiss“; blackletter, „aka“, badge. |
| ![15 s](assets/production-stills/C_015.0s.png) | ![23,6 s](assets/production-stills/C_023.6s.png) | ![28,9 s](assets/production-stills/C_028.9s.png) | ![30,2 s](assets/production-stills/C_030.2s.png) |
| **15,0 s — origin.** Mapová karta z webu (v černém režimu světlá), špendlíky na názvech měst. | **23,6 s — anatomy 3/3.** Vrstvy vzorku se odkryjí na cue; vše uvnitř bezpečné plochy z Figmy. | **28,9 s — invert flip.** Světlý režim webu: „Decoration“ vs „Clarity“. | **30,2 s — finale.** Montáž prací se střihem a cvaknutím, titulek až do střihu. Na konci 8 snímků plakátu na černé, stejně jako snímek 0 → smyčka. |

Kontrolní video s UI Instagramu: `production/episodes/002-swiss-style-quick/out/DA-002-swiss-style-quick_voice-C_review-overlay.mp4` · Boardy: [bezpečná zóna Reels](../creative-direction/frames/f01-safezones.png) · [cover s výřezem 3:4](../creative-direction/frames/f02-cover-guides.png) · [mřížka profilu](../creative-direction/frames/f03-profile-grid.png)

---

## 3. Struktura epizody

Plná epizoda (~55 s) má 7 scén, Quick (~30 s) jich má 6 (bez Today). Všechny časy se počítají z hlasu.

| Scéna | Obsah | Přechod dovnitř |
|---|---|---|
| **Hook** | Karta se vzorkem + hook titulek od snímku 0, punch-in na zvýrazněném slově | — |
| **Ident** | Časová osa, název v blackletteru, „aka“, badge, tagy (bez titulků) | Ruler wipe |
| **Origin** | Mapová karta, meta mřížka, zdroj | Hard cut + tick |
| **Anatomy** | 3 pravidla, vzorek se staví po vrstvách, anotace na zvýrazněném slově | Hard cut + tick |
| **Contrast** | Světlý režim webu, dvě karty (s čím se styl plete vs. styl) | Invert flip |
| **Today** | „Still in use“ + dnešní použití → **remake** (card lift) | Invert flip zpět |
| **Finale** | Montáž prací ve stylu (přes celý rám / dvojice / na černé), poslední věta a titulek až do střihu, 8 snímků jedné práce na černé = smyčka do snímku 0. Bez end card a „Next“ (podle `ref1`) | Hard cut + cvaknutí |

Horní lišta (pravítko + navigace epizod jako About/Design/Archive na webu) běží od Origin do Today a v invert flipu se skryje.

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

Oba zůstávají kandidáty. V repozitáři je každý hlas zvlášť (`vo/A`, `vo/C`), a protože se celé časování přepočítá z hlasu, **výměna je jeden přepínač** (`--voice A|C|all`). Animace, titulky ani zvuky se nepředělávají. Quick epizoda je vyrenderovaná oběma hlasy, takže je můžeš porovnat přímo ve finálním videu.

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

**Vždy:** černý rám (světlý jen v invert flipu) · Inter + IBM Plex Sans + hvězda · blackletter jen pro název stylu a podpis · badge M/S/A/T/C · rozpětí na ose · titulky z časů hlasu · zdroj u reference · text v pásmu Reels · min. 28 px.

**Nikdy:** barvy či efekty stylu v rámu · blackletter v titulcích · AI obrázek jako historický příklad · první osoba v hlase · ruční časování titulků.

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

---

## 9. K odsouhlasení

1. Černý rám a celkový vzhled podle snímků v kapitole 2 a finálních MP4.
2. Styl titulků (rozsvěcení slov, zvýraznění štítkem, pozice).
3. Struktura scén a přechody.
4. Výběr hlasu: můžeš rovnou porovnat dvě finální MP4.
