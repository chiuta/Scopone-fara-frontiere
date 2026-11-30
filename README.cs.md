# Scopone fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.1.3 · **Poslední aktualizace:** 22. 11. 2026

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas rodiny her Scopa/Scopone s italským 40listým balíčkem: 8 variant hratelných proti umělé inteligenci, v jediném offline souboru HTML.

**Živě:** https://chiuta.github.io/Scopone-fara-frontiere/

![Snímek obrazovky](screenshot.en.png)

**Poznámka 2.0.1:** pouze dokumentace (sekce Stav a Offline, CHANGELOG.md); kód aplikace je beze změny. Recenze doporučila funkci nápovědy (již přítomna: 💡 / klávesa H) a pro tuto aplikaci nic dalšího.

## Co to je

Atlas (15 listů: původ, pravidla, regionální rozdíly, aproximace, zdroje) a skutečná hra proti místnímu soupeři s umělou inteligencí (heuristika / Monte Carlo, nikoli LLM). Barvy (Denari, Coppe, Spade, Bastoni) jsou nakresleny vlastním SVG, bez kopírování regionálních balíčků; existuje také režim s francouzskými barvami ♦♥♠♣ pro ty, kdo balíček neznají.

## Funkce (ověřeno v kódu a testech)

- Herní jádro oddělené od rozhraní (čisté funkce: stav → legální tahy → nový stav), testované v Node.
- Vyčerpávající generátor legálních zisků (DFS s ořezáváním), ověřený proti vyčerpávajícímu výčtu 2^n.
- Výběr zisku: po výběru karty se možné zisky předem vypíší a karty na stole se zvýrazní; pokud existuje více kombinací, vyberete; karty na stole můžete také zaškrtávat (validace: výběr musí být legální zisk).
- Plné ovládání klávesnicí: ← → karty, Enter/mezerník vybírá, ↑ ↓ nebo 1–9 volí zisk, Enter potvrzuje, Esc ruší.
- **Nápověda (💡 / klávesa H)** na vašem tahu: zvýrazní kartu a zisk, které by zvolila jednoduchá heuristika AI, aplikovaná jen na to, co vidíte (nikoli na skryté karty). Používá samostatný generátor náhodných čísel, takže nemění zamíchání ani tahy AI; nezapočítává se do statistik a nezaručuje optimální tah. Texty jsou ve všech 8 jazycích.
- Bodování: scope, karty, denari, settebello, primiera (7=21, 6=18, Eso=16, 5=15, 4=14, 3=13, 2=12, figury=10; chybějící barva nedává nic), volitelně Re bello a Napola/Napoleone; Cirulla: bonusy za ruku/rozdávajícího, piccola, grande, cappotto.
- Rozhraní v 8 jazycích (RO/EN/FR/IT/ES/PT/DE/HU) s automatickou detekcí; dlouhé texty v atlasu: RO + EN (ve FR/IT/ES/PT/DE/HU se zobrazuje angličtina s poznámkou „text v angličtině“). Shoda klíčů se ověřuje skriptem.
- Míchání pomocí `crypto.getRandomValues` (rejection sampling) nebo reprodukovatelným seedem (mulberry32).
- Přístupnost: aria-live, viditelný fokus, cíle ≥44 px (kromě pevné darovací pilulky v patičce, převzaté ze série), kontrast ≥4,5:1 (naměřeno), `prefers-reduced-motion`, 390 px bez vodorovného posuvu, `<noscript>`.

## Varianty

| Název | Hratelné? | ⚠ Aproximace |
|---|---|---|
| Scopa (2 hráči) | ano | — (věrná Pagatu; chybí „chiamarsi fuori“) |
| Scopone 9 karet + 4 na stole (4 hráči v párech) | ano | ⚠ mezi zdroji je sporný pouze NÁZEV (viz níže); pravidla jsou ta ze zdrojů |
| Scopone 10 karet, prázdný stůl (4 hráči) — „scientifico“ u Pagata/Aranzulla, „a 10 carte“ na Wikipedii | ano | ⚠ sporný je pouze NÁZEV; scopa na poslední kartu: volba (ve výchozím nastavení se nepočítá) |
| Scopa a 15 (verze a a b od Pagata; b = stejná karta, sada stejné hodnoty nebo sada, která dává 15) | ano | verze 3 a „minimum karet“ pouze v atlasu |
| Asso piglia tutto | ano | ⚠ při více esech na stole eso bere jedno podle vaší volby (Pagat to neuvádí) |
| Scopa d'assi (4 hráči, 10 karet) | ano | ⚠ zdroje se v detailech liší |
| Cirulla | ano | ⚠ bonusy se vyhlašují automaticky; piccola/grande podle jediného souhrnu |
| Rubamazzo | ano | ⚠ proměnlivá regionální pravidla, jednoduchá AI |
| Scopa Bazzica, scalette/Napola, Sbarazzina/Piva, Scopa corsa, Chkobba, Hurrikan, Cicera/Cirullone | pouze atlas | — |

