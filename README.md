# UX Martonik Adam – Odovzdanie zdieľaného vozidla (implementovaný prototyp)

3. odovzdávka predmetu *Používateľské rozhrania a používateľský zážitok* (KPI FEI TUKE).

Mobilná webová aplikácia pre vodiča zdieľaného auta (VW Golf, EČV BL 123CD), ktorá ho prevedie
ukončením jazdy, kontrolou stavu vozidla, nahlásením a nafotením novej škody a uzamknutím auta –
aj **bez mobilného signálu v podzemnej garáži** (uzamknutie cez Bluetooth, lokálny certifikát a
synchronizácia po obnovení signálu).

Prototyp vygeneroval **Figma Make** z môjho digitálneho prototypu vo Figma Design. Je to React
projekt (**React 19, TypeScript, Vite**) s dizajnovými tokenmi **Simple Design System** ako CSS
premennými. Dáta a senzory (signál, Bluetooth, kamera) sú simulované lokálne – backend ani databáza
nie sú potrebné.

---

## 1. Inštalácia a spustenie

Požiadavky: [Node.js](https://nodejs.org/) 20 alebo novší a npm (alebo pnpm).

```bash
git clone https://github.com/adam-martonik/ux-odovzdanie-vozidla.git
cd ux-odovzdanie-vozidla
npm install
npx vite --port 5173
```

Aplikácia beží na <http://localhost:5173>. (Skript `npm run dev` funguje tiež, ale konfigurácia
z Figma Make predvolene používa port 8443.) Najlepšie sa skúša v mobilnom zobrazení
(DevTools → Toggle device toolbar).

Produkčný build: `npm run build` (výstup v `dist/`), náhľad buildu: `npx vite preview`.

### Ovládanie simulácie

Vedľa telefónu (na mobile pod ním) je panel **Simulácia prototypu** označený „Nie je súčasťou
produktu“. Nahrádza senzory telefónu a vozidla:

| Ovládač | Čo simuluje |
| --- | --- |
| Scenár 1 · hlavný / Scenár 2 · garáž | Reštart do hlavného scenára (online) alebo do garáže bez signálu |
| Mobilný signál | Online / garáž bez signálu |
| Zlyhanie Bluetooth | Vozidlo sa pri offline odovzdaní nepodarí uzamknúť na prvý pokus |
| Zlé svetlo | Kamera a náhľad upozornia na málo svetla, automatický blesk a možné rozmazanie |

---

## 2. Videoprezentácia

**Video (YouTube, Unlisted, max. 3 min):** <https://youtu.be/JHaSJUpq76U>

Video ukazuje hlavný scenár, problémový scenár (garáž bez signálu + zlyhanie Bluetooth) a
responzivitu (mobil → tablet → desktop).

---

## 3. Implementované scenáre

Identifikátory používateľských príbehov sú podľa 2. odovzdávky.

| ID | Používateľský príbeh |
| --- | --- |
| PP01 | Overenie existujúcich škôd – počet evidovaných škôd pred jazdou (v prototype 0, pozri reflexiu) |
| PP02 | Nahlásenie nového poškodenia ťuknutím na jednu z 9 zón na 2D siluete a výber typu zo 6 možností |
| PP03 | Fotodokumentácia – kamera s vodiacim rámom, upozornenie na zlé svetlo, povinná fotka |
| PP04 | Offline ukončenie v podzemnej garáži – lokálne uloženie a zámok cez Bluetooth |
| PP05 | Digitálny preberací protokol #CS-2026-8412 v aplikácii aj e-mailom |

**Scenár 1 – hlavný (bežné odovzdanie s nahlásením novej škody):**
Koniec jazdy → Kontrola vozidla → Nové poškodenie (miesto, typ, závažnosť, popis) → Odfotiť
poškodenie → Náhľad fotky → Súhrn odovzdania → Odovzdanie úspešné → Protokol o odovzdaní.

