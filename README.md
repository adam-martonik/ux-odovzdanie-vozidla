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
git clone <URL-TOHTO-REPOZITÁRA>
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

**Video (YouTube, Unlisted, max. 3 min):** <DOPLNIŤ-ODKAZ-NA-VIDEO>

Video ukazuje hlavný scenár, problémový scenár (garáž bez signálu + zlyhanie Bluetooth) a
responzivitu (mobil → tablet → desktop).

---

## 3. Implementované scenáre

Identifikátory používateľských príbehov sú prevzaté z 1. odovzdávky.

| ID | Používateľský príbeh |
| --- | --- |
| PP01 | Overenie existujúcich škôd – odlíšenie svojich škôd od cudzích (0 € spoluúčasť) |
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

> ⚠️ *Návrh textu – autor ho musí skontrolovať a doplniť vlastnými skúsenosťami pred odovzdaním.*

**Najdôležitejšie zmeny oproti digitálnemu prototypu (Figma):**

1. **Skutočné textové pole namiesto simulovanej klávesnice.** V 2. testovaní účastníci U1 a U2
   nemohli písať do poľa „Pridať krátky popis“. Overlay s nakreslenou klávesnicou bol len
   náplasťou; v implementácii je natívne `<textarea>` s rýchlymi frázami a (simulovaným)
   diktovaním.
2. **Validácia namiesto „slepých“ prechodov.** Vo Figme sa dalo pokračovať aj bez výberu miesta a
   typu. Teraz aplikácia vypíše, čo chýba, a presunie naň fokus.
3. **Červená farba iba pre škody a deštruktívne akcie.** Primárne tlačidlo „Ukončiť jazdu“ bolo
   v prototype červené, rovnako ako „Nahlásiť poškodenie“. Červená teraz znamená výhradne škodu /
   nebezpečenstvo, hlavná akcia je tmavé Primary tlačidlo podľa SDS.
4. **Stav režimu viditeľný v celej aplikácii** – farebný progress bar a štítok v hlavičke
   (online / offline / synchronizované) namiesto stavu iba na niektorých obrazovkách.
5. **Rozloženie pre tablet a desktop** (dve stĺpce), ktoré mobilný Figma prototyp neriešil.

**Ktoré pôvodné rozhodnutie sa ukázalo ako nesprávne:**
Pôvodne (1. odovzdávka) som počítal s tým, že vodič popíše poškodenie hlavne textom a výberom z
kaskádových zoznamov. Testovanie ukázalo, že vodiči v strese a v garáži nechcú písať – rýchlejšie a
presnejšie je ťuknúť na siluetu, vybrať čip a odfotiť. Text je preto iba voliteľný doplnok.
Za nesprávne považujem aj použitie červenej farby pre hlavné tlačidlo, ktoré miešalo význam
„pokračuj“ a „pozor, škoda“.

**Ktorý problém zostal nevyriešený:**
- Kontrola kvality fotky (rozmazanie, svetlo) a Bluetooth zámok sú iba simulované – nevieme, ako
  presne a rýchlo by fungovali na reálnom telefóne v garáži.
- Silueta je pre používateľov čítačky obrazovky prístupná ako zoznam pomenovaných tlačidiel, ale
  priestorová informácia („kde na aute“) sa tým stráca.
- Nie je doriešené, čo sa stane pri konflikte offline dát (napr. vozidlo medzitým nahlásil iný
  vodič) a aká je právna platnosť lokálneho certifikátu do synchronizácie.

**Čo by som testoval alebo zmenil v ďalšej iterácii:**
- Test s 5 vodičmi na reálnom telefóne priamo v podzemnej garáži – meranie času nahlásenia škody
  (cieľ < 60 s) a úspešnosti offline uzamknutia.
- Či používatelia chápu tlačidlo „Odfotiť neskôr“ a zablokované odovzdanie (E4), alebo ho budú
  považovať za chybu.
- Test s čítačkou obrazovky (TalkBack / VoiceOver) a s veľkým písmom.
- Skutočné fotenie cez `getUserMedia` a automatickú detekciu ostrosti namiesto simulácie.

---

## 5. Deklarácia použitia generatívnej AI

> ⚠️ *Doplňte podľa pravidiel predmetu (ai.html) a podľa toho, ako ste AI skutočne použili.*

- **Použitie generatívnej AI:** Áno.
- **Nástroje:** Claude (Anthropic) v aplikácii Claude Code; v 1. a 2. odovzdávke Google
  Antigravity (Gemini) a Figma AI / Figma Make podľa deklarácie v FigJam.
- **Účel v 3. odovzdávke:** prečítanie obrazoviek digitálneho prototypu z Figma Design a ich
  prepis do React komponentov, návrh štruktúry projektu (komponenty / obrazovky / stav), CSS
  s tokenmi Simple Design System, prístupnostné atribúty a prvý návrh textu README a reflexie.
- **Kritické posúdenie:** výstup som prešiel, otestoval v prehliadači (mobil 375 px, tablet
  768 px, desktop 1280 px) a upravil. *(Doplňte konkrétne návrhy AI, ktoré ste odmietli alebo
  zmenili, a prečo.)*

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
