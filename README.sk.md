# Scopone fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.1.3 · **Posledná aktualizácia:** 22. novembra 2026

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas rodiny hier Scopa/Scopone s talianskym balíčkom 40 kariet: 8 variantov, ktoré možno hrať proti UI, v jedinom offline súbore HTML.

**Online:** https://chiuta.github.io/Scopone-fara-frontiere/

![Snímka obrazovky](screenshot.en.png)

**Poznámka 2.0.1:** iba dokumentácia (sekcie Stav a Offline, CHANGELOG.md); kód aplikácie je nezmenený. Revízia odporučila funkciu nápovedy (už existuje: 💡 / kláves H) a pre túto aplikáciu nič iné.

## Čo to je

Atlas (15 listov: pôvod, pravidlá, regionálne rozdiely, aproximácie, zdroje) a skutočná hra proti lokálnemu súperovi s UI (heuristika / Monte Carlo, nie LLM). Farby (Denari, Coppe, Spade, Bastoni) sú nakreslené vo vlastnom SVG, bez kopírovania regionálnych balíčkov; existuje aj režim s francúzskymi farbami ♦♥♠♣ pre tých, ktorí balíček nepoznajú.

## Funkcie (overené v kóde a testoch)

- Engine oddelený od rozhrania (čisté funkcie: stav → legálne ťahy → nový stav), testovaný v Node.
- Vyčerpávajúci generátor legálnych zobratí (DFS s orezávaním), overený voči úplnému vyčísleniu 2^n.
- Výber zobratia: po výbere karty sa možné zobratia vopred vypíšu a karty na stole sa zvýraznia; ak existuje viac kombinácií, vyberiete si; karty na stole môžete aj označiť (validácia: výber musí byť legálne zobratie).
- Plné ovládanie klávesnicou: ← → karty, Enter/Medzerník vyberie, ↑ ↓ alebo 1–9 vyberú zobratie, Enter potvrdí, Esc zruší.
- **Nápoveda (💡 / kláves H)** na vašom ťahu: zvýrazní kartu a zobratie, ktoré by zvolila jednoduchá heuristika UI, aplikovaná iba na to, čo vidíte (nie na skryté karty). Používa samostatný generátor náhodných čísel, takže nemení zamiešanie ani ťahy UI; nezapočítava sa do štatistík a nezaručuje optimálny ťah. Texty sú vo všetkých 8 jazykoch.
- Bodovanie: scope, karty, denari, settebello, primiera (7=21, 6=18, eso=16, 5=15, 4=14, 3=13, 2=12, figúry=10; chýbajúca farba nedáva nič), voliteľné Re bello a Napola/Napoleone; Cirulla: bonusy za ruku/rozdávajúceho, piccola, grande, cappotto.
- Rozhranie v 8 jazykoch (RO/EN/FR/IT/ES/PT/DE/HU) s automatickou detekciou; dlhé texty v atlase: RO + EN (vo FR/IT/ES/PT/DE/HU sa zobrazuje angličtina s poznámkou „text v angličtine“). Zhoda kľúčov sa overuje skriptom.
- Miešanie pomocou `crypto.getRandomValues` (rejection sampling) alebo reprodukovateľné seed (mulberry32).
- Prístupnosť: aria-live, viditeľný fokus, ciele ≥44 px (okrem pevnej pilulky na dary v pätičke, skopírovanej zo série), kontrast ≥4,5:1 (zmeraný), `prefers-reduced-motion`, 390 px bez horizontálneho posúvania, `<noscript>`.

## Varianty

