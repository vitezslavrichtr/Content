# Hlas, kredity a workflow na 5–8 h týdně

> **Stav:** podklad k rozhodnutí · 9. 12. 2026
> Všechna čísla v tomto dokumentu jsou **změřená nebo spočítaná přímo na tvém Magnific účtu** (generování, časy slov, simulace cen), ne odhadnutá z webu.

> **Aktualizace 9. 12. 2026 (v2):** výroba přešla na **HyperFrames** a hlasy A i C zůstávají kandidáty. Níže jsou upravené počty; původní text dokumentu platí, pokud tu není řečeno jinak.

## v2 — co se změnilo

### Workflow: s HyperFrames se tvůj čas zkrátí

Scény, animace, titulky, zvuky i export generuje pipeline z dat epizody (`production/`). **Animace v After Effects a finalizace v Premiere tak odpadají** (dřív 4–5 h na epizodu).

| Krok | Kdo | Tvůj čas (plná epizoda) | Tvůj čas (Quick) |
|---|---|---|---|
| Schválení researche a scénáře | ty | 0,5 h | 0,3 h |
| Grafika vzorku podle kontraktu (`specimen.html` z Illustratoru/Figmy) | ty | 2–3 h | 1,5–2 h |
| Kontrast + „today“ grafika | ty | 0,5–1 h | 0,5 h |
| Remake | ty | 1,5–2 h | — |
| Kontrola MP4, výběr hlasu, publikace + štítek AI | ty | 0,5 h | 0,3 h |
| Research, scénář, VO A+C, časy slov, build, check, render, cover, popisek | Claude | — | — |
| **Celkem tvůj čas** | | **≈ 5–7 h** | **≈ 2,5–3 h** |

**Doporučené tempo při 5–8 h týdně:** střídat **plnou epizodu a Quick epizodu po týdnech** (průměr ~4–5 h týdně), nebo jednu plnou epizodu týdně, pokud ti grafika vzorku půjde rychleji. Pevná týdenní plná epizoda je na horní hraně rozpočtu; první 2–3 epizody ukážou realitu.

### Kredity: dokud nevybereš hlas, generujeme oba

| Položka | Kredity |
|---|---|
| Voiceover plné epizody (789 znaků, nový konec) | ~161 za hlas → **~322 za A + C** |
| Voiceover Quick (~400 znaků) | ~82 za hlas → ~164 za A + C |
| Opravy (pickups) | ~20 za větu a hlas |
| Hudební podkres (Lyria, volitelný) | 80 |
| Zvukový kit | už hotový (40, utraceno) |

Po výběru hlasu se náklady na voiceover vrátí na polovinu (~161 za plnou epizodu). Essential (8 000 kr./měsíc) stále stačí s velkou rezervou.

### ⚠️ Magnific je teď zablokovaný

Při pokusu o voiceover plné epizody vrátil Magnific: *poslední platba předplatného se nezdařila* a nic se nespustí, dokud se neopraví. **Nic nebylo strženo.** Proto je zatím finálně vyrenderovaná Quick verze (z hlasových ukázek, které už jsme měli); plná 55s verze čeká jen na voiceover.

---

## 1. Test hlasů (Magnific / ElevenLabs v4)

### Nastavení testu

- **Stejný text pro všechny tři hlasy** (401 znaků, 55 slov): ukázka hooku a identu Swiss Style. Obsahuje dvě jména zapsaná fonetickou abecedou IPA (Müller-Brockmann, Akzidenz-Grotesk) a dva režijní tagy (`[curious]`, `[pause 0.5s]`).
- Model **ElevenLabs v4**, výchozí nastavení (stability 0.5, similarity 0.75). Cena 82 kreditů za ukázku, celkem 246.
- Soubory: [`strategie/assets/voice-tests/`](assets/voice-tests/). Najdeš je i v Magnific projektu *Chilldesign Reels — Design Styles Series*.

> *„[curious] You've seen this layout a thousand times. You just never knew its name... This is Swiss Style, also called the International Typographic Style. In the 1950s, designers in Zurich and Basel, like Josef /ˈmʏlɐ ˈbrɔkman/, built everything on a strict grid. Clean sans-serif type, like /ˌæktsɪˈdɛnts ɡroʊˈtɛsk/. Asymmetric layouts. Objective photography. [pause 0.5s] No decoration. Just CLARITY.“*

