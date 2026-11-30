# Scopone fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.1.3 · **Ultima data kana si nevodino:** 2026-11-22

Čhiba e interfaćaqiri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh atlas e familiaqiro Scopa/Scopone le italiako balikano pachivalo le 40 kartença: 8 variante save šaj ćhelen źi o AI, ano jekh sinžiro fișiero HTML bi retaqiro.

**Ži:** https://chiuta.github.io/Scopone-fara-frontiere/

![Fotografia e ekranosqiri](screenshot.en.png)

**Ginadipen 2.0.1:** numa e dokumentaćia (sekćiie „Status” taj „Offline”, CHANGELOG.md); o kodo e aplikaćiaqiro nai paruvdo. O kontrolo mangda e funkćia e hintosqiri (kaj si dži akana: 💡 / tasta H) taj ni kuć aver vaś kadea aplikaćia.

## So si

Jekh atlas (15 listi: iźakeripen, regule, regionale diferenće, aproksimaćie, izvora) taj jekh čačipnaqiri ćhelibe contra jekh lokalno AI (heuristićno / Monte-Carlo, na LLM). O semnuria (Denari, Coppe, Spade, Bastoni) si ćhide ano amaro SVG, bi te kopiin e regionale pachiva; si taj jekh mod le fransuzike semnurenca ♦♥♠♣ vaś kon na džanel o pachivalo.

## Funkćie (verificime ano kodo taj ano testuri)

- O motori si užo katar e interfaća (čiste funkćie: stari → legale mișkimata → neva stari), testuime ano Node.
- Jekh exhaustivo generatori e legale lipenqiro (DFS le pruningosa), verificime maškar e brute-force enumeraćia 2^n.
- Alosaripen e lipenqiro: palal so alosares jekh karta, e šaj lipena si ćhinde angla taj e kartea pe astali si sikavde; te si buteder kombinaćie, tu alosares; šaj taj markires e kartea pe astali (validaćia: o alosaripen si te avel jekh legalo lipen).
- Savi tastiera: ← → kartea, Enter/Space alosarel, ↑ ↓ vaj 1–9 alosaren o lipen, Enter akceptil, Esc anulil.
- **Hint (💡 / tasta H)** ke ćiro rând: sikavel e karta taj o lipen save alosarela o simplo heuristićno e AI-osqiro, aplikime numa pe so dikhes (na pe garude kartea). Dikhel jekh avri generatori e hazardosqiro, vaś kodo na paruvel o amestekipen vaj o mișkimata e AI-osqire; na del ano statistiki taj na garantil o maj lokho mișkimo. E texturi si ke sa e 8 čhiba.
- Punktaj: scope, kartea, denari, settebello, primiera (7=21, 6=18, As=16, 5=15, 4=14, 3=13, 2=12, figurile=10; jekh semnuro kaj naštiyol del ni kuć), općionalo Re bello taj Napola/Napoleone; Cirulla: bonusuri vaś o vast/o diler, piccola, grande, cappotto.
- Interfaća ano 8 čhiba (RO/EN/FR/IT/ES/PT/DE/HU) le auto-detektaćiaça; lunge texturi ano atlas: RO + EN (ano FR/IT/ES/PT/DE/HU si sikavdo o engleziko, le ginadipnaça „text ano engleziko”). E paritata e čhavengiri si verificime le skriptosa.
- Amestekipen le `crypto.getRandomValues` (rejection sampling) vaj jekhe seedosa so šaj te repetil (mulberry32).
- Accesibilitate: aria-live, focus vizibil, ținte ≥44 px (avri la fiksi pastila e donaćiaqiri ano footer, kopiime katar e seria), kontrasto ≥4,5:1 (măsurime), `prefers-reduced-motion`, 390 px bi orizontalo scroll, `<noscript>`.

## Variante