| Názov | Hrateľné? | ⚠ Aproximácie |
|---|---|---|
| Scopa (2 hráči) | áno | — (verné Pagatu; „chiamarsi fuori“ chýba) |
| Scopone 9 kariet + 4 na stole (4 hráči v pároch) | áno | ⚠ medzi zdrojmi je sporný iba NÁZOV (pozri nižšie); pravidlá sú tie zo zdrojov |
| Scopone 10 kariet, prázdny stôl (4 hráči) — „scientifico“ u Pagata/Aranzulla, „a 10 carte“ vo Wikipédii | áno | ⚠ sporný je iba NÁZOV; scopa na poslednej karte: voľba (predvolene sa nepočíta) |
| Scopa a 15 (verzie a a b podľa Pagata; b = rovnaká karta, súbor rovnakej hodnoty alebo súbor dávajúci 15) | áno | verzia 3 a „minimum kariet“ iba v atlase |
| Asso piglia tutto | áno | ⚠ pri viacerých esách na stole eso berie jedno podľa vášho výberu (Pagat to neuvádza) |
| Scopa d'assi (4 hráči, 10 kariet) | áno | ⚠ zdroje sa líšia v detailoch |
| Cirulla | áno | ⚠ bonusy sa ohlasujú automaticky; piccola/grande na základe jediného zhrnutia |
| Rubamazzo | áno | ⚠ regionálne pravidlá sa líšia, jednoduché UI |
| Scopa Bazzica, scalette/Napola, Sbarazzina/Piva, Scopa corsa, Chkobba, Hurrikan, Cicera/Cirullone | iba atlas | — |

O názvoch: „9 kariet každému a prázdny stôl“ je nemožné (4×9=36). Existujú dve hry: 9 kariet + 4 na stole a 10 kariet s prázdnym stolom. Pagat a jeden taliansky sprievodca (Aranzulla) nazývajú variant s 10 kartami „Scopone scientifico“; talianska a anglická Wikipédia nazývajú variant 9+4 „scientifico“ a variant s 10 kartami „Scopone a 10 carte“. Preto aplikácia označuje varianty podľa počtu kariet a značí ich ⚠. Body za handu nedávajú konštantný súčet 11; „11“ je cieľ hry (voliteľne 21).

## Používateľská príručka

1. Na karte „Atlas“ si prečítajte list variantu a stlačte „▶ Hrať“, alebo prejdite na „Hrať“.
2. Vyberte variant, úroveň UI, cieľ, voľby pravidiel; prázdne „Seed“ = náhodné miešanie. „▶ Začať zápas“.
3. Na svojom ťahu vyberte kartu zo svojej ruky; možné zobratia sa zobrazia nižšie a zvýraznia sa na stole. Vyberte jedno (kliknutím, ↑↓ alebo číslicou) a stlačte „Potvrdiť“ / Enter. Ak nie je žiadne zobratie, karta sa položí na stôl. Zobratie je povinné, keď je možné.
4. Na konci handy sa zobrazí tabuľka bodov; „Ďalšia handa“ alebo „Nový zápas“.
5. Voliteľné: „Zobraziť ruky UI“ (iba na učenie) a „Zobraziť odohrané karty“ (pomôcka pre pamäť).

## UI (úprimný popis)

Nie je to LLM. „Heuristika“: hodnota za ťah + odhad rizika scopa z nevidených kariet. „Monte Carlo“: determinizácia (možné rozdelenia nevidených kariet) + simulácie s heuristickou politikou. UI dostáva iba pozorovanie (stôl, vlastnú ruku, zahodené karty, počet kariet ostatných): test overuje, že pozorovania a rozhodnutia sú identické pri permutácii skrytých kariet. Namerané (nezávislý audit, 40 vzoriek s deterministickým rozpočtom práce, zápasy so striedaním miest, MC proti heuristike): Scopa 136/200 (68 % ±6,5), Scopone 9+4 103/160 (64 % ±7,4), Scopone 10 kariet 90/160 (56 % ±7,7 — výhoda nie je štatisticky preukázaná), Cirulla 100/150 (67 % ±7,5), Scopa d'assi 128/200 (64 % ±6,7), Scopa a 15 132/200 (66 % ±6,6), Asso piglia tutto 130/200 (65 % ±6,6; posledné tri s o niečo väčším rozpočtom); heuristika poráža náhodného súpera 185/200 v Scope. Nie je to hráč turnajovej úrovne. (Poznámka: pri 10 vzorkách na ťah MC v Scopone prehrával — 38 % a 31 %; preto je ich teraz až 40, obmedzených rozpočtom práce: v Chromiu ~99 % ťahov do ~115 ms, zriedka špička ~200 ms.)