**Scenár 2 – problémový (podzemná garáž bez signálu):**
Scenár 2 · garáž → Ukončiť jazdu offline → Kontrola vozidla (offline) → Nahlásiť poškodenie
(offline) → kamera so zlým svetlom → Súhrn → *Vozidlo sa nepodarilo uzamknúť* (Bluetooth) →
Skúsiť uzamknúť znova → Vozidlo odovzdané offline (lokálny certifikát #OFF-2026-8412) →
Simulovať obnovenie signálu → Synchronizácia dokončená → Protokol.

**Ďalšie okrajové stavy:** validácia chýbajúceho miesta a typu poškodenia (chyba dostane fokus),
odovzdanie nového poškodenia bez fotky je zablokované s vysvetlením, závažné poškodenie →
potvrdenie „Je vozidlo skutočne nepojazdné?“ → vozidlo odstavené + asistencia, dialóg „Naozaj
chcete odísť?“ pri návrate z rozpracovaného hlásenia, skrátený tok bez novej škody (bez fotenia).

### Štruktúra kódu

```
src/
├── App.tsx                      # výber aktuálnej obrazovky, rozloženie, aria-live oznámenia
├── components/
│   ├── PrototypeContext.tsx     # globálny stav (React Context + useReducer), história obrazoviek
│   ├── Screens.tsx              # 13 obrazoviek prototypu
│   ├── UI.tsx                   # komponenty SDS: Button, Card, Tag, RadioField, Tabs, Dialog,
│   │                            #   StatusBanner, ScreenHeader, ScreenBody, ikony
│   ├── CarMap.tsx               # 2D silueta vozidla so zónami a prepínaním 4 pohľadov
│   └── Simulator.tsx            # panel Simulácia prototypu
├── index.css                    # tokeny Simple Design System (--sds-…) a štýly komponentov
└── main.tsx
public/assets/                   # SVG siluety vozidla z Figma Design
.figma/                          # konfigurácia Figma Make (vite.config.ts z nej číta site.json)
```

### Postup vývoja (Figma Design → Figma Make → Git)

1. **Figma Design (2. odovzdávka)** – digitálny prototyp na Simple Design System.
2. **Figma Make** – dostal zadanie prepísané z obrazoviek 01–08 a E0–E8 a odkazy na rámce a
   komponenty vo Figma Design, z ktorých si načítal vizuálny jazyk. Vygeneroval React projekt.
3. **Export** – kód z Make (Files → Download code) je bez úprav v koreni tohto repozitára.
4. **Git** – história repozitára. Pôvodne vznikla aj samostatná ručná implementácia, ktorú som
   napokon odstránil a ponechal iba výstup z Figma Make; je dostupná v histórii Gitu
   (commit `34715bd`).

V exporte z Make zatiaľ nie sú ďalšie ručné úpravy kódu – nedostatky, ktoré by bolo treba
opraviť, sú uvedené v reflexii.

### Responzivita a prístupnosť

- Mobile-first rozloženie; od šírky 600 px je telefón a simulačný panel vedľa seba a obsah
  obrazoviek sa delí do dvoch stĺpcov.
- Akcie sú v päte obrazovky (palec dosiahne primárne tlačidlo).
- Po zmene obrazovky sa fokus presunie na nadpis `h1`; chyba validácie má `role="alert"` a
  dostane fokus; oznámenia (napr. „Fotografia bola uložená lokálne“) idú cez `aria-live`.
- Záložky pohľadov majú `role="tab"` a `aria-selected`, čipy typu poškodenia `aria-pressed`,
  dialóg `role="alertdialog"` s `aria-modal`, tlačidlo späť má `aria-label`.
- Ikony sú doplnené textom (stav sa neoznačuje iba farbou), rešpektuje sa
  `prefers-reduced-motion`.

### Dizajnový systém

Použitý je **Simple Design System** (rovnaký ako v digitálnom prototype). Farby, rozostupy a
zaoblenia sú v `src/index.css` ako premenné `--sds-color-…`, `--sds-space-…`. Komponenty Button
(Primary / Neutral / Danger / Subtle), Tag, Card, Radio Field, Tabs a Dialog zodpovedajú
variantom SDS. Vlastné prvky sú len tam, kde SDS nič nemá: 2D silueta vozidla so zónami,
hľadáčik kamery a panel simulácie.

---

## 4. Reflexia výsledku a zmeny oproti digitálnemu prototypu

Výsledkom je funkčný webový prototyp vygenerovaný Figma Make, v ktorom sa dá prejsť hlavný
scenár aj problémový scenár v garáži bez signálu vrátane zlyhania Bluetooth a synchronizácie.

**Najdôležitejšie zmeny oproti digitálnemu prototypu (Figma Design):**

1. **Skutočné textové pole namiesto nakreslenej klávesnice.** V 2. testovaní účastníci U1 a U2
   nemohli písať do poľa „Pridať krátky popis“. Vo Figme som to „opravil“ overlayom s obrázkom
   klávesnice. V implementácii je natívne `<textarea>` s rýchlymi frázami.
2. **Validácia namiesto slepých prechodov.** Vo Figme sa dalo pokračovať bez výberu miesta a typu
   (súhrn potom ukazoval „Nevybrané miesto • Nevybraný typ“). Teraz aplikácia vypíše, čo chýba,
   a bez fotky nedovolí odovzdať nové poškodenie.
3. **Offline stav priamo v toku** – namiesto samostatnej obrazovky E0/E1 sa offline režim zobrazí
   ako výstražný pruh a stav v hornej lište („Bez signálu · BLE“) na každej obrazovke.
4. **Responzívne rozloženie** pre tablet a desktop, ktoré mobilný Figma prototyp neriešil.
5. **Simulačný panel.** V 2. odovzdávke som odmietol pomocné tlačidlá „Simulovať chybu E4 / E5“
   ako neprodukčné. V kóde sa však strata signálu, zlyhanie Bluetooth a zlé svetlo inak vyvolať
   nedajú, preto sú v paneli jasne oddelenom od produktu.

**Ktoré pôvodné rozhodnutie sa ukázalo ako nesprávne:**

- **Zjednodušenie vozidla na „0 evidovaných škôd“.** Celý návrh z 1. odovzdávky stál na tom, aby
  vodič odlíšil staré škody od nových (PP01, scenár A s 2 existujúcimi škodami na ľavých dverách).
  Vo finálnom Figma Design som pre jednoduchosť nechal auto bez evidovaných škôd a Figma Make to
  prevzal. Hlavná hodnota aplikácie – ochrana pred cudzími škodami – sa tak v prototype neukáže.
- **„Oprava“ zistení vo Figme vizuálnym trikom.** Nakreslená klávesnica (U1, U2) pôsobila pri teste
  ako vyriešená, no nič neoverila.
- **Červené primárne tlačidlo.** „Ukončiť jazdu“ aj „Nahlásiť nové poškodenie“ sú červené
  (Danger) – Make to verne prevzal z Figmy. Červená tak mieša význam „pokračuj“ a „pozor, škoda“.
- **Nekonzistentné identifikátory príbehov.** V 1. odovzdávke boli PP03 = offline, PP04 = protokol,
  PP05 = závažná škoda; v 2. odovzdávke PP03 = fotodokumentácia, PP04 = offline, PP05 = protokol.
- **Poradie práce.** Najprv som prototyp písal ručne a Figma Make spustil až potom; ručnú
  implementáciu som napokon zahodil. Správne poradie (Make → úpravy kódu) by ušetrilo prácu.

**Ktorý problém zostal nevyriešený:**

- Existujúce škody (PP01) – chýbajú piny so starými škodami, archívna fotka a ich potvrdenie.
- Na obrazovke „Koniec jazdy“ v garáži sa stále ukazuje adresa „Košice – Hlavná 48“, hoci pruh
  hovorí o garáži OC Aupark.
- Prepínač 4 pohľadov iba otáča a zmenšuje tú istú siluetu zhora a zóny ostávajú na rovnakých
  miestach – pohľady zboku, spredu a zozadu nie sú skutočné.
- Po synchronizácii protokol uvádza miesto „Košice – Hlavná 48“ a „Diaľkové“ uzamknutie, hoci auto
  stojí v garáži a bolo zamknuté cez Bluetooth.
- Po zlyhaní Bluetooth opakovaný pokus vždy uspeje; zlé svetlo iba upozorní, záber sa
  automaticky neopakuje.
- Prepínače v simulačnom paneli nemajú prístupný názov (čítačka ich ohlási len ako „on“) a stránka
  má `lang="en"` a titulok „Figma Make App“.
- Všetkých 13 obrazoviek je v jednom súbore `Screens.tsx` – pri ďalšom raste by bolo treba
  rozdeliť ich do modulov.
- Nahlásiť sa dá iba jedna nová škoda; nie je doriešené, ako dlho môžu dáta čakať v telefóne
  offline ani aká je právna platnosť lokálneho certifikátu.

**Čo by som testoval alebo zmenil v ďalšej iterácii:**

- Opraviť nedostatky vyššie priamo v kóde (adresa v garáži a v protokole, skutočné pohľady na auto, `lang="sk"`, názvy prepínačov,
  Primary namiesto Danger pre hlavnú akciu, obrazovky do samostatných súborov).
- Doplniť vozidlo s 2 evidovanými škodami a otestovať s 5 účastníkmi hlavnú hypotézu z
  1. odovzdávky: rozlíšia staré škody od nových a cítia sa chránení pred pokutou?
- Zmerať čas bežného odovzdania bez škody (cieľ z 1. odovzdávky < 60 s) a s jednou škodou.
- Test priamo v podzemnej garáži na reálnom telefóne a test s čítačkou obrazovky.

---

## 5. Deklarácia použitia generatívnej AI

- **Použitie generatívnej AI v 3. odovzdávke:** Áno.
- **Nástroje:** Figma Make (vygenerovanie celého React prototypu z Figma Design); Claude
  (Anthropic, model Claude Opus 5.5) v aplikácii Claude Code.
- **Na čo som AI použil:**
  1. Figma Make vygeneroval zdrojový kód prototypu (obrazovky, stav, komponenty, štýly).
  2. Claude prečítal zadanie a podklady z 1. a 2. odovzdávky (FigJam, Figma Design), napísal
     zadanie pre Figma Make, stiahol a skontroloval export, pripravil Git repozitár, napísal text
     README vrátane reflexie a pripravil automatizované nahrávanie videa.
- **Kritické posúdenie – čo AI urobila zle a čo sa zmenilo:**
  - Prvý návrh reflexie tvrdil, že v 1. odovzdávke som plánoval kaskádové rozbaľovacie zoznamy.
    Nebola to pravda – už v 1. odovzdávke som zvolil siluetu (alternatíva A). Text bol opravený
    podľa skutočného obsahu FigJam.
  - Figma Make prevzal z Figmy červené primárne tlačidlo a v garáži ukazuje nesprávnu adresu;
    nedostatky sú uvedené v reflexii.
  - Ručnú implementáciu, ktorú Claude napísal pred spustením Figma Make, som odstránil a
    ponechal iba výstup z Figma Make.
- **Zodpovednosť:** návrh, výskum, testovanie s používateľmi a rozhodnutia z 1. a 2. odovzdávky sú
  moje. Kód vygenerovala AI podľa môjho digitálneho prototypu; výsledok som skontroloval a
  zodpovedám zaň.

---

## Nepovinné podklady

- FigJam (1. a 2. odovzdávka):
  <https://www.figma.com/board/qyVbuZSUdsOFL7UtGvGJ3C/UX-Martonik-Adam?node-id=67-302>
- Figma Design – digitálny prototyp:
  <https://www.figma.com/design/o1jAWgjE4zVb1C3oZiNs3Z/UX-Martonik-Adam---Prototyp--VW-Golf-BL123CD-?node-id=14-80>

### Podrobný prehľad zmien oproti digitálnemu prototypu

| Problém alebo zistenie | Vykonaná zmena | Zdroj rozhodnutia | Stav overenia |
| --- | --- | --- | --- |
| Do poľa „Pridať krátky popis“ sa nedalo písať (U1, U2) | Natívne `textarea` + rýchle frázy | 2. testovanie (stredná) | Overené v implementácii, netestované s používateľmi |
| Na siluete sa nedalo klikať kdekoľvek (U3) | 9 klikateľných zón na siluete | 2. testovanie (vysoká) | Čiastočne – pohľady zboku/spredu/zozadu sú len otočená silueta |
| Pri okrajových stavoch chýbal kontext škody (U4) | Súhrn a protokol uvádzajú typ a miesto škody | 2. testovanie (stredná) | Čiastočne – chybové obrazovky Bluetooth kontext neuvádzajú |
| Offline sa nedalo pridať nové poškodenie (U5) | „+ Nahlásiť poškodenie (offline)“ na kontrole vozidla | 2. testovanie (kritická) | Overené v implementácii |
| Vo Figme bolo možné pokračovať bez výberu miesta/typu | Validácia s presunom fokusu na chybu | Heuristika (prevencia chýb) | Overené v implementácii |
| Offline stav mal vlastné obrazovky E0/E1 | Výstražný pruh a stav v hornej lište | Konzistencia toku | Predpoklad, overiť testom |
| Prototyp riešil iba mobil | Dvojstĺpcové rozloženie od 600 px | Zadanie (responzivita) | Overené v implementácii |
