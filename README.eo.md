# Scopone fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.1.3 · **Lasta ĝisdatigo:** 2026-11-22

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlaso de la familio Scopa/Scopone per la itala kartaro de 40 kartoj: 8 variantoj ludeblaj kontraŭ artefarita inteligento, en unu sola HTML-dosiero senrete uzebla.

**Rete:** https://chiuta.github.io/Scopone-fara-frontiere/

![Ekrankopio](screenshot.en.png)

**Noto 2.0.1:** nur dokumentaro (sekcioj Stato kaj Senrete, CHANGELOG.md); la kodo de la aplikaĵo ne ŝanĝiĝis. La revizio rekomendis la helpan funkcion (jam ekzistas: 💡 / klavo H) kaj nenion alian por ĉi tiu aplikaĵo.

## Kio ĝi estas

Atlaso (15 folioj: deveno, reguloj, regionaj diferencoj, proksimumaĵoj, fontoj) kaj efektiva ludo kontraŭ loka AI-kontraŭulo (heŭristika / Monte-Carlo, ne LLM). La koloroj (Denari, Coppe, Spade, Bastoni) estas desegnitaj per nia propra SVG, sen kopii regionajn kartarojn; ekzistas ankaŭ reĝimo kun francaj koloroj ♦♥♠♣ por tiuj, kiuj ne konas la kartaron.

## Funkcioj (kontrolitaj en la kodo kaj en la testoj)

- Motoro aparta de la interfaco (puraj funkcioj: stato → laŭregulaj movoj → nova stato), testita en Node.
- Ĝisfunda generilo de laŭregulaj kaptoj (DFS kun distondado), kontrolita kontraŭ plena listigo 2^n.
- Elekto de kapto: post la elekto de karto, la eblaj kaptoj estas antaŭlistigitaj kaj la kartoj sur la tablo emfazitaj; se ekzistas pluraj kombinoj, vi elektas; vi povas ankaŭ marki kartojn sur la tablo (validigo: la elekto devas esti laŭregula kapto).
- Plena klavaro: ← → kartoj, Enter/Space elektas, ↑ ↓ aŭ 1–9 elektas la kapton, Enter konfirmas, Esc nuligas.
- **Helpo (💡 / klavo H)** en via vico: emfazas la karton kaj la kapton, kiujn elektus la simpla heŭristiko de la AI, aplikita nur al tio, kion vi vidas (ne al la kaŝitaj kartoj). Ĝi uzas apartan hazardnombran generilon, do ne ŝanĝas la miksadon nek la movojn de la AI; ĝi ne eniras la statistikon kaj ne garantias la optimuman movon. La tekstoj estas en ĉiuj 8 lingvoj.
- Poentado: scope, kartoj, denari, settebello, primiera (7=21, 6=18, Ace=16, 5=15, 4=14, 3=13, 2=12, figuroj=10; mankanta koloro valoras nenion), laŭvole Re bello kaj Napola/Napoleone; Cirulla: bonusoj de mano/disdonanto, piccola, grande, cappotto.
- Interfaco en 8 lingvoj (RO/EN/FR/IT/ES/PT/DE/HU) kun aŭtomata detekto; longaj tekstoj en la atlaso: RO + EN (en FR/IT/ES/PT/DE/HU la angla estas montrata, kun la noto „teksto en la angla“). La paritato de la ŝlosiloj estas kontrolata per skripto.
- Miksado per `crypto.getRandomValues` (rejection sampling) aŭ per reprodukebla semo (mulberry32).
- Alirebleco: aria-live, videbla fokuso, celoj ≥44 px (krom la fiksa donaca pilolo en la piedlinio, kopiita el la serio), kontrasto ≥4,5:1 (mezurita), `prefers-reduced-motion`, 390 px sen horizontala ruliĝo, `<noscript>`.

## Variantoj

