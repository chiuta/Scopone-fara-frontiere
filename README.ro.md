# Scopone fără frontiere

[English](README.md) · **Română** · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiune:** 2.1.3 · **Ultima actualizare:** 2026-11-22

Limbile interfeței: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas al familiei Scopa/Scopone cu pachetul italian de 40 de cărți: 8 variante jucabile contra AI, într-un singur fișier HTML offline.

**Live:** https://chiuta.github.io/Scopone-fara-frontiere/

![Captura de ecran](screenshot.ro.png)

**Notă 2.0.1:** doar documentație (secțiunile Stare și Offline, CHANGELOG.md); codul aplicației nu s-a schimbat. Recenzia a apreciat sugestiile (existente: 💡 / tasta H) și nu a cerut altceva pentru această aplicație.

## Ce este

Un atlas (15 fișe: origine, reguli, diferențe regionale, aproximări, surse) și un joc efectiv contra unui adversar AI local (euristic / Monte-Carlo, nu LLM). Semnele (Denari, Coppe, Spade, Bastoni) sunt desenate în SVG propriu, fără a copia pachete regionale; există și modul cu semne franceze ♦♥♠♣ pentru cine nu cunoaște pachetul.

## Funcții (verificate în cod și teste)

- **v2.0.0 — Antrenor de strategie** (casetă în setup, contra AI): după fiecare mutare a ta, motorul simulează toate mutările legale pe aceleași distribuiri posibile ale cărților nevăzute și îți spune dacă ai jucat cea mai bună, o imprecizie, o greșeală sau o greșeală gravă, cu motive în limbaj simplu (scopa ratată, settebello ratat sau lăsat pe masă, risc de scopa pentru adversar, mai puține cărți/denari luați, carte prețioasă irosită). La final de mână apare revizuirea. Verdictele sunt estimări statistice, nu adevăruri absolute.
- Neinclus în v2.0.0: masa în perechi prin p2p pentru 4 jucători (p2p-ul existent rămâne pentru variantele în doi).
- Motor separat de interfață (funcții pure: stare → mutări legale → stare nouă), testat în Node.
- Generator exhaustiv de capturi legale (DFS cu tăiere), verificat cu enumerare brută 2^n.
- Selecția capturii: după alegerea unei cărți se pre-listează capturile posibile, cărțile de pe masă sunt evidențiate; la mai multe combinații alegi tu; poți și bifa cărți pe masă (validare: selecția trebuie să fie o captură legală).
- Tastatură completă: ← → cărți, Enter/Spațiu selectează, ↑ ↓ sau 1–9 aleg captura, Enter confirmă, Esc anulează.
- **Sugestie (💡 / tasta H)** la rândul tău: evidențiază cartea și captura pe care le-ar alege euristica simplă a AI-ului, aplicată doar pe ce vezi tu (nu pe cărțile ascunse). Folosește un generator aleator separat, deci nu schimbă amestecul sau mutările AI-ului; nu intră în statistici și nu garantează mutarea optimă. Textele sunt în toate cele 8 limbi.
- Scorare: scope, carte, denari, settebello, primiera (7=21, 6=18, As=16, 5=15, 4=14, 3=13, 2=12, figuri=10; fără un semn nu se punctează), opțional Re bello și Napola/Napoleone; Cirulla: bonusuri de mână/dealer, piccola, grande, cappotto.
- Interfață în 8 limbi (RO/EN/FR/IT/ES/PT/DE/HU) cu autodetecție; textele lungi din atlas: RO + EN (în FR/IT/ES/PT/DE/HU se afișează engleza, cu nota „text în engleză”). Paritatea cheilor e verificată cu script.
- Amestec cu `crypto.getRandomValues` (rejection sampling) sau seed reproductibil (mulberry32).
- Accesibilitate: aria-live, focus vizibil, ținte ≥44 px (cu excepția pastilei fixe de donații din subsol, copiată din serie), contrast ≥4,5:1 (măsurat), `prefers-reduced-motion`, 390 px fără scroll orizontal, `<noscript>`.