| Nav | Šaj ćhelel? | ⚠ Aproksimaćie |
|---|---|---|
| Scopa (2 ćhelne) | va | — (credinćoso le Pagatosqe; „chiamarsi fuori” nai) |
| Scopone 9 kartea + 4 pe astali (4 ćhelne ano perechi) | va | ⚠ numa o NAV si contestime maškar e izvora (dik tele); e regule si kodola katar e izvora |
| Scopone 10 kartea, astali ćućo (4 ćhelne) — „scientifico” ke Pagat/Aranzulla, „a 10 carte” ke Wikipedia | va | ⚠ numa o NAV si contestime; scopa pe urmatori karta: općia (sar default na ginavel pe) |
| Scopa a 15 (versie a taj b katar o Pagat; b = jekh egali karta, jekh set e ejkhe valoreaqiro vaj jekh set so kerel 15) | va | versia 3 taj „minimum e kartengiro” numa ano atlas |
| Asso piglia tutto | va | ⚠ le butenca asuri pe astali, o asu lel jekh pe ćiro alosaripen (o Pagat na phenel) |
| Scopa d'assi (4 ćhelne, 10 kartea) | va | ⚠ e izvora si diferente ano detalie |
| Cirulla | va | ⚠ e bonusuri si declarime automat; piccola/grande pe jekh sumaro |
| Rubamazzo | va | ⚠ regionale regule so paruven, simplo AI |
| Scopa Bazzica, scalette/Napola, Sbarazzina/Piva, Scopa corsa, Chkobba, Hurrikan, Cicera/Cirullone | numa atlas | — |

Vaś e nava: „9 kartea sakones taj astali ćućo” naštiyol (4×9=36). Si duj ćhelibe: 9 kartea + 4 pe astali taj 10 kartea le ćućone astalesa. O Pagat taj jekh italiako ghidosqiro (Aranzulla) vilen e variante le 10 kartença „Scopone scientifico”; e italiako taj e engleziko Wikipedia vilen e variante 9+4 „scientifico” taj kodola le 10 kartença „Scopone a 10 carte”. Vaś kodo e aplikaćia mărkil len pe numaro e kartengiro taj markil len ⚠. E punctea pe vast na kerena jekh konstanto total e 11; „11” si o skopo e ćhelibaqiro (općional 21).

## Ghidosqiro e xasnalipnaqiro

1. Katar e tab „Atlas” genja e lista jekhe variantaqiri taj ćhiv „▶ Play”, vaj dža ke „Play”.
2. Alosar e varianta, o nivelo e AI-osqiro, o skopo, e općii e regulengere; jekh ćućo „Seed” = hazardosko amestekipen. „▶ Start match”.
3. Ke ćiro rând alosar jekh karta katar ćiro vast; e šaj lipena si sikade tele taj sikade pe astali. Alosar jekh (klik, ↑↓ vaj o numaro) taj ćhiv „Confirm” / Enter. Te nai lipen, e karta si ćhivdi pe astali. O lipen si mutno kana šaj.
4. Ke agor e vastesqiro avel e tabela e punctengiri; „Next hand” vaj „New match”.
5. Općionalo: „Show AI hands” (numa vaś sikljovipen) taj „Show cards played” (zhutipen vaś e yaćhi).

## AI (jekh čačuno ginadipen)

Na si LLM. „Heuristic”: valoarea pe mișkimo + kalkulaćia e riskosqiri e scopa katar e kartea so na dikhline. „Monte-Carlo”: determinizaćia (šaj distribućii e kartengiri so na dikhline) + simulaćii jekhe heuristićne politikaça. O AI lel numa jekh observaćia (e astali, peskiri vast, e foldosa, o numaro e kartengiro e averengiro): o test verificil kaj e observaćii taj e decizii si ejkhe kana e garude kartea si permutime. Măsurime (nezavisno audit, 40 mostre jekhe determinističnone buđeteça, matchuri le alternime sedença, MC contra heuristic): Scopa 136/200 (68% ±6,5), Scopone 9+4 103/160 (64% ±7,4), Scopone 10 kartea 90/160 (56% ±7,7 — avantaj statistik na dokazime), Cirulla 100/150 (67% ±7,5), Scopa d'assi 128/200 (64% ±6,7), Scopa a 15 132/200 (66% ±6,6), Asso piglia tutto 130/200 (65% ±6,6; e urme trin jekhe tikno maj bare buđeteça); o heuristic bićhinel jekh hazardosko protivniko 185/200 ke Scopa. Na si ćhelno le nivelosqiro e turnirosqiro. (Ginadipen: le 10 mostrença pe mișkimo, o MC hasardisardas ke Scopone — 38% taj 31%; vaś kodo akana si źi ke 40, limitime katar jekh buđeto e butiaqiro: ano Chromium ~99% e mișkimatengiro tele ~115 ms, rig-rig jekh pik e ~200 ms.)

