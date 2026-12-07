# UX Martonik Adam – Odovzdanie zdieľaného vozidla (implementovaný prototyp)

3. odovzdávka predmetu *Používateľské rozhrania a používateľský zážitok* (KPI FEI TUKE).

Mobilná webová aplikácia pre vodiča zdieľaného auta (VW Golf, EČV BL 123CD), ktorá ho prevedie
ukončením jazdy, kontrolou stavu vozidla, nahlásením a nafotením novej škody a uzamknutím auta –
aj **bez mobilného signálu v podzemnej garáži** (uzamknutie cez Bluetooth, lokálny certifikát a
automatická synchronizácia).

Implementované v **HTML, CSS a Reacte** (Vite + TypeScript) s dizajnovými tokenmi
**Simple Design System**. Dáta a senzory (signál, Bluetooth, kamera) sú simulované lokálne –
backend ani databáza nie sú potrebné.

---

## 1. Inštalácia a spustenie

Požiadavky: [Node.js](https://nodejs.org/) 18 alebo novší (testované na Node 24) a npm.

```bash
git clone https://github.com/adam-martonik/ux-odovzdanie-vozidla.git
cd ux-odovzdanie-vozidla
npm install
npm run dev
```

Aplikácia beží na adrese, ktorú vypíše Vite (štandardne <http://localhost:5173>).
Najlepšie sa skúša v mobilnom zobrazení (DevTools → Toggle device toolbar) alebo priamo na
telefóne v rovnakej sieti (`npm run dev -- --host`).

Produkčný build: `npm run build` (výstup v `dist/`), náhľad buildu: `npm run preview`.

### Ovládanie simulácie

Nad aplikáciou (na mobile) alebo vedľa nej (na širokej obrazovke) je fialový panel
**Simulácia prototypu**. Nie je súčasťou produktu – nahrádza senzory telefónu a vozidla:

| Ovládač | Čo simuluje |
| --- | --- |
| Scenár 1 / Scenár 2 | Reštart do hlavného scenára (Košice – Hlavná 48, 5G) alebo do garáže bez signálu |
| Mobilný signál | Strata / obnovenie siete (obnovenie spustí automatickú synchronizáciu E1b → E1c) |
| Bluetooth spojenie zlyhá | Vozidlo neodpovedá na príkaz uzamknutia (E2) |
| Zlé svetlo pri fotení | Prvý záber je rozmazaný, asistent zapne blesk (E5) |

---

## 2. Videoprezentácia

**Video (YouTube, Unlisted, max. 3 min):** <https://youtu.be/9nBMA3T5yD8>

Video ukazuje hlavný scenár, problémový scenár (garáž bez signálu + zlyhanie Bluetooth) a
responzivitu (mobil → tablet → desktop).

---

## 3. Implementované scenáre

Identifikátory používateľských príbehov sú prevzaté z 1. odovzdávky.

| ID | Používateľský príbeh |
| --- | --- |
| PP01 | Overenie existujúcich škôd – stav evidovaných škôd pred jazdou (v prototype 0, pozri reflexiu) |
| PP02 | Nahlásenie nového poškodenia ťuknutím na 2D siluetu (4 pohľady) a výber typu cez 6 čipov |
| PP03 | Fotodokumentácia s asistenciou (kontext dielu, blesk, kontrola ostrosti, povinná fotka) |
| PP04 | Offline ukončenie v podzemnej garáži – lokálne šifrované uloženie a zámok cez Bluetooth |
| PP05 | Digitálny preberací protokol – potvrdenie a protokol #CS-2026-8412 (e-mail aj v aplikácii) |

**Scenár 1 – hlavný (happy path + nahlásenie novej škody):**
01 Koniec jazdy → 02 Kontrola vozidla → 04 Nové poškodenie → 05 Odfotiť → 06 Náhľad fotky →
07 Súhrn → 08 Odovzdanie úspešné → E8 Protokol v aplikácii.

**Scenár 2 – problémový (podzemná garáž bez signálu):**
E0 Koniec jazdy bez signálu → 04 Nové poškodenie (offline) → E5 Zlé svetlo / auto-blesk →
06 → 07 → E2 Zlyhanie Bluetooth → Skúsiť znova → E1b Offline certifikát → (obnovenie signálu) →
E1c Synchronizácia dokončená.

**Ďalšie okrajové stavy:** E1 Režim bez signálu, E3 Potvrdenie nepojazdného vozidla,
E3b Vyradenie + asistencia, E4 Pokus o odoslanie bez povinnej fotky (tlačidlo zablokované s
vysvetlením), E6 Žiadne nové poškodenie, E7 Dialóg „Naozaj chcete odísť?“ (späť z rozpracovaného
hlásenia), E8 Protokol priamo v aplikácii.

### Štruktúra kódu

```
src/
├── components/   # znovupoužiteľné komponenty dizajnového systému (Button, Tag, Notice, Card,
│                 #   Tabs, ChipGroup, RadioGroup, TextArea, Dialog, Toasts, AppHeader,
│                 #   CarSilhouette, PhotoView, Screen, SimulationPanel)
├── screens/      # jedna obrazovka = jeden modul (01–08, E0–E8), zdieľané hooky v common.tsx
├── state/        # globálny stav (React Context + useReducer), typy a navigácia (história obrazoviek)
├── data/mock.ts  # simulované lokálne dáta (vozidlo, jazda, zóny siluety, typy poškodení)
└── styles/       # tokens.css (premenné Simple Design System), global.css, components.css
```

### Postup vývoja (Figma Make → kód → Git)

1. **Figma Design (2. odovzdávka)** – digitálny prototyp na SDS, odkaz v „Nepovinných podkladoch“.
2. **Figma Make** – zo zadania prepísaného z obrazoviek 01–08 a E0–E8 a z odkazov na rámce
   a komponenty vo Figma Design vygeneroval Make React projekt (React 19, Vite, Tailwind).
   Export je nezmenený v priečinku [`figma-make/`](figma-make/) a dá sa spustiť samostatne:
   `cd figma-make && npm install && npm run dev`.
3. **Úpravy priamo v kóde** – finálny prototyp je v `src/`. Oproti výstupu Make:
   - 13 komponentov obrazoviek bolo v jednom súbore `Screens.tsx` (623 riadkov) → jedna obrazovka
     = jeden modul v `src/screens/`, zdieľané komponenty v `src/components/`;
   - Make prevzal z Figmy červené primárne tlačidlo „Ukončiť jazdu“ → Primary SDS, červená iba
     pre škody a deštruktívne akcie;
   - v offline režime Make zobrazoval polohu „Košice – Hlavná 48“ aj v garáži → poloha podľa
     toho, kde jazda skončila (OC Aupark, −2. podlažie);
   - Tailwind utility triedy → vlastné CSS s pomenovanými SDS tokenmi (`src/styles/tokens.css`);
   - doplnené: natívny `<dialog>` s uväznením fokusu, presun fokusu na `h1` pri zmene obrazovky,
     skip link, dvojstĺpcové rozloženie cez container queries.
4. **Git** – zmeny sú zaznamenané v histórii tohto repozitára.

Poznámka k poradiu: implementácia v `src/` vznikla skôr než export z Figma Make; Make som spustil
dodatočne a jeho výstup slúžil na porovnanie a kontrolu pokrytia obrazoviek. Zadaním požadované
poradie (najprv Make, potom úpravy) teda dodržané nebolo.

### Responzivita a prístupnosť

- Mobile-first rozloženie; od šírky 600 px kontajnera (container query) sa obsah obrazoviek delí do
  dvoch stĺpcov, od 1100 px sa simulačný panel presúva vedľa aplikácie.
- Lepkavá päta s akciami (palec dosiahne primárne tlačidlo), rešpektuje `safe-area-inset`.
- Všetky interaktívne prvky majú dotykovú plochu min. 44 × 44 px (WCAG 2.5.5), vrátane hotspotov
  na siluete.
- Sémantické prvky: `header`/`main`, nadpisy, `fieldset`/`legend`, natívne `radio`, `textarea`,
  `<dialog>` (uväznenie fokusu, Esc), skip link „Preskočiť na obsah“.
- Hotspoty siluety sú tlačidlá s textovým názvom zóny (`aria-label`, `aria-pressed`) – vybrané miesto
  sa navyše vypíše textom (`aria-live`).
- Záložky pohľadov podľa WAI-ARIA (`role="tablist"`, šípky vľavo/vpravo).
- Po zmene obrazovky sa fokus presunie na nadpis `h1`; chyby validácie majú `role="alert"` a fokus.
- Stav sa nikdy neoznačuje iba farbou (ikona + text), kontrast textu min. 4.5 : 1, viditeľný
  `:focus-visible` prstenec, `prefers-reduced-motion`.

### Dizajnový systém

Použitý je **Simple Design System** (rovnaký ako v digitálnom prototype). Farby, rozostupy,
zaoblenia a tiene sú v `src/styles/tokens.css` pod názvami SDS premenných (`--sds-color-…`,
`--sds-size-…`). Komponenty Button (Primary / Neutral / Danger / Subtle), Tag, Card, Radio Field,
Tabs a Dialog kopírujú varianty SDS. Vlastné komponenty vznikli len tam, kde SDS nič nemá:
2D silueta s hotspotmi, hľadáčik kamery a farebný progress bar režimu (modrá = online,
oranžová = offline, zelená = synchronizované).

---

## 4. Reflexia výsledku a zmeny oproti digitálnemu prototypu

Výsledkom je funkčný webový prototyp, v ktorom sa dá prejsť hlavný scenár (bežné odovzdanie
s nahlásením novej škody) aj problémový scenár (podzemná garáž bez signálu, zlyhanie Bluetooth,
neskoršia synchronizácia) vrátane všetkých okrajových stavov E0–E8 z 2. odovzdávky.

**Najdôležitejšie zmeny oproti digitálnemu prototypu (Figma Design):**

1. **Skutočné textové pole namiesto nakreslenej klávesnice.** V 2. testovaní účastníci U1 a U2
   nemohli písať do poľa „Pridať krátky popis“. Vo Figme som to „opravil“ overlayom s obrázkom
   klávesnice, čo bola len ilúzia. V implementácii je natívne `<textarea>` s rýchlymi frázami.
2. **Validácia namiesto slepých prechodov.** Vo Figme sa dalo pokračovať bez výberu miesta a typu
   (súhrn potom ukazoval „Nevybrané miesto • Nevybraný typ“). Teraz aplikácia vypíše, čo chýba,
   a presunie naň fokus; bez fotky je odovzdanie zablokované s vysvetlením (E4).
3. **Červená iba pre škody a deštruktívne akcie.** Vo Figme boli „Ukončiť jazdu“ aj „Nahlásiť
   nové poškodenie“ rovnako červené (`#EC221F`). Hlavná akcia je teraz tmavé Primary tlačidlo SDS.
4. **Stav režimu viditeľný na každej obrazovke** – farebný pruh a štítok v hlavičke
   (online / offline / synchronizované), nielen na offline obrazovkách.
5. **Dvojstĺpcové rozloženie pre tablet a desktop**, ktoré mobilný Figma prototyp neriešil.
6. **Simulačný panel.** V 2. odovzdávke som odmietol pomocné tlačidlá „Simulovať chybu E4 / E5“
   ako neprodukčné. V kóde sa však strata signálu, zlyhanie Bluetooth a zlé svetlo inak vyvolať
   nedajú, preto som ich vrátil – tentoraz v paneli jasne oddelenom od produktu.

**Ktoré pôvodné rozhodnutie sa ukázalo ako nesprávne:**

- **Zjednodušenie vozidla na „0 evidovaných škôd“.** Celý návrh z 1. odovzdávky stál na tom, aby
  vodič odlíšil staré škody od nových (PP01, scenár A s 2 existujúcimi škodami na ľavých dverách,
  povinné potvrdenie existujúcich škôd v konceptuálnom modeli). Vo finálnom Figma Design som pre
  jednoduchosť nechal auto bez evidovaných škôd a implementácia to prevzala. Hlavná hodnota
  aplikácie – ochrana pred cudzími škodami – sa tak v prototype vôbec neukáže; FigJam 2. odovzdávky
  pritom ešte opisuje 2 sivé piny potvrdzované 0/2 → 2/2, ktoré vo finálnom súbore nie sú.
- **„Oprava“ zistení vo Figme vizuálnym trikom.** Nakreslená klávesnica (zistenie U1, U2) pôsobila
  pri teste ako vyriešená, no nič neoverila. Pri implementácii sa ukázalo, že poctivejšie je
  testovať reálny vstup.
- **Nekonzistentné identifikátory príbehov.** V 1. odovzdávke boli PP03 = offline, PP04 = protokol,
  PP05 = závažná škoda; v 2. odovzdávke PP03 = fotodokumentácia, PP04 = offline, PP05 = protokol.
  Tento README používa číslovanie 2. odovzdávky (závažná škoda je súčasťou PP02 / E3), ale
  prečíslovanie sťažuje spätné sledovanie rozhodnutí.

**Ktorý problém zostal nevyriešený:**

- Existujúce škody (PP01) – pozri vyššie; chýbajú piny so starými škodami, archívna fotka a ich
  potvrdenie.
- Prototyp dovoľuje nahlásiť iba **jednu** novú škodu na jedno odovzdanie (otázka „Môže vodič
  označiť viac poškodení naraz?“ z 1. odovzdávky ostala otvorená).
- Offline režim: nie je doriešené, ako dlho môžu dáta čakať v telefóne, čo ak vodič aplikáciu
  zatvorí pred synchronizáciou, ani aká je právna platnosť lokálneho certifikátu.
- Kamera, kontrola ostrosti a Bluetooth zámok sú iba simulované.
- Pre čítačku obrazovky je silueta zoznam pomenovaných tlačidiel – priestorová informácia sa stráca.

**Čo by som testoval alebo zmenil v ďalšej iterácii:**

- Doplniť vozidlo s 2 evidovanými škodami a otestovať s 5 účastníkmi hlavnú hypotézu z
  1. odovzdávky: rozlíšia staré škody od nových a cítia sa chránení pred pokutou?
- Zmerať čas bežného odovzdania bez škody (cieľ z 1. odovzdávky < 60 s) a s jednou škodou.
- Test priamo v podzemnej garáži na reálnom telefóne (offline uzamknutie, synchronizácia).
- Viac škôd v jednom hlásení a test s čítačkou obrazovky (TalkBack / VoiceOver).

---

## 5. Deklarácia použitia generatívnej AI

- **Použitie generatívnej AI v 3. odovzdávke:** Áno.
- **Nástroje:** Claude (Anthropic, model Claude Opus 5.5) v aplikácii Claude Code; Figma Make
  (vygenerovanie React projektu z Figma Design na porovnanie, pozri časť „Postup vývoja“).
- **Na čo som AI použil:**
  1. Prečítanie zadania a podkladov z 1. a 2. odovzdávky (FigJam, Figma Design) a ich zhrnutie.
  2. Návrh štruktúry projektu (komponenty, obrazovky, stav) a napísanie zdrojového kódu
     v `src/` – React komponenty, CSS s tokenmi Simple Design System, prístupnostné atribúty,
     simulované dáta.
  3. Testovanie scenárov v prehliadači na šírkach 375, 768 a 1280 px a oprava nájdených chýb.
  4. Zadanie (prompt) pre Figma Make, export a porovnanie jeho výstupu s implementáciou.
  5. Text README vrátane reflexie (podľa obsahu mojich odovzdávok), Git commity a GitHub repozitár.
- **Kritické posúdenie – čo AI urobila zle a čo sa zmenilo:**
  - Prvý návrh reflexie tvrdil, že v 1. odovzdávke som plánoval kaskádové rozbaľovacie zoznamy.
    Nebola to pravda – už v 1. odovzdávke som zvolil siluetu (alternatíva A) a zoznamy zamietol.
    Text bol prepísaný podľa skutočného obsahu FigJam.
  - Plávajúce tlačidlo simulácie na mobile prekrývalo obsah – presunuté do pruhu nad aplikáciou.
  - Validačná chyba sa zobrazila mimo viditeľnej časti obrazovky – doplnené posunutie a fokus.
  - Po synchronizácii sa poloha auta zmenila z garáže na Hlavnú 48 – opravené samostatným stavom.
  - Do README sa dostal nepravdivý riadok o nemožnosti zmazať fotku – odstránený.
  - Pri kontrole sa zistilo, že PP01 (existujúce škody) nie je v prototype pokrytý – uvedené
    v reflexii namiesto toho, aby to README zamlčal.
- **Zodpovednosť:** návrh, výskum, testovanie s používateľmi a rozhodnutia z 1. a 2. odovzdávky sú
  moje. Kód v tejto odovzdávke vygenerovala AI podľa môjho digitálneho prototypu; výsledok som
  skontroloval a zodpovedám zaň.

---

## Nepovinné podklady

- FigJam (1. a 2. odovzdávka):
  <https://www.figma.com/board/qyVbuZSUdsOFL7UtGvGJ3C/UX-Martonik-Adam?node-id=67-302>
- Figma Design – digitálny prototyp:
  <https://www.figma.com/design/o1jAWgjE4zVb1C3oZiNs3Z/UX-Martonik-Adam---Prototyp--VW-Golf-BL123CD-?node-id=14-80>

### Podrobný prehľad zmien oproti digitálnemu prototypu

| Problém alebo zistenie | Vykonaná zmena | Zdroj rozhodnutia | Stav overenia |
| --- | --- | --- | --- |
| Do poľa „Pridať krátky popis“ sa nedalo písať (U1, U2) | Natívne `textarea` + rýchle frázy + diktovanie | 2. testovanie (stredná) | Overené v implementácii, netestované s používateľmi |
| Na siluete sa nedalo klikať kdekoľvek (U3) | 9 hotspotov × 4 pohľady, 44 px dotyková plocha, text vybranej zóny | 2. testovanie (vysoká) | Overené v implementácii |
| Pri okrajových stavoch chýbal kontext škody (U4) | Každá obrazovka E1–E8 uvádza miesto a typ škody | 2. testovanie (stredná) | Overené v implementácii |
| Offline sa nedalo pridať nové poškodenie (U5) | „+ Nahlásiť poškodenie (offline)“ na E0 aj E1 | 2. testovanie (kritická) | Overené v implementácii |
| Vo Figme bolo možné pokračovať bez výberu miesta/typu | Validácia so súhrnom chýb a presunom fokusu | Heuristická analýza (prevencia chýb) | Overené v implementácii |
| Červené primárne tlačidlo pletie význam | Červená len pre škody/deštruktívne akcie | SDS + konzistencia | Predpoklad, overiť testom |
| Stav siete viditeľný len na niektorých obrazovkách | Farebný progress bar + štítok režimu v hlavičke | Heuristika „viditeľnosť stavu systému“ | Predpoklad, overiť testom |
| Prototyp riešil iba mobil | Dvojstĺpcové rozloženie (container queries) | Zadanie (responzivita) | Overené v implementácii |