## Testy (mimo balíka)

53 testov enginu (vrátane 500 zápasov UI proti UI v každom zo 7 variantov s ťahmi validovanými v každom kroku, invariant 40 kariet, skóre porovnané s nezávislou implementáciou, 60 000 porovnaní generátora s úplným vyčíslením), 17 UI testov Playwright (kompletný zápas cez rozhranie pre každý variant, CSP, sieť, mobil, klávesnica, kontrast, zablokovaný localStorage) a parita i18n.

## Súkromie a sieť

Žiadna sieť, účet ani telemetria; prísna CSP (`default-src 'none'`, skripty povolené iba podľa hashu SHA-256, bez `connect-src`). `localStorage` (v try/catch) iba pre jazyk, balíček, posledný variant, lokálne štatistiky. Odkazy Buy Me a Coffee v pätičke sa otvárajú iba po kliknutí (`rel=noopener`).

## Obmedzenia a upozornenia

- Pravidlá boli prečítané z Pagat.com, talianskej Wikipédie a talianskych sprievodcov; predpisy Talianskej federácie Scopone sa nepodarilo preštudovať.
- Kde sa zdroje líšia (názvy Scopone/scientifico — overené u Pagata, Aranzulla, Sisal, Wikipédie IT/EN; cieľ 11 vs 21; scopa na poslednej karte) list uvádza, čo bolo implementované; voľby sú sprístupnené.
- Cirulla a Rubamazzo majú aproximácie ⚠; UI nie je turnajovej úrovne.
- Karty sú originálne kresby, nie reprodukcie regionálnych balíčkov.

## Zdroje

pagat.com/fishing/scopa.html · scopone.html · cirulla.html · it.wikipedia.org (Scopone scientifico, Rubamazzetto) · en.wikipedia.org (Scopone) · aranzulla.it (Scopone scientifico) · sisal.it (Scopone) · qualcherisposta.it (Rubamazzo).

## Lokálne použitie

Stiahnite si `index.html` a otvorte ho v prehliadači; funguje bez internetu.

## Stav

Stabilná, verzia 2.0.1 (27. 10. 2026). 8 variantov je hrateľných proti lokálnemu UI (heuristika / Monte Carlo), s nápovedou (💡 / H), stratégom-trénerom, lokálnymi štatistikami a sieťovou hrou pre dvoch. Jednotný lokálny multiplayerový režim pre kartové hry je plánovaný, nie je implementovaný. Zmeny: `CHANGELOG.md`.

## Offline

Jediný súbor, `index.html`: bez CDN, bez externých písiem alebo skriptov, bez sledovania, bez účtov. Prísna CSP (`default-src 'none'`) blokuje sieťové pripojenia; service worker ukladá aplikáciu do vyrovnávacej pamäte na offline štart. Voliteľná hra pre dvoch spája hráčov priamo (WebRTC, manuálna signalizácia).

## Licencia

MIT — pozri súbor LICENSE

## Autor

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Zhrnutie v angličtine