## Variante

| Nume | Jucabil? | ⚠ Aproximări |
|---|---|---|
| Scopa (2 jucători) | da | — (fidel Pagat; „chiamarsi fuori” lipsește) |
| Scopone 9 cărți + 4 pe masă (4 jucători în perechi) | da | ⚠ doar DENUMIREA e disputată între surse (vezi mai jos); regulile sunt cele din surse |
| Scopone 10 cărți, masa goală (4 jucători) — „scientifico” la Pagat/Aranzulla, „a 10 carte” la Wikipedia | da | ⚠ doar DENUMIREA e disputată; scopa la ultima carte: opțiune (implicit nu se numără) |
| Scopa a 15 (versiunile a și b din Pagat; b = carte egală, set de aceeași valoare sau set care face 15) | da | versiunea 3 și „minimum de cărți” doar în atlas |
| Asso piglia tutto | da | ⚠ cu mai mulți ași pe masă, asul ia unul la alegere (Pagat nu spune) |
| Scopa d'assi (4 jucători, 10 cărți) | da | ⚠ sursele diferă în detalii |
| Cirulla | da | ⚠ bonusuri declarate automat; piccola/grande după un singur rezumat |
| Rubamazzo | da | ⚠ reguli regionale variabile, AI simplu |
| Scopa Bazzica, scalette/Napola, Sbarazzina/Piva, Scopa corsă, Chkobba, Hurrikan, Cicera/Cirullone | doar în atlas | — |

Despre denumiri: „9 cărți fiecare și masa goală” e imposibil (4×9=36). Există două jocuri: 9 cărți + 4 pe masă și 10 cărți cu masa goală. Pagat și un ghid italian (Aranzulla) numesc „Scopone scientifico” varianta cu 10 cărți; Wikipedia italiană și engleză numesc „scientifico” varianta 9+4 și „Scopone a 10 carte” pe cea cu 10. De aceea aplicația le etichetează după numărul de cărți și le marchează ⚠. Punctele pe mână nu însumează un total constant de 11; „11” este ținta jocului (opțional 21).

## Manual de utilizare

1. Din fila „Atlas” citiți fișa unei variante și apăsați „▶ Joacă”, sau mergeți în „Joacă”.
2. Alegeți varianta, nivelul AI, ținta, opțiunile de regulă; „Seed” gol = amestec aleator. „▶ Începe meciul”.
3. În rândul dumneavoastră alegeți o carte din mână; capturile posibile apar jos și se evidențiază pe masă. Alegeți una (clic, ↑↓ sau cifra) și apăsați „Confirmă” / Enter. Dacă nu există captură, cartea se pune pe masă. Captura este obligatorie când e posibilă.
4. La sfârșitul mâinii apare tabelul de puncte; „Mâna următoare” sau „Meci nou”.
5. Opțional: „Arată mâinile AI” (doar învățare) și „Arată cărțile ieșite” (ajutor de memorie).

## AI (descriere onestă)

Nu este un LLM. „Euristic”: valoare pe mutare + estimarea riscului de scopa din cărțile nevăzute. „Monte-Carlo”: determinizare (distribuții posibile ale cărților nevăzute) + simulări cu politică euristică. AI-ul primește doar o observație (masa, mâna proprie, pliurile, numărul de cărți ale celorlalți): testul verifică că observațiile și deciziile sunt identice când cărțile ascunse sunt permutate. Măsurat (audit independent, 40 de eșantioane cu buget determinist de muncă, meciuri cu locurile alternate, MC contra euristic): Scopa 136/200 (68% ±6,5), Scopone 9+4 103/160 (64% ±7,4), Scopone 10 cărți 90/160 (56% ±7,7 — avantaj nedemonstrat statistic), Cirulla 100/150 (67% ±7,5), Scopa d'assi 128/200 (64% ±6,7), Scopa a 15 132/200 (66% ±6,6), Asso piglia tutto 130/200 (65% ±6,6; ultimele trei cu un buget puțin mai mare); euristicul bate un adversar aleatoriu 185/200 la Scopa. Nu este un jucător de nivel de turneu. (Atenție: cu 10 eșantioane per mutare, MC pierdea la Scopone — 38% și 31%; de aceea sunt acum până la 40, limitate de un buget de muncă: în Chromium ~99% din mutări sub ~115 ms, rar un vârf de ~200 ms.)