## Testuri (avri katar o pachet)

53 testuri e motorosqire (le 500 matchurenca AI contra AI pe sakone katar e 7 variante, le mișkimata validime ke sakova pas, o invariant e 40 kartengiro, e punctea paćale jekhe nezavisne implementaćiaça, 60.000 paćavipen e generatorosqiro contra brute-force enumeraćia), 17 UI testuri Playwright (jekh kompleto match prekal e interfaća vaś sakone varianta, CSP, rețea, mobil, tastiera, kontrasto, blokime localStorage) taj i18n paritate.

## Privatnost taj rețea

Bi rețea, bi kont vaj telemetrie; striktno CSP (`default-src 'none'`, e skripturi alosarde numa le SHA-256 hashosa, bi `connect-src`). `localStorage` (ano try/catch) numa vaś e čhiba, o pachiv, e urmatori varianta, e lokalo statistiki. E linkuri Buy Me a Coffee ano footer putren numa kana klikines (`rel=noopener`).

## Limite taj avertismenturi

- E regule si genje katar o Pagat.com, e italiako Wikipedia taj italiake ghidurja; e regulamenturi e Italiake Federaćiaqiri Scopone na šaj te konsultinas.
- Kaj e izvora si diferente (e nava Scopone/scientifico — verificime ke Pagat, Aranzulla, Sisal, Wikipedia IT/EN; skopo 11 vs 21; scopa pe urmatori karta) e lista phenel so si implementime; e općii si sikade.
- Cirulla taj Rubamazzo si le aproksimaćiençe ⚠; o AI na si le nivelosqiro e turnirosqiro.
- E kartea si orginale dizajnuri, na kopii e regionale pachivengiri.

## Izvora

pagat.com/fishing/scopa.html · scopone.html · cirulla.html · it.wikipedia.org (Scopone scientifico, Rubamazzetto) · en.wikipedia.org (Scopone) · aranzulla.it (Scopone scientifico) · sisal.it (Scopone) · qualcherisposta.it (Rubamazzo).

## Lokalo xasnaripen

Kerdes tele o `index.html` taj putres les ano browseri; kerel buti bi internetosqiro.

## Status

Stabilo, versia 2.0.1 (2026-10-27). 8 variante šaj te ćhelen contra o lokalo AI (heuristic / Monte-Carlo), le hintoça (💡 / H), o trenero e strategiaqiro, lokalo statistiki taj jekh rețea ćhelibe vaś duj ćhelne. Jekh unificime lokalo multiplayer mod vaś sa e kartengere ćhelibe si planuime, na implementime. Paruvipena: `CHANGELOG.md`.

## Offline

Jekh fișiero, `index.html`: bi CDN, bi avrutne fonturi vaj skripturi, bi tracking, bi kontura. Jekh striktno CSP (`default-src 'none'`) blokil e rețeaqire konekćii; jekh service worker garuvel e aplikaćia vaś startosko offline. O općionalo ćhelibe vaś duj ćhelne zurălil e ćhelnen drejt (WebRTC, manualo signalling).

## Licenca

MIT — dikh o fișiero LICENSE

## Autori

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Sumaro ano engleziko