| Nomo | Ludebla? | ⚠ Proksimumaĵoj |
|---|---|---|
| Scopa (2 ludantoj) | jes | — (fidela al Pagat; mankas „chiamarsi fuori“) |
| Scopone kun 9 kartoj + 4 sur la tablo (4 ludantoj en paroj) | jes | ⚠ nur la NOMO estas disputata inter la fontoj (vidu sube); la reguloj estas tiuj el la fontoj |
| Scopone kun 10 kartoj, malplena tablo (4 ludantoj) — „scientifico“ ĉe Pagat/Aranzulla, „a 10 carte“ ĉe Vikipedio | jes | ⚠ nur la NOMO estas disputata; scopa per la lasta karto: opcio (implicite ne kalkulata) |
| Scopa a 15 (versioj a kaj b el Pagat; b = sama karto, aro de sama valoro aŭ aro, kiu faras 15) | jes | versio 3 kaj „minimumo de kartoj“ nur en la atlaso |
| Asso piglia tutto | jes | ⚠ kun pluraj asoj sur la tablo, la aso prenas tion, kion vi elektas (Pagat ne diras) |
| Scopa d'assi (4 ludantoj, 10 kartoj) | jes | ⚠ la fontoj malsamas pri detaloj |
| Cirulla | jes | ⚠ bonusoj deklaritaj aŭtomate; piccola/grande surbaze de unu sola resumo |
| Rubamazzo | jes | ⚠ variaj regionaj reguloj, simpla AI |
| Scopa Bazzica, scalette/Napola, Sbarazzina/Piva, Scopa corsa, Chkobba, Hurrikan, Cicera/Cirullone | nur atlaso | — |

Pri la nomoj: „9 kartoj por ĉiu kaj malplena tablo“ estas neebla (4×9=36). Ekzistas du ludoj: 9 kartoj + 4 sur la tablo kaj 10 kartoj kun malplena tablo. Pagat kaj itala gvidilo (Aranzulla) nomas la varianton kun 10 kartoj „Scopone scientifico“; la itala kaj la angla Vikipedio nomas „scientifico“ la varianton 9+4 kaj „Scopone a 10 carte“ tiun kun 10 kartoj. Tial la aplikaĵo etikedas ilin laŭ la nombro de kartoj kaj markas ilin per ⚠. La poentoj po mano ne sumiĝas al konstanta tuto de 11; „11“ estas la celo de la ludo (laŭvole 21).

## Uzogvidilo

1. El la langeto „Atlaso“ legu la folion de varianto kaj premu „▶ Ludi“, aŭ iru al „Ludi“.
2. Elektu la varianton, la nivelon de la AI, la celon, la regulajn opciojn; malplena „Semo“ = hazarda miksado. „▶ Komenci matĉon“.
3. En via vico elektu karton el via mano; la eblaj kaptoj aperas sube kaj estas emfazitaj sur la tablo. Elektu unu (alklako, ↑↓ aŭ cifero) kaj premu „Konfirmi“ / Enter. Se ne ekzistas kapto, la karto estas metita sur la tablon. Kapto estas deviga, kiam eblas.
4. Je la fino de la mano aperas la tabelo de poentoj; „Sekva mano“ aŭ „Nova matĉo“.
5. Laŭvole: „Montri la manojn de la AI“ (nur por lernado) kaj „Montri la ludatajn kartojn“ (memorhelpilo).

## AI (honesta priskribo)

Ĝi ne estas LLM. „Heŭristika“: valoro por movo + takso de la risko de scopa laŭ la nevidataj kartoj. „Monte-Carlo“: determinigo (eblaj distribuoj de la nevidataj kartoj) + simulaĵoj kun heŭristika politiko. La AI ricevas nur observon (la tablo, ĝia propra mano, la forĵetitaj kartoj, la nombro de kartoj de la aliaj): la testo kontrolas, ke la observoj kaj decidoj estas identaj kiam la kaŝitaj kartoj estas permutitaj. Mezurite (sendependa revizio, 40 specimenoj kun determinisma laborbudĝeto, matĉoj kun alternaj sidlokoj, MC kontraŭ heŭristika): Scopa 136/200 (68% ±6,5), Scopone 9+4 103/160 (64% ±7,4), Scopone kun 10 kartoj 90/160 (56% ±7,7 — avantaĝo statistike ne pruvita), Cirulla 100/150 (67% ±7,5), Scopa d'assi 128/200 (64% ±6,7), Scopa a 15 132/200 (66% ±6,6), Asso piglia tutto 130/200 (65% ±6,6; la lastaj tri kun iom pli granda buĝeto); la heŭristiko venkas hazardan kontraŭulon 185/200 ĉe Scopa. Ĝi ne estas ludanto de turnira nivelo. (Noto: kun 10 specimenoj por movo, MC perdis ĉe Scopone — 38% kaj 31%; tial nun estas ĝis 40, limigitaj de laborbudĝeto: en Chromium ~99% de la movoj sub ~115 ms, malofte pinto de ~200 ms.)