## Teste (în afara pachetului)

53 de teste de motor (inclusiv 500 de meciuri AI vs AI pe fiecare din cele 7 variante cu mutări validate la fiecare pas, invariantul de 40 de cărți, scor comparat cu o implementare independentă, 60 000 de comparații generator vs enumerare brută), 17 teste UI Playwright (meci complet prin UI pentru fiecare variantă, CSP, rețea, mobil, tastatură, contrast, localStorage blocat) și paritatea i18n.

## Confidențialitate și rețea

Fără rețea, cont sau telemetrie; CSP strict (`default-src 'none'`, script permis doar prin hash SHA-256, fără `connect-src`). `localStorage` (în try/catch) doar pentru limbă, pachet, ultima variantă, statistici locale. Linkurile Buy Me a Coffee din footer se deschid doar la clic (`rel=noopener`).

## Limite și avertismente

- Regulile au fost citite din Pagat.com, Wikipedia italiană și ghiduri italiene; regulamentul Federației Italiene Scopone nu a putut fi consultat.
- Unde sursele diferă (denumiri Scopone/scientifico — verificate în Pagat, Aranzulla, Sisal, Wikipedia IT/EN; ținta 11 vs 21; scopa la ultima carte) fișa spune ce s-a implementat; opțiunile sunt expuse.
- Cirulla și Rubamazzo au ⚠ aproximări; AI-ul nu e de turneu.
- Cărțile sunt desene originale, nu reproduc pachete regionale.

## Surse

pagat.com/fishing/scopa.html · scopone.html · cirulla.html · it.wikipedia.org (Scopone scientifico, Rubamazzetto) · en.wikipedia.org (Scopone) · aranzulla.it (Scopone scientifico) · sisal.it (Scopone) · qualcherisposta.it (Rubamazzo).

## Rulare locală

Descărcați `index.html` și deschideți-l în browser; funcționează fără internet.

## Stare

Stabil, versiunea 2.0.1 (2026-10-27). 8 variante jucabile contra AI-ului local (euristic / Monte-Carlo), cu sugestia (💡 / H), antrenorul de strategie, statistici locale și joc în rețea în doi. Un mod multiplayer local unificat între jocurile de cărți este planificat, nu implementat. Modificări: `CHANGELOG.md`.

## Offline

Un singur fișier, `index.html`: fără CDN, fără fonturi sau scripturi externe, fără urmărire, fără conturi. O politică CSP strictă (`default-src 'none'`) blochează conexiunile de rețea; un service worker memorează aplicația pentru pornire offline. Jocul în doi opțional conectează jucătorii direct (WebRTC, semnalizare manuală).

## Licență

MIT — vezi fișierul LICENSE

## Autor

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Rezumat