Jekh offline atlas ano jekh fișiero e familiaqiro Scopa/Scopone le italiako pachivalo e 40 kartengiro (originalo SVG semnuria, mod le fransuzike semnurenca): 8 variante šaj te ćhelen contra jekh lokalo AI (Scopa, Scopone 9+4 ⚠nav, Scopone 10-karta ⚠nav — e izvora na si jekhe dumenca savo si „scientifico”, Scopa a 15, Asso piglia tutto ⚠, Scopa d'assi ⚠, Cirulla ⚠, Rubamazzo ⚠), 7 numa ano atlas. UI ano 8 čhiba, lunge texturi RO+EN. Exhaustivo generatori e legale lipenqiro verificime brute-force; 500 matchuri AI-vs-AI pe varianta bi violaćii. Bi rețea, bi telemetrie. Licenca MIT.

## Neve funkćie (v1.1.0)

- **Rețea ćhelibe vaś duj ćhelne** (buton „Play two-player, over the network”): jekh match Scopone maškar duj manuśa, o host si ke sedaljka 0, o guest ke sedaljka 1. O diliberipen si ejkh vaś duj (shared seed), e vast e protivnikosqiro ačhel garudo, e mișkimata avri katar o rând si refuzime, o AI hint si phandlo. E konekćia kerel pe drejt maškar e duj browsera (WebRTC), bi amaro server: ćhivena duj texturi (offer/answer), sar text vaj QR kodo, prekal savo kanalo kamas. Sar default na kontaktil pe ni jekh STUN server; jekh STUN šaj te ćhivel pe vast ano prozoro e konekćiaqiro, numa te kames (kado si o jekhoro šaj avrutno dromos ano rețea taj kerel pe numa pe ćiro alosaripen). Te e link si phagli, e aplikaćia sikavel kadia taj šaj te zurălil o ćhelibe katar o log e mișkimatengiro.
- **Glasosko genipen e listengiro** (buton „Listen to the sheet” ano atlas): titlo, iźakeripen taj regule, prekal o browserosqiri sinteza e vorbaqiri (FFF.tts), le selektorosa e glasosqiro ano „About”; te nai glaso, avel jekh ginadipen, na jekh greșala. E lunge texturi si ano engleziko, vaś kodo si genje jekhe engleziko glasosa (ginadime ano aplikaćia).
- **Kopino kit** (core, label, bundle, p2p, qr, tts): o label e versiaqiro, .fff.json backup le lokale statistikençe.
- E neve texturi si ke sa e 8 čhiba (ro, en, fr, it, es, pt, hu, de); e traducerii fr/it/es/pt/hu/de si automatične taj na verificime katar manuśa so vorbin len sar dej-čhib.
- Testuri: `tests/fff-r8.test.mjs` (Playwright, rețea blokime, duj konteksturi konektime prekal o čačuno dialogo, axe 0 violaćii ke 1280 taj 360 px).

## Istoria / Changelog

### 1.2.5 — 2026-10-23

- E lokalo storage kluči akana xasnaren o prefiks `scopone.` (`FFF.store.migrate` ke start, angla sako genipen): e datele so si ačhen automat, taj e purane `.fff.json` backupuri šaj te importin pale.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: touch ținte taj minimalo text mărimea; touch ținte taj text mărimea koriźime.

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteraćii, protekćia contra clickjacking

### 14 oktombri 2026 (v1.1.0)
- Nevo: rețea ćhelibe vaś duj ćhelne (WebRTC, bi server), glasosko genipen e listengiro, kopino kit (label, .fff.json backup), 8 čhiba vaś e neve funkćie, testuri.

### 12 oktombri 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: e versia taj e data e urmatore nevodipnaqiri si sikade ano aplikaćia

### 11 oktombri 2026
- O rând tele o selektori e variantaqiro ano „Play” sikavelas o numaro e ćhelnengiro ano rumunikano ano averi čhiba („2 (3 or 4 in pairs: atlas only)”) taj jekh dupli „⚠ ⚠”; akana si pherdo ke sa e 7 čhiba, taj avel jekh ⚠ vaś e aproksimaćie.
- E pastila e donaćiaqiri („Support:”, ARIA labels, titluri) akana džal pale e čhiba e interfaćaqiri (7 čhiba), na maj ačhel ano rumunikano.
- Buton **Hint** (💡, tasta H) vaś o mișkimo e ćhelnesqiro, ke sa e variante so šaj te ćhelen (le Rubamazzo ar), taj ano 7 čhiba.
- E labels ano atlas (o filtru „All”, o numaro e ćhelnengiro, e tagurja e listengere, e ARIA labels) si akana pherde ke sa e 7 čhiba, bi RO/EN amestekipen.
- Pe ekranurja ≤560 px e pastila e donaćiaqiri si sar default jekh tikno ♥ buton (zurălil pe pe touch/Space) taj e pagina si le jekhe tele margineaça.
- Struktura: `nav` bi role `tablist` pe o landmark korkoro (o tablist si andre), `aside` vaś donaćii, titluri h1→h2 ano rând, h1 taj ano „Play” dikhipen (axe: 0 violaćii ano sa e 4 dikhipena); o CSP hash e skriptosqiro si palpale kalkulime.