## Testoj (ekster la pakaĵo)

53 testoj de la motoro (inkluzive de 500 matĉoj AI kontraŭ AI en ĉiu el la 7 variantoj kun movoj validigitaj ĉe ĉiu paŝo, la invarianto de 40 kartoj, poentoj komparitaj kun sendependa realigo, 60 000 komparoj de generilo kontraŭ plena listigo), 17 UI-testoj per Playwright (kompleta matĉo tra la interfaco por ĉiu varianto, CSP, reto, poŝtelefono, klavaro, kontrasto, blokita localStorage) kaj paritato de i18n.

## Privateco kaj reto

Neniu reto, konto aŭ telemetrio; strikta CSP (`default-src 'none'`, skriptoj permesitaj nur per SHA-256-haketo, sen `connect-src`). `localStorage` (en try/catch) nur por la lingvo, la kartaro, la lasta varianto, lokaj statistikoj. La ligiloj Buy Me a Coffee en la piedlinio malfermiĝas nur per alklako (`rel=noopener`).

## Limoj kaj avertoj

- La reguloj estis legitaj el Pagat.com, la itala Vikipedio kaj italaj gvidiloj; la regularoj de la Itala Federacio de Scopone ne povis esti konsultitaj.
- Kie la fontoj malsamas (nomoj Scopone/scientifico — kontrolitaj ĉe Pagat, Aranzulla, Sisal, Vikipedio IT/EN; celo 11 kontraŭ 21; scopa per la lasta karto) la folio diras, kio estis realigita; la opcioj estas ekspoziciitaj.
- Cirulla kaj Rubamazzo havas proksimumaĵojn ⚠; la AI ne estas de turnira nivelo.
- La kartoj estas originalaj desegnaĵoj, ne reprodukto de regionaj kartaroj.

## Fontoj

pagat.com/fishing/scopa.html · scopone.html · cirulla.html · it.wikipedia.org (Scopone scientifico, Rubamazzetto) · en.wikipedia.org (Scopone) · aranzulla.it (Scopone scientifico) · sisal.it (Scopone) · qualcherisposta.it (Rubamazzo).

## Loka uzo

Elŝutu `index.html` kaj malfermu ĝin en retumilo; ĝi funkcias sen interreto.

## Stato

Stabila, versio 2.0.1 (2026-10-27). 8 variantoj estas ludeblaj kontraŭ la loka AI (heŭristika / Monte-Carlo), kun la helpo (💡 / H), la strategia trejnisto, lokaj statistikoj kaj reta ludo por du ludantoj. Unueca loka multludanta reĝimo tra la kartludoj estas planita, ne realigita. Ŝanĝoj: `CHANGELOG.md`.

## Senrete

Unu sola dosiero, `index.html`: sen CDN, sen eksteraj tiparoj aŭ skriptoj, sen spurado, sen kontoj. Strikta CSP (`default-src 'none'`) blokas retajn konektojn; service worker kaŝmemoras la aplikaĵon por senreta starto. La laŭvola ludo por du ludantoj konektas la ludantojn rekte (WebRTC, mana signalado).

## Permesilo

MIT — vidu la dosieron LICENSE

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Angla resumo