Atlas offline într-un singur fișier al familiei Scopa/Scopone cu pachet italian de 40 de cărți (culori SVG originale, mod cu culori franceze): 8 variante jucabile împotriva unui AI local (Scopa, Scopone 9+4 ⚠nume, Scopone cu 10 cărți ⚠nume — sursele nu se pun de acord care este „scientifico”, Scopa a 15, Asso piglia tutto ⚠, Scopa d'assi ⚠, Cirulla ⚠, Rubamazzo ⚠), 7 doar în atlas. Interfață în 8 limbi, texte lungi RO+EN. Generator exhaustiv de capturi legale verificat față de forța brută; 500 de meciuri AI contra AI pentru fiecare variantă, fără încălcări. Fără rețea, fără telemetrie. Licență MIT.

## Funcții noi (v1.1.0)

- **Joc în doi pe rețea** (buton „Joacă în doi, pe rețea”): meci de Scopone între doi oameni, gazda are locul 0, oaspetele locul 1. Împărțirea e identică la ambii (sămânță comună), mâna adversarului rămâne ascunsă, mutările în afara rândului sunt respinse, sugestia AI este oprită. Conexiunea se face direct între cele două browsere (WebRTC), fără server al nostru: schimbi două texte (ofertă/răspuns), ca text sau cod QR, prin orice canal ales de tine. Implicit nu se contactează niciun server STUN; un STUN poate fi introdus manual în fereastra de conectare, doar dacă îl vrei (aceasta e singura ieșire posibilă către rețea și se face numai la alegerea ta). Dacă legătura se întrerupe, aplicația o arată și poate relua jocul din jurnalul mutărilor.
- **Citire cu voce a fișelor** (buton „Ascultă fișa” în atlas): titlu, origine și reguli, prin sinteza vocală a browserului (FFF.tts), cu selector de voce în „Despre”; dacă nu există voce, apare un mesaj, nu o eroare. Textele lungi sunt în engleză, deci se citesc cu voce engleză (notat în aplicație).
- **Kit comun** (core, label, bundle, p2p, qr, tts): eticheta de versiune, copie de siguranță .fff.json cu statisticile locale.
- Textele noi sunt în toate cele 8 limbi (ro, en, fr, it, es, pt, hu, de); traducerile fr/it/es/pt/hu/de sunt automate și neverificate nativ.
- Teste: `tests/fff-r8.test.mjs` (Playwright, rețea blocată, două contexte conectate prin dialogul real, axe 0 violări la 1280 și 360 px).

## Istoric / Changelog

### 1.2.5 — 2026-10-23

- Cheile din stocarea locală folosesc acum prefixul `scopone.` (`FFF.store.migrate` la pornire, înainte de orice citire): datele existente se păstrează automat, iar copiile `.fff.json` vechi se pot importa în continuare.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: ținte tactile și text minim; ținte tactile/text corectate.

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterații, protecție anti-clickjacking

### 14 octombrie 2026 (v1.1.0)
- Nou: joc în doi pe rețea (WebRTC, fără server), citire cu voce a fișelor, kit comun (etichetă, copie .fff.json), 8 limbi pentru funcțiile noi, teste.

### 12 octombrie 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versiunea și data ultimei actualizări sunt afișate în aplicație

### 11 octombrie 2026
- Linia de sub selectorul de variantă din „Joacă” afișa numărul de jucători în română în celelalte limbi („2 (3 sau 4 în perechi: doar în atlas)”) și un dublu „⚠ ⚠”; acum este tradusă în toate cele 7 limbi, iar un singur ⚠ apare la aproximări.
- Pastila de donații („Sprijină:”, etichete ARIA, titluri) urmează acum limba interfeței (7 limbi), nu mai rămâne în română.
- Buton de **sugestie** (💡, tasta H) pentru mutarea jucătorului, în toate variantele jucabile (inclusiv Rubamazzo) și în 7 limbi.
- Etichetele din atlas (filtrul „Toate”, numărul de jucători, tag-urile de fișă, etichetele ARIA) sunt acum traduse în toate cele 7 limbi, fără amestec RO/EN.
- Pe ecrane ≤560 px pastila de donații este implicit un buton ♥ mic (se extinde la atingere/Space) și pagina are margine jos.
- Structură: `nav` fără rol `tablist` pe însuși reperul (tablist-ul e în interior), `aside` pentru donații, titluri h1→h2 în ordine, h1 și în vederea „Joacă” (axe: 0 încălcări în toate cele 4 vederi); hash-ul CSP al scriptului a fost recalculat.