K názvům: „9 karet každému a prázdný stůl“ je nemožné (4×9=36). Existují dvě hry: 9 karet + 4 na stole a 10 karet s prázdným stolem. Pagat a jeden italský průvodce (Aranzulla) nazývají variantu s 10 kartami „Scopone scientifico“; italská a anglická Wikipedie nazývají „scientifico“ variantu 9+4 a tu s 10 kartami „Scopone a 10 carte“. Proto aplikace varianty označuje počtem karet a opatřuje je značkou ⚠. Body za handu nedávají konstantní součet 11; „11“ je cíl hry (volitelně 21).

## Uživatelská příručka

1. Na kartě „Atlas“ si přečtěte list varianty a stiskněte „▶ Hrát“, nebo přejděte na „Hrát“.
2. Zvolte variantu, úroveň AI, cíl, volby pravidel; prázdný „Seed“ = náhodné zamíchání. „▶ Zahájit zápas“.
3. Na svém tahu vyberte kartu z ruky; možné zisky se objeví níže a jsou zvýrazněny na stole. Vyberte jeden (kliknutím, ↑↓ nebo číslicí) a stiskněte „Potvrdit“ / Enter. Pokud zisk neexistuje, karta se položí na stůl. Zisk je povinný, kdykoli je možný.
4. Na konci handy se objeví tabulka bodů; „Další handa“ nebo „Nový zápas“.
5. Volitelně: „Ukázat ruce AI“ (pouze pro učení) a „Ukázat odehrané karty“ (pomůcka paměti).

## AI (upřímný popis)

Není to LLM. „Heuristika“: hodnota za tah + odhad rizika scopy z neviděných karet. „Monte Carlo“: determinizace (možná rozdělení neviděných karet) + simulace s heuristickou politikou. AI dostává pouze pozorování (stůl, vlastní ruku, odhozené karty, počet karet ostatních): test ověřuje, že pozorování a rozhodnutí jsou totožná, když se skryté karty zpermutují. Naměřeno (nezávislý audit, 40 vzorků s deterministickým pracovním rozpočtem, zápasy se střídáním míst, MC proti heuristice): Scopa 136/200 (68 % ±6,5), Scopone 9+4 103/160 (64 % ±7,4), Scopone 10 karet 90/160 (56 % ±7,7 — výhoda není statisticky prokázána), Cirulla 100/150 (67 % ±7,5), Scopa d'assi 128/200 (64 % ±6,7), Scopa a 15 132/200 (66 % ±6,6), Asso piglia tutto 130/200 (65 % ±6,6; poslední tři s o něco větším rozpočtem); heuristika poráží náhodného soupeře 185/200 ve Scopě. Není to hráč turnajové úrovně. (Poznámka: s 10 vzorky na tah MC ve Scopone prohrávalo — 38 % a 31 %; proto je nyní až 40, omezeno pracovním rozpočtem: v Chromiu ~99 % tahů pod ~115 ms, vzácně špička ~200 ms.)

## Testy (mimo balíček)

53 testů jádra (včetně 500 zápasů AI proti AI v každé ze 7 variant s tahy ověřenými v každém kroku, invariantu 40 karet, skóre porovnaného s nezávislou implementací, 60 000 porovnání generátoru s vyčerpávajícím výčtem), 17 testů UI v Playwrightu (kompletní zápas přes UI pro každou variantu, CSP, síť, mobil, klávesnice, kontrast, zablokované localStorage) a shoda i18n.

## Soukromí a síť

Žádná síť, účet ani telemetrie; přísná CSP (`default-src 'none'`, skripty povoleny pouze podle hashe SHA-256, žádné `connect-src`). `localStorage` (v try/catch) pouze pro jazyk, balíček, poslední variantu, místní statistiky. Odkazy Buy Me a Coffee v patičce se otevírají pouze po kliknutí (`rel=noopener`).

## Omezení a upozornění

- Pravidla byla převzata z Pagat.com, italské Wikipedie a italských průvodců; předpisy Italské federace Scopone nebylo možné konzultovat.
- Tam, kde se zdroje liší (názvy Scopone/scientifico — ověřeno u Pagata, Aranzully, Sisalu, Wikipedie IT/EN; cíl 11 vs 21; scopa na poslední kartu), list uvádí, co bylo implementováno; volby jsou zpřístupněny.
- Cirulla a Rubamazzo mají aproximace ⚠; AI není na turnajové úrovni.
- Karty jsou původní kresby, nikoli reprodukce regionálních balíčků.

## Zdroje

pagat.com/fishing/scopa.html · scopone.html · cirulla.html · it.wikipedia.org (Scopone scientifico, Rubamazzetto) · en.wikipedia.org (Scopone) · aranzulla.it (Scopone scientifico) · sisal.it (Scopone) · qualcherisposta.it (Rubamazzo).

## Místní použití

Stáhněte `index.html` a otevřete jej v prohlížeči; funguje bez internetu.

## Stav

Stabilní, verze 2.0.1 (27. 10. 2026). 8 variant je hratelných proti místní AI (heuristika / Monte Carlo), s nápovědou (💡 / H), strategickým koučem, místními statistikami a hrou dvou hráčů po síti. Sjednocený místní multiplayer napříč kartními hrami je plánován, není implementován. Změny: `CHANGELOG.md`.