Senreta atlaso en unu dosiero de la familio Scopa/Scopone per itala kartaro de 40 kartoj (originalaj SVG-koloroj, reĝimo kun francaj koloroj): 8 variantoj ludeblaj kontraŭ loka AI (Scopa, Scopone 9+4 ⚠nomo, Scopone kun 10 kartoj ⚠nomo — la fontoj malkonsentas, kiu estas „scientifico“, Scopa a 15, Asso piglia tutto ⚠, Scopa d'assi ⚠, Cirulla ⚠, Rubamazzo ⚠), 7 nur en la atlaso. UI en 8 lingvoj, longaj tekstoj RO+EN. Ĝisfunda generilo de laŭregulaj kaptoj kontrolita kontraŭ plena listigo; 500 matĉoj AI kontraŭ AI por ĉiu varianto sen malobservoj. Neniu reto, neniu telemetrio. Permesilo MIT.

## Novaj funkcioj (v1.1.0)

- **Reta ludo por du ludantoj** (butono „Ludi je du, tra la reto“): matĉo de Scopone inter du homoj, la gastiganto havas sidlokon 0, la gasto sidlokon 1. La disdonado estas identa por ambaŭ (komuna semo), la mano de la kontraŭulo restas kaŝita, movoj ekster vico estas rifuzataj, la helpo de la AI estas malŝaltita. La konekto fariĝas rekte inter la du retumiloj (WebRTC), sen servilo de ni: vi interŝanĝas du tekstojn (offer/answer), kiel tekston aŭ QR-kodon, tra ajna kanalo laŭ via elekto. Implicite neniu STUN-servilo estas kontaktata; STUN povas esti mane enigita en la konekta fenestro, nur se vi volas (tio estas la sola ebla elirejo al la reto kaj okazas nur laŭ via elekto). Se la ligo interrompiĝas, la aplikaĵo montras tion kaj povas rekomenci la ludon el la movprotokolo.
- **Voĉa legado de la folioj** (butono „Aŭskulti la folion“ en la atlaso): titolo, deveno kaj reguloj, per la parolsintezo de la retumilo (FFF.tts), kun voĉelektilo en „Pri“; se ne ekzistas voĉo, aperas mesaĝo, ne eraro. La longaj tekstoj estas en la angla, tial ili estas legataj per angla voĉo (notite en la aplikaĵo).
- **Komuna ilaro** (core, label, bundle, p2p, qr, tts): la versia etikedo, sekurkopio .fff.json kun la lokaj statistikoj.
- La novaj tekstoj estas en ĉiuj 8 lingvoj (ro, en, fr, it, es, pt, hu, de); la tradukoj fr/it/es/pt/hu/de estas aŭtomataj kaj ne kontrolitaj de denaskaj parolantoj.
- Testoj: `tests/fff-r8.test.mjs` (Playwright, reto blokita, du kuntekstoj konektitaj tra la reala dialogo, axe 0 malobservoj je 1280 kaj 360 px).

## Historio / Ŝanĝolisto

### 1.2.5 — 2026-10-23

- La ŝlosiloj de loka konservado nun uzas la prefikson `scopone.` (`FFF.store.migrate` ĉe starto, antaŭ ĉiu legado): ekzistantaj datumoj estas konservataj aŭtomate, kaj malnovaj sekurkopioj `.fff.json` ankoraŭ povas esti importataj.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco; tuŝceloj kaj teksta grandeco korektitaj.

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600 000 ripetoj, protekto kontraŭ clickjacking

### 14 oktobro 2026 (v1.1.0)
- Nova: reta ludo por du ludantoj (WebRTC, sen servilo), voĉa legado de la folioj, komuna ilaro (etikedo, sekurkopio .fff.json), 8 lingvoj por la novaj funkcioj, testoj.

### 12 oktobro 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo

### 11 oktobro 2026
- La linio sub la varianta elektilo en „Ludi“ montris la nombron de ludantoj en la rumana en la aliaj lingvoj („2 (3 or 4 in pairs: atlas only)“) kaj duoblan „⚠ ⚠“; ĝi nun estas tradukita en ĉiujn 7 lingvojn, kaj nur unu ⚠ aperas por proksimumaĵoj.
- La donaca pilolo („Support:“, ARIA-etikedoj, titoloj) nun sekvas la interfacan lingvon (7 lingvoj), ne plu restante en la rumana.
- Butono **Helpo** (💡, klavo H) por la movo de la ludanto, en ĉiuj ludeblaj variantoj (inkluzive de Rubamazzo) kaj en 7 lingvoj.
- La etikedoj en la atlaso (la filtrilo „Ĉiuj“, la nombro de ludantoj, la etikedoj de folioj, la ARIA-etikedoj) nun estas tradukitaj en ĉiujn 7 lingvojn, sen miksado RO/EN.
- Sur ekranoj ≤560 px la donaca pilolo estas implicite malgranda butono ♥ (ĝi etendiĝas per tuŝo/Space) kaj la paĝo havas malsupran marĝenon.
- Strukturo: `nav` sen la rolo `tablist` sur la orientilo mem (la tablist estas interne), `aside` por donacoj, titoloj h1→h2 en ordo, h1 ankaŭ en la vido „Ludi“ (axe: 0 malobservoj en ĉiuj 4 vidoj); la CSP-haketo de la skripto estis rekalkulita.