### Tři varianty

| | **A — „Studio friend“** | **B — „Curator“** | **C — „The International“** |
|---|---|---|---|
| Hlas | Weston Doyle King | Isadora Beatrix Kingsley | Nash Clements Horne |
| Popis v katalogu | Teplý, lehce chraplavý baryton; „friendly guy explaining something he cares about“ | Dokumentaristka: klidná, zvědavá, tiše sebejistá; „a knowledgeable friend investigating alongside the listener“ | Britský hlas s mezinárodním přízvukem, artikulovaný, konverzační, suchý humor |
| Přízvuk | americký | (neuvedeno, působí americky) | britský / mezinárodní |
| Soubor | [A-weston-doyle-king.mp3](assets/voice-tests/A-weston-doyle-king.mp3) | [B-isadora-beatrix-kingsley.mp3](assets/voice-tests/B-isadora-beatrix-kingsley.mp3) | [C-nash-clements-horne.mp3](assets/voice-tests/C-nash-clements-horne.mp3) |
| Magnific | [otevřít](https://www.magnific.com/app/creation/u5Dfrd6QLD) | [otevřít](https://www.magnific.com/app/creation/cpynB6H0eP) | [otevřít](https://www.magnific.com/app/creation/tCnoFMbmZJ) |

### Naměřené hodnoty

| Metrika | A | B | C | Co znamená |
|---|---|---|---|---|
| Délka | 28,2 s | 26,7 s | 27,8 s | — |
| Rychlost řeči | 117 sl./min | 124 sl./min | 119 sl./min | Všechny pomalejší, než jsem odhadoval |
| Pauza po `[pause 0.5s]` | 0,84 s | 1,10 s | 0,76 s | Tag funguje, **není přečtený nahlas** |
| Rozptyl intonace (IQR) | 6,6 půltónu | **4,4** | **8,5** | Vyšší = melodičtější, méně monotónní |
| Rozptyl intonace (10–90 %) | 11,4 | 10,1 | **13,8** | — |
| Medián výšky hlasu | 124 Hz | 222 Hz | 139 Hz | — |
| Hlasitost (surová) | −21,1 LUFS | −24,0 LUFS | −17,9 LUFS | Při mixu se normalizuje na −14 |

Intonaci jsem měřil automatickou detekcí výšky hlasu, rychlost z časů slov, které Magnific vrací. Měření je orientační a **nenahradí poslech.**

### Co test ověřil

1. ✅ **Časy jednotlivých slov jsou dostupné ke každému voiceoveru.** Z nich můžu automaticky generovat titulky (SRT) a markery do After Effects. Motion ukázka je takhle synchronizovaná.
2. ✅ **Režijní tagy fungují** (`[pause]` vytvoří ticho, `[curious]` se nečte).
3. 🔎 **Výslovnost jmen přes IPA:** podle časování se lomítka nečetla jako „slash“ a jména trvají přirozeně dlouho. Jestli zní správně, ale musíš posoudit ty. **Poslechni si 12.–15. s (Müller-Brockmann) a 18.–21. s (Akzidenz-Grotesk).**
4. ⚠️ **Tempo ~120 slov/min.** 55s epizoda tak unese ~110–115 slov, ne 140. Varianty: psát úsporněji (doporučuji), méně pauz, nebo jemné zrychlení 1,05–1,10× v Premiere (se zachováním výšky). Otestujeme na pilotu.

### Doporučení: **C — Nash Clements Horne**

- Britsko-mezinárodní přízvuk sedí na **evropského designéra s globálním publikem** a odlišuje sérii od americké „YouTube explainer“ normy, která v nice převládá.
- **Nejširší intonace** ze tří (nejmenší riziko monotónnosti v krátkém formátu).
- Suchý humor v popisu hlasu sedí na náš tone of voice.

**Alternativy:** **B**, pokud chceš ženský hlas a klidnější „dokumentární“ tón (nejužší intonace, takže titulky a střih musí dodat víc energie). **A** je vřelý, ale nejvíc „default“; nejmenší odlišení.

**Jak poslouchat:** na telefonu, jednou z reproduktoru a jednou ze sluchátek, ideálně bez obrazu. Hodnoť srozumitelnost jmen, jestli by ses na hlas díval 50 dílů a jestli zní jako „někdo, kdo tomu rozumí“.

**Další krok:** po tvém výběru 1–2 finalistů vygeneruji celý 55s pilotní text (~163 kreditů za hlas) a teprve pak hlas zamkneme.

---

## 2. Spotřeba kreditů

### Naměřené ceny (simulace + reálné generace na tvém účtu)

| Položka | Cena |
|---|---|
| Voiceover ElevenLabs v4 | **~0,204 kr./znak** (401 znaků = 82 kr.; 712 = 144; 99 = 20). Při našem tempu **≈ 2,95 kr. za sekundu hotového hlasu** |
| Voiceover Turbo v2.5 | ~0,101 kr./znak (poloviční cena, nižší kvalita) |
| Zvukový efekt (SFX) | **5 kr. za sekundu a variantu** (1 s × 2 varianty = 10 kr.) |
| Hudba Google Lyria 3 | **80 kr. za skladbu**, cena nezávislá na délce (otestováno 15, 60 i 90 s) |
| Hudba ElevenLabs | 1 200 kr. / 60 s, **nepoužívat** |
| AI obrázek (auto) | ~135 kr. (proměnlivé). Jen výjimečně, na textury |
| Klon hlasu | 20 kr. |

### Jedna standardní epizoda (55 s)

| Položka | Výpočet | Kredity |
|---|---|---|
| Finální voiceover, celý take | ~800 znaků (55 s × ~14,4 znaků/s) | **163** |
| 2 alternativní hooky (pro A/B test v Trial Reels) | 2 × ~120 znaků | **50** |
| Opravy vět (pickups) | ~3 věty × 100 znaků | **60** |
| Rezerva na celý retake | 1 retake na 3 epizody → 163 / 3 | **55** |
| SFX specifické pro styl | 3 zvuky × 2 s × 2 varianty | **60** |
| Hudební „stinger“ stylu (volitelné) | 1 × Lyria | **80** |
| **Typicky celkem** | | **≈ 470** |
| Minimum (jen hlas + 1 oprava, sdílený zvukový kit) | | ≈ 185 |
| Maximum (2 retaky, 2 stingery, 6 SFX, 1 AI textura) | | ≈ 1 050 |

### Jednorázově (start série)

| Položka | Kredity |
|---|---|
| Audice 3 hlasů | **246** *(utraceno)* |
| První 4 zvuky kitu (tick, thump, pop, swish) | **40** *(utraceno)* |
| Finální test 1–2 hlasů na celém pilotu | 163–326 |
| Doplnění zvukového kitu (~8 zvuků × 2 varianty × 1–3 s) | ~160 |
| 3 hudební podkresy série (Lyria) | 240 |
| **Celkem jednorázově** | **≈ 850–1 010** (z toho 286 už utraceno) |

### Měsíčně a volba plánu

| Rytmus | Kreditů měsíčně |
|---|---|
| 1 epizoda za 2 týdny (doporučeno) | **≈ 940** (+ ~700 jednorázově v prvním měsíci) |
| 1 epizoda týdně | ≈ 1 880 |
| Odvozené carousely | 0 (bez hlasu) |

- Tvůj plán **Essential má 8 000 kreditů** (účet uvádí `totalPlan 8000`; Magnific dokumentace uvádí 8 000 AI kreditů měsíčně). Před naší prací jsi v tomto cyklu spotřeboval ~3 870 na jiné věci. Teď zbývá **3 844**.
- **Doporučení: zůstat na Essential.** Série potřebuje ~12–24 % měsíční kapacity. Upgrade dává smysl jen kvůli prémiovým stockům (Essential je podle Magnific dokumentace nezahrnuje) nebo kdybys Magnific intenzivně používal i na jinou práci.
- 🔎 Neověřil jsem, jestli se nevyčerpané kredity převádějí do dalšího měsíce. Doporučuji si ve fakturaci zkontrolovat datum obnovy.

---

## 3. Workflow na 5–8 hodin týdně

### Upřímně

**Týdenní epizoda v plné kvalitě se do 5–8 h nevejde.** Rutinní výroba jedné epizody vychází na ~9–11 h tvého času i poté, co většinu přípravy převezmu já. Realistické je:

> **1 hlavní epizoda za 2 týdny + 1 odvozený post (carousel / Style vs Style) v týdnu mezi nimi.** Průměrně 5–6,5 h týdně.

Na týdenní epizody přejdeme, až šablona dozraje a výroba klesne pod ~6 h. Reálně nejdřív po 6 epizodách.

### Kdo co dělá

| Krok | Já (Claude) | Ty | Tvůj čas |
|---|---|---|---|
| Research a fact sheet se zdroji | 100 % | Schválení | |
| Scénář, VO text, výslovnost (IPA) | 100 % | Schválení | 0,75 h (oba kroky) |
| Voiceover v Magnific + časy slov | 100 % | Poslech, OK | (v rámci schválení) |
| Storyboard + rozpis scén s časy | 100 % | — | — |
| **Datový soubor epizody** (všechny texty na obrazovce, tagy, meta mřížka, zdroje) pro šablonu v AE | 100 % | — | — |
| **Titulky (SRT) a markery do AE** z časů slov | 100 % | — | — |
| Reference a licencované stocky (Freepik přes Magnific) | Výběr a stažení | Finální výběr | 0,25 h |
| **Vzorek stylu** (AI / PS / Figma / Blender) | Podklady a předlohy | Design | 2–3 h |
| **Remake** | Brief a layout | Design | 1,5–2,5 h |
| **Animace v AE** (šablona + import dat) | Markery, texty, data | Animace, doladění | 3–4 h |
| Finalizace v Premiere (mix, titulky, export) | Mix doporučení, kontrola | Export | 0,75 h |
| Cover, popisek, zdroje, hashtagy, publikace | Texty a zdroje | Cover, upload, štítek AI | 0,5 h |
| Odvozený post (carousel) | Texty a layout | Úprava z assetů | 1–1,5 h |
| Vyhodnocení | Analýza | Zápis metrik (5 min) | 0,1 h |

**Celkem za dvoutýdenní cyklus:** epizoda ~9–11 h + odvozený post ~1–1,5 h = **10–12,5 h**, tj. **5–6,3 h týdně.**

### Dvoutýdenní sprint (příklad)

| Den | Týden A | Týden B |
|---|---|---|
| Po | Já: research, scénář, VO, storyboard, datový soubor, SRT → ty: schválení (45 min) | Ty: animace v AE (2 h) |
| Út | Publikace odvozeného postu (z minulé epizody) | Ty: animace (2 h) |
| St | Ty: vzorek stylu (1,5 h) | Ty: Premiere, cover, export (1,25 h) |
| Čt | Ty: vzorek + remake (2 h) | **Publikace epizody** |
| Ne | Ty: remake (1,5 h) | Zápis metrik (5 min) |

### Co ve fázi 2 postavím, aby to vyšlo

1. **AE šablona řízená daty:** texty (název, aka, rozpětí, tagy, meta mřížka, zdroje) se načtou z jednoho JSON souboru, který připravím. Nic nepřepisuješ ručně.
2. **Skript pro AE**, který z časů slov vytvoří markery a vrstvy titulků.
3. **Figma knihovna** komponent (pravítko, badge, tagy, karty, cover) přímo ve tvém Figmě.
4. **Notion databáze** epizod (stav, datum, metriky).

**Jednorázová investice (fáze 2 + pilot):** ~20–25 h tvého času rozložených do 2–3 týdnů. Je to nejtěžší část; pak se výroba zrychlí.

### Upravený plán spuštění

| Období | Co |
|---|---|
| 10.–23. 12. | Fáze 2: šablony, kit, Notion, research dílů 1–2 |
| 24. 12. – 10. 1. | Pilot (díl 1) + díl 2 → **zásoba 2 epizod** |
| Týden od 11. 1. 2027 | **Start: díl 1** |
| Leden – duben 2027 | Sezóna 1 = 6 epizod po 2 týdnech + 5–6 odvozených postů; vyhodnocení po dílech 3 a 6 |
