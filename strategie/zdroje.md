# Zdroje — fáze 1

Všechny zdroje použité ve strategii. U každého je poznamenáno, co z něj vychází. Webové zdroje třetích stran (marketingové blogy) beru jako orientační, ne jako fakta.

## Tvůj web (primární zdroj vizuální identity)

- `https://chilldesign.net`: HTML, inline CSS (design tokeny, `@keyframes`, transitions) a obsah (JSON), staženo 9. 12. 2026. Screenshoty v [`assets/web-audit/`](assets/web-audit/).

## Inspirace — Zachary Winterton

- [LinkedIn — Zachary Winterton](https://www.linkedin.com/in/zacharywinterton/): současná role (Creative Director, OKX)
- [TheOrg — Zachary Winterton, Creative Director at OKX](https://theorg.com/org/okx/org-chart/zachary-winterton)
- [Instagram — @zacharywinterton](https://www.instagram.com/zacharywinterton/): obsah nebyl dostupný bez přihlášení
- [zacharywinterton.com — Links](https://zacharywinterton.com/Links)
- [Did I Do That? podcast — Design Triscuit (with Zachary Winterton)](https://www.dididothat.design/episode/design-triscuit-with-zachary-winterton)

## Délka Reels a retence (orientační, třetí strany)

- [Opus — The Ideal Instagram Reels Length & Format for Retention](https://www.opus.pro/blog/ideal-instagram-reels-length): příklad čas sledování × retence
- [Klap — How Long Should Reels Be? A 2026 Data-Backed Guide](https://klap.app/blog/how-long-should-reels-be)
- [Metricool — The Complete Instagram Reels Guide 2026](https://metricool.com/instagram-reels-guide/): watch time jako nejsilnější signál
- [Metricool — How Long Can Instagram Reels Be?](https://metricool.com/instagram-reels-length/): limit, Reels nad 3 min se nedoporučují novému publiku
- [Socialinsider — What Is the Ideal Instagram Reels Length?](https://socialinsider.io/blog/instagram-reels-length/)
- [SocialBu — Instagram Reels length](https://socialbu.com/blog/instagram-reels-length)
- [Socialrails — How long can Instagram Reels be](https://socialrails.com/blog/how-long-can-instagram-reels-be)
- [Kontentino — How long can Instagram Reels be](https://www.kontentino.com/q-and-a/how-long-can-instagram-reels-be/)
- [SocialBee — How long can an IG reel be](https://socialbee.com/blog/how-long-can-an-instagram-reel-be/)

## Specifikace Reels (orientační, třetí strany)

- [Hopper HQ — Instagram Reel Size in 2026: Dimensions, Aspect Ratio, and Safe Zones](https://www.hopperhq.com/blog/instagram-reel-size/)
- [Metricool — Best Instagram Post Sizes Guide 2026](https://metricool.com/instagram-image-size/): grid 3:4 od ledna 2025
- [Influencer Marketing Hub — Instagram Video Sizes & Formats in 2026](https://influencermarketinghub.com/?p=83134)
- [PostSyncer — Instagram Reels size and safe areas](https://postsyncer.com/tips/instagram-reels-size-and-safe-areas)

## Trial Reels (oficiální)

- [Meta Newsroom — Trial Reels: Try Content With Non-Followers First](https://about.fb.com/news/2024/12/trial-reels-try-content-non-followers-first-see-what-perfo/)
- [Instagram Creators — Trial reels](https://creators.instagram.com/blog/instagram-trial-reels)
- [TechCrunch — Instagram rolls out trial reels](https://techcrunch.com/2024/12/10/instagram-rolls-out-trial-reels-that-arent-shown-to-a-creators-followers)

## Označování AI obsahu (oficiální)

- [Instagram Help Center — AI labels](https://help.instagram.com/761121959519495): realistický AI voiceover v Reelu vyžaduje označení
- [Meta — How to identify AI content on Meta products](https://www.meta.com/help/artificial-intelligence/1783222608822690/)
- [Meta Newsroom — Our Approach to Labeling AI-Generated Content and Manipulated Media](https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/)

## Magnific AI (ověřeno přímo přes připojený účet, 9. 12. 2026)

- Katalog hlasů (`audio_voices_list`): 1 174 hlasů, 451 anglických, 3 české
- Režie TTS (`audio_tts_direction`): notace pro ElevenLabs v4/v3/Turbo, Gemini, Seed Audio
- Ceny (`simulate_cost`): TTS v4 144 kr. / 712 znaků, Turbo v2.5 72 kr. / 712 znaků, hudba Lyria 80 kr. / 60 s, ElevenLabs music 1 200 kr. / 60 s, SFX 20 kr. / 2 × 2 s, klon hlasu 20 kr.
- Stav účtu (`magnific_start`): plán Essential, 4 130 kreditů

## Historická fakta o stylech

Údaje v tabulce sekce 9.1 strategie jsou **pracovní** (🔎) a budou ověřeny se zdroji ve fázi 3, v researchi konkrétní epizody.

- 🔎 Roky narození a úmrtí v origin scéně epizody 002: Josef Müller-Brockmann 1914–1996, Armin Hofmann 1920–2020, Emil Ruder 1914–1970. Pracovní údaje; před publikací ověřit (Meggs & Purvis, Meggs’ History of Graphic Design; Museum für Gestaltung Zürich).

## Doplněno 9. 12. 2026 — Creative Direction

### Magnific (ověřeno na účtu)
- 3 hlasové ukázky ElevenLabs v4 (Weston Doyle King, Isadora Beatrix Kingsley, Nash Clements Horne), 82 kr. každá; časy slov přes `audio_timing_get` (dostupné u všech tří)
- 4 SFX × 2 varianty (tick, thump, pop, swish), 1 s, 5 kr. za variantu
- Ceny (`simulate_cost`): TTS v4 20 kr. / 99 znaků; SFX 1 s × 2 = 10 kr., 4 s × 1 = 20 kr.; Lyria 15 s = 60 s = 90 s = 80 kr.; AI obrázek auto ~135 kr. (proměnlivé)
- Stav účtu (`account_balance`): Essential, `totalPlan` 8 000, k dispozici 3 844 po testech

### Plány Magnific (orientační)
- [Magnific — Plans and pricing](https://www.magnific.com/ai/docs/plans-and-pricing): Essential = 8 000 AI kreditů měsíčně, bez prémiových stocků
- [Scopeful — Magnific](https://www.scopeful.org/tools/magnific) a [G2 — Magnific pricing](https://www.g2.com/products/magnific/pricing): cena Essential (třetí strany, nesouhlasí přesně)
- [Zemith — Magnific pricing](https://www.zemith.com/en/learn/magnific-pricing): novější řada plánů (Premium / Plus / Pro), neověřeno

### Kontrola kolizí názvů (web, bez Instagramu)
- „Style Index“, „Style Codex“, „Design Lexicon“, „Style Atlas“ (kandidáti; finální název je **Design Archive**): žádná přesná shoda jako série o designu; nejbližší „Codex“ = [design system Wikimedie](https://doc.wikimedia.org/codex/latest/style-guide/overview.html)
- Obecné přehledy stylů pro kontext: [Kittl — graphic design styles name guide](https://kittl.com/article/graphic-design-styles-name-guide), [Noun Project — 17 Graphic Design Styles](https://blog.thenounproject.com/graphic-design-styles/)

### Značka
- `https://chilldesign.net/favicon.svg` a `site.webmanifest`: čtyřcípá hvězda, název „Chill Design“

## Doplněno 9. 12. 2026 (2) — HyperFrames a černý rám

- [HyperFrames — oficiální repozitář (HeyGen)](https://github.com/heygen-com/hyperframes) a [hyperframes.heygen.com](https://hyperframes.heygen.com/): HTML → MP4, headless Chrome + FFmpeg
- npm balíček `hyperframes` (původně 0.10.28, od 9. 12. 2026 **0.10.29**; Node ≥ 22.19); přibalená dokumentace a skill (`dist/docs`, `dist/skills/hyperframes`): kontrakt kompozic, titulky, vertikální video, zvuk, render
- Bezpečná zóna Instagram Reels v `hyperframes check`: text v pásmu 14–65 % výšky a 6–94 % šířky (y 269–1248, x 65–1015 na 1080×1920)
- Černý režim webu: inline CSS chilldesign.net, `html[data-invert] { filter: invert(1) }`, akcenty předinvertované (`#ED5FED`, `#1AC9D2`)
- Magnific: generování zablokováno kvůli nezaplacené platbě předplatného (odpověď API, 9. 12. 2026); nic nebylo strženo