Offline atlas rodiny Scopa/Scopone v jedinom súbore s talianskym balíčkom 40 kariet (originálne SVG farby, režim francúzskych farieb): 8 variantov hrateľných proti lokálnemu UI (Scopa, Scopone 9+4 ⚠názov, Scopone 10 kariet ⚠názov — zdroje sa nezhodujú, ktorý je „scientifico“, Scopa a 15, Asso piglia tutto ⚠, Scopa d'assi ⚠, Cirulla ⚠, Rubamazzo ⚠), 7 iba v atlase. Rozhranie v 8 jazykoch, dlhé texty RO+EN. Vyčerpávajúci generátor legálnych zobratí overený voči úplnému vyčísleniu; 500 zápasov UI proti UI na variant bez porušení. Bez siete, bez telemetrie. Licencia MIT.

## Nové funkcie (v1.1.0)

- **Sieťová hra pre dvoch** (tlačidlo „Hrať vo dvojici cez sieť“): zápas Scopone medzi dvoma ľuďmi, hostiteľ má miesto 0, hosť miesto 1. Rozdanie je pre oboch rovnaké (spoločné seed), ruka súpera zostáva skrytá, ťahy mimo poradia sa odmietajú, nápoveda UI je vypnutá. Spojenie sa nadväzuje priamo medzi dvoma prehliadačmi (WebRTC), bez nášho servera: vymieňate si dva texty (offer/answer), ako text alebo QR kód, cez ľubovoľný kanál podľa vlastného výberu. Predvolene sa nekontaktuje žiadny server STUN; STUN možno zadať ručne v okne pripojenia, iba ak si to želáte (je to jediný možný východ do siete a deje sa iba na vašu voľbu). Ak sa spojenie preruší, aplikácia to ukáže a môže pokračovať v hre zo záznamu ťahov.
- **Hlasové čítanie listov** (tlačidlo „Počúvať list“ v atlase): názov, pôvod a pravidlá, pomocou syntézy reči prehliadača (FFF.tts), s výberom hlasu v „O aplikácii“; ak hlas nie je, zobrazí sa správa, nie chyba. Dlhé texty sú v angličtine, preto sa čítajú anglickým hlasom (uvedené v aplikácii).
- **Spoločná súprava** (core, label, bundle, p2p, qr, tts): štítok verzie, záloha .fff.json s lokálnymi štatistikami.
- Nové texty sú vo všetkých 8 jazykoch (ro, en, fr, it, es, pt, hu, de); preklady fr/it/es/pt/hu/de sú automatické a nie sú overené rodenými hovorcami.
- Testy: `tests/fff-r8.test.mjs` (Playwright, sieť zablokovaná, dva kontexty prepojené cez skutočné dialógové okno, axe 0 porušení pri 1280 a 360 px).

## História / Zoznam zmien

### 1.2.5 — 2026-10-23

- Kľúče lokálneho úložiska teraz používajú predponu `scopone.` (`FFF.store.migrate` pri štarte, pred akýmkoľvek čítaním): existujúce dáta sa zachovajú automaticky a staré zálohy `.fff.json` sa stále dajú importovať.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: dotykové ciele a minimálna veľkosť textu; dotykové ciele a veľkosť textu opravené.

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu

### 14. októbra 2026 (v1.1.0)
- Nové: sieťová hra pre dvoch (WebRTC, bez servera), hlasové čítanie listov, spoločná súprava (štítok, záloha .fff.json), 8 jazykov pre nové funkcie, testy.

### 12. októbra 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii

### 11. októbra 2026
- Riadok pod výberom variantu v „Hrať“ zobrazoval počet hráčov v rumunčine v ostatných jazykoch („2 (3 or 4 in pairs: atlas only)“) a dvojité „⚠ ⚠“; teraz je preložený do všetkých 7 jazykov a pri aproximáciách sa zobrazuje jediné ⚠.
- Pilulka na dary („Support:“, ARIA štítky, titulky) teraz sleduje jazyk rozhrania (7 jazykov) a nezostáva v rumunčine.
- Tlačidlo **Nápoveda** (💡, kláves H) pre ťah hráča, vo všetkých hrateľných variantoch (vrátane Rubamazza) a v 7 jazykoch.
- Štítky v atlase (filter „Všetky“, počet hráčov, značky listov, ARIA štítky) sú teraz preložené do všetkých 7 jazykov, bez miešania RO/EN.
- Na obrazovkách ≤560 px je pilulka na dary predvolene malé tlačidlo ♥ (rozbalí sa dotykom/Medzerníkom) a stránka má spodný okraj.
- Štruktúra: `nav` bez roly `tablist` na samotnom orientačnom bode (tablist je vnútri), `aside` pre dary, nadpisy h1→h2 v poradí, h1 aj v zobrazení „Hrať“ (axe: 0 porušení vo všetkých 4 zobrazeniach); hash CSP skriptu bol prepočítaný.