## Offline

Jediný soubor, `index.html`: žádné CDN, žádná externí písma ani skripty, žádné sledování, žádné účty. Přísná CSP (`default-src 'none'`) blokuje síťová spojení; service worker ukládá aplikaci do mezipaměti pro offline spuštění. Volitelná hra dvou hráčů propojuje hráče přímo (WebRTC, ruční signalizace).

## Licence

MIT — viz soubor LICENSE

## Autor

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Shrnutí v angličtině

Jednosouborový offline atlas rodiny Scopa/Scopone s italským 40listým balíčkem (původní SVG barvy, režim francouzských barev): 8 variant hratelných proti místní AI (Scopa, Scopone 9+4 ⚠název, Scopone 10 karet ⚠název — zdroje se neshodují, která je „scientifico“, Scopa a 15, Asso piglia tutto ⚠, Scopa d'assi ⚠, Cirulla ⚠, Rubamazzo ⚠), 7 pouze v atlasu. UI v 8 jazycích, dlouhé texty RO+EN. Vyčerpávající generátor legálních zisků ověřený proti hrubé síle; 500 zápasů AI proti AI na variantu bez porušení. Žádná síť, žádná telemetrie. Licence MIT.

## Nové funkce (v1.1.0)

- **Hra dvou hráčů po síti** (tlačítko „Hrát ve dvou po síti“): zápas Scopone mezi dvěma lidmi, hostitel má místo 0, host místo 1. Rozdání je pro oba shodné (společný seed), ruka soupeře zůstává skrytá, tahy mimo pořadí jsou odmítnuty, nápověda AI je vypnuta. Spojení se vytváří přímo mezi dvěma prohlížeči (WebRTC), bez našeho serveru: vyměníte si dva texty (offer/answer), jako text nebo QR kód, libovolným kanálem podle vlastního výběru. Ve výchozím nastavení se nekontaktuje žádný server STUN; STUN lze ručně zadat v okně připojení, pouze pokud si to přejete (je to jediný možný výstup do sítě a děje se pouze podle vaší volby). Pokud se spojení přeruší, aplikace to oznámí a může obnovit hru ze záznamu tahů.
- **Hlasové čtení listů** (tlačítko „Poslechnout list“ v atlasu): název, původ a pravidla, prostřednictvím syntézy řeči prohlížeče (FFF.tts), s výběrem hlasu v „O aplikaci“; pokud hlas neexistuje, objeví se zpráva, nikoli chyba. Dlouhé texty jsou v angličtině, proto se čtou anglickým hlasem (poznamenáno v aplikaci).
- **Společná sada** (core, label, bundle, p2p, qr, tts): štítek verze, záloha .fff.json s místními statistikami.
- Nové texty jsou ve všech 8 jazycích (ro, en, fr, it, es, pt, hu, de); překlady fr/it/es/pt/hu/de jsou automatické a rodilými mluvčími neověřené.
- Testy: `tests/fff-r8.test.mjs` (Playwright, síť zablokována, dva kontexty propojené přes skutečný dialog, axe 0 porušení při 1280 a 360 px).

## Historie / Changelog

### 1.2.5 — 2026-10-23

- Klíče místního úložiště nyní používají předponu `scopone.` (`FFF.store.migrate` při spuštění, před jakýmkoli čtením): stávající data se zachovají automaticky a staré zálohy `.fff.json` lze stále importovat.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: dotykové cíle a minimální velikost textu; dotykové cíle a velikost textu opraveny.

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu

### 14. října 2026 (v1.1.0)
- Nově: hra dvou hráčů po síti (WebRTC, bez serveru), hlasové čtení listů, společná sada (štítek, záloha .fff.json), 8 jazyků pro nové funkce, testy.

### 12. října 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci

### 11. října 2026
- Řádek pod výběrem varianty v „Hrát“ zobrazoval počet hráčů rumunsky v ostatních jazycích („2 (3 or 4 in pairs: atlas only)“) a dvojité „⚠ ⚠“; nyní je přeložen do všech 7 jazyků a u aproximací se objevuje jediné ⚠.
- Darovací pilulka („Podpořit:“, popisky ARIA, titulky) nyní sleduje jazyk rozhraní (7 jazyků) a už nezůstává v rumunštině.
- Tlačítko **Nápověda** (💡, klávesa H) pro tah hráče, ve všech hratelných variantách (včetně Rubamazza) a v 7 jazycích.
- Popisky v atlasu (filtr „Vše“, počet hráčů, štítky listů, popisky ARIA) jsou nyní přeloženy do všech 7 jazyků, bez míchání RO/EN.
- Na obrazovkách ≤560 px je darovací pilulka ve výchozím nastavení malé tlačítko ♥ (rozbalí se dotykem/mezerníkem) a stránka má spodní okraj.
- Struktura: `nav` bez role `tablist` na samotném landmarku (tablist je uvnitř), `aside` pro dary, nadpisy h1→h2 v pořadí, h1 také v zobrazení „Hrát“ (axe: 0 porušení ve všech 4 zobrazeních); hash CSP skriptu byl přepočítán.
