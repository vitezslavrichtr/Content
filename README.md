# Design Archive — Instagram Content Project

Dlouhodobá edukativní série Instagram Reels o grafických stylech, hnutích a trendech. Vizuálně navazuje na portfolio [chilldesign.net](https://chilldesign.net).

## Stav

| Fáze | Obsah | Stav |
|---|---|---|
| **1 — Strategie** | Analýza inspirace a webu, koncept, délka a struktura, vizuální a motion systém, nástroje, publikační plán | ✅ Odsouhlaseny preference (EN, Chilldesign, 5–8 h/týden) |
| **1b — Creative Direction** | Finální směr (Design Archive, černý rám, titulky, hlasy A/C), design system v0.2 | 🟡 v2 k odsouhlasení |
| **2 — Produkční systém (HyperFrames)** | Šablona, synchronizace voiceoveru a titulků, export pro Reels, výměna hlasu A/C, kostra epizody | ✅ Hotovo, ověřeno renderem |
| 2b — Plánování | Content kalendář (Notion), scénářová šablona | ⚪ Čeká |
| 3 — První epizody | Research, scénář, VO text, storyboard, reference, rozpis scén, animační instrukce, titulky, covery | ⚪ Čeká |

## Dokumenty

- [`strategie/01-strategie-faze-1.md`](strategie/01-strategie-faze-1.md): strategie fáze 1
- [`strategie/02-audit-vizualni-identity-webu.md`](strategie/02-audit-vizualni-identity-webu.md): audit chilldesign.net s přesnými tokeny (barvy, fonty, easing, rozměry)
- [`strategie/03-creative-direction.md`](strategie/03-creative-direction.md): **Creative Direction v2** (začni tady)
- [`production/README.md`](production/README.md): **výroba v HyperFrames**: postup, titulky, výměna hlasu, export pro Reels
- [`production/episodes/002-swiss-style-quick/out/`](production/episodes/002-swiss-style-quick/out/): **finální MP4 (hlas A i C) + cover**
- [`strategie/04-hlas-kredity-workflow.md`](strategie/04-hlas-kredity-workflow.md): test hlasů, rozpočet kreditů, workflow na 5–8 h týdně
- [`system/DESIGN-SYSTEM.md`](system/DESIGN-SYSTEM.md): design system série (v0.2, černý rám)
- [`creative-direction/`](creative-direction/): boardy (bezpečná zóna, cover, mřížka profilu) a zvukový kit
- [`strategie/zdroje.md`](strategie/zdroje.md): zdroje
- [`strategie/assets/web-audit/`](strategie/assets/web-audit/): screenshoty webu

## Struktura repozitáře

```
strategie/         strategie, audit webu, Creative Direction, hlas/kredity/workflow, zdroje
system/            DESIGN-SYSTEM.md
production/        HyperFrames pipeline: template/, tools/, episodes/<id>/ (episode.json, fragments/, vo/, out/)
creative-direction/ boardy a zvukový kit
```

Zdrojové soubory grafiky (PSD, AI) patří do Creative Cloud nebo na Drive. Do repozitáře jdou exportované fragmenty (SVG/HTML) a finální MP4.
