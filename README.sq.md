# Scopone fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.1.3 · **Përditësimi i fundit:** 22 nëntor 2026

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një atlas i familjes Scopa/Scopone me kuvertën italiane prej 40 letrash: 8 variante që luhen kundër një inteligjence artificiale, në një skedar të vetëm HTML jashtë linje.

**Drejtpërdrejt:** https://chiuta.github.io/Scopone-fara-frontiere/

![Pamje ekrani](screenshot.en.png)

**Shënim 2.0.1:** vetëm dokumentacion (seksionet Gjendja dhe Jashtë linje, CHANGELOG.md); kodi i aplikacionit nuk ka ndryshuar. Shqyrtimi rekomandoi veçorinë e sugjerimit (e pranishme tashmë: 💡 / tasti H) dhe asgjë tjetër për këtë aplikacion.

## Çfarë është

Një atlas (15 fletë: origjina, rregullat, dallimet rajonale, përafrimet, burimet) dhe një lojë e vërtetë kundër një kundërshtari lokal me IA (heuristik / Monte Carlo, jo LLM). Simbolet e letrave (Denari, Coppe, Spade, Bastoni) janë vizatuar me SVG tonë, pa kopjuar kuvertat rajonale; ka edhe një mënyrë me simbole franceze ♦♥♠♣ për ata që nuk e njohin kuvertën.

## Veçoritë (të verifikuara në kod dhe në teste)

- Motori i ndarë nga ndërfaqja (funksione të pastra: gjendje → lëvizje të ligjshme → gjendje e re), i testuar në Node.
- Gjenerator shterues i kapjeve të ligjshme (DFS me krasitje), i verifikuar kundrejt numërimit shterues 2^n.
- Zgjedhja e kapjes: pas zgjedhjes së një letre, kapjet e mundshme listohen paraprakisht dhe letrat në tavolinë theksohen; nëse ka disa kombinime, zgjidhni ju; mund të shënoni edhe letrat në tavolinë (validimi: përzgjedhja duhet të jetë kapje e ligjshme).
- Tastierë e plotë: ← → letrat, Enter/Hapësira zgjedh, ↑ ↓ ose 1–9 zgjedhin kapjen, Enter konfirmon, Esc anulon.
- **Sugjerim (💡 / tasti H)** në radhën tuaj: thekson letrën dhe kapjen që do të zgjidhte heuristika e thjeshtë e IA-së, e zbatuar vetëm mbi atë që shihni (jo mbi letrat e fshehura). Përdor një gjenerator të veçantë të rastësishëm, ndaj nuk ndryshon përzierjen as lëvizjet e IA-së; nuk hyn në statistika dhe nuk garanton lëvizjen optimale. Tekstet janë në të 8 gjuhët.
- Pikëzimi: scope, letra, denari, settebello, primiera (7=21, 6=18, Asi=16, 5=15, 4=14, 3=13, 2=12, figurat=10; një simbol që mungon nuk jep asgjë), opsionalisht Re bello dhe Napola/Napoleone; Cirulla: bonuse për dorën/shpërndarësin, piccola, grande, cappotto.
- Ndërfaqe në 8 gjuhë (RO/EN/FR/IT/ES/PT/DE/HU) me zbulim automatik; tekste të gjata në atlas: RO + EN (në FR/IT/ES/PT/DE/HU shfaqet anglishtja, me shënimin „tekst në anglisht“). Barazia e çelësave verifikohet me skript.
- Përzierja me `crypto.getRandomValues` (rejection sampling) ose me një farë të riprodhueshme (mulberry32).
- Aksesueshmëria: aria-live, fokus i dukshëm, objektiva ≥44 px (përveç pilulës fikse të dhurimeve në fund të faqes, e kopjuar nga seria), kontrast ≥4,5:1 (i matur), `prefers-reduced-motion`, 390 px pa rrëshqitje horizontale, `<noscript>`.

## Variantet

| Emri | Luhet? | ⚠ Përafrime |
|---|---|---|
| Scopa (2 lojtarë) | po | — (besnike ndaj Pagat; mungon „chiamarsi fuori“) |
| Scopone 9 letra + 4 në tavolinë (4 lojtarë në çifte) | po | ⚠ vetëm EMRI është i diskutueshëm mes burimeve (shih më poshtë); rregullat janë ato të burimeve |
| Scopone 10 letra, tavolinë bosh (4 lojtarë) — „scientifico“ te Pagat/Aranzulla, „a 10 carte“ te Wikipedia | po | ⚠ vetëm EMRI është i diskutueshëm; scopa në letrën e fundit: opsion (si parazgjedhje nuk numërohet) |
| Scopa a 15 (versionet a dhe b nga Pagat; b = letër e njëjtë, bashkësi me të njëjtën vlerë ose bashkësi që jep 15) | po | versioni 3 dhe „minimumi i letrave“ vetëm në atlas |
| Asso piglia tutto | po | ⚠ kur ka disa asa në tavolinë, asi merr një sipas zgjedhjes suaj (Pagat nuk e specifikon) |
| Scopa d'assi (4 lojtarë, 10 letra) | po | ⚠ burimet ndryshojnë në detaje |
| Cirulla | po | ⚠ bonuset shpallen automatikisht; piccola/grande sipas një përmbledhjeje të vetme |
| Rubamazzo | po | ⚠ rregulla rajonale të ndryshueshme, IA e thjeshtë |
| Scopa Bazzica, scalette/Napola, Sbarazzina/Piva, Scopa corsa, Chkobba, Hurrikan, Cicera/Cirullone | vetëm atlas | — |

Rreth emrave: „9 letra secili dhe tavolinë bosh“ është e pamundur (4×9=36). Ka dy lojëra: 9 letra + 4 në tavolinë dhe 10 letra me tavolinë bosh. Pagat dhe një udhëzues italian (Aranzulla) e quajnë variantin me 10 letra „Scopone scientifico“; Wikipedia italiane dhe angleze e quajnë „scientifico“ variantin 9+4 dhe atë me 10 letra „Scopone a 10 carte“. Prandaj aplikacioni i etiketon sipas numrit të letrave dhe i shënon me ⚠. Pikët për dorë nuk përbëjnë një shumë konstante prej 11; „11“ është objektivi i lojës (opsionalisht 21).

## Udhëzuesi i përdoruesit

1. Nga skeda „Atlas“ lexoni fletën e një varianti dhe shtypni „▶ Luaj“, ose shkoni te „Luaj“.
2. Zgjidhni variantin, nivelin e IA-së, objektivin, opsionet e rregullave; „Seed“ bosh = përzierje e rastësishme. „▶ Fillo ndeshjen“.
3. Në radhën tuaj zgjidhni një letër nga dora; kapjet e mundshme shfaqen më poshtë dhe theksohen në tavolinë. Zgjidhni një (me klikim, ↑↓ ose shifrën) dhe shtypni „Konfirmo“ / Enter. Nëse nuk ka kapje, letra vendoset në tavolinë. Kapja është e detyrueshme kur është e mundur.
4. Në fund të dorës shfaqet tabela e pikëve; „Dora tjetër“ ose „Ndeshje e re“.
5. Opsionale: „Shfaq duart e IA-së“ (vetëm për të mësuar) dhe „Shfaq letrat e luajtura“ (ndihmë për kujtesën).

## IA (një përshkrim i ndershëm)

Nuk është LLM. „Heuristik“: vlera për lëvizje + vlerësimi i rrezikut të scopës nga letrat e padukura. „Monte Carlo“: përcaktëzim (shpërndarje të mundshme të letrave të padukura) + simulime me politikë heuristike. IA merr vetëm një vëzhgim (tavolinën, dorën e vet, letrat e hedhura, numrin e letrave të të tjerëve): testi verifikon që vëzhgimet dhe vendimet janë identike kur letrat e fshehura ndërrohen. Të matura (audit i pavarur, 40 mostra me buxhet pune deterministik, ndeshje me ndërrim vendesh, MC kundër heuristikut): Scopa 136/200 (68% ±6,5), Scopone 9+4 103/160 (64% ±7,4), Scopone 10 letra 90/160 (56% ±7,7 — avantazhi nuk është demonstruar statistikisht), Cirulla 100/150 (67% ±7,5), Scopa d'assi 128/200 (64% ±6,7), Scopa a 15 132/200 (66% ±6,6), Asso piglia tutto 130/200 (65% ±6,6; tre të fundit me buxhet pak më të madh); heuristiku mund një kundërshtar të rastësishëm 185/200 në Scopa. Nuk është lojtar i nivelit të turneve. (Shënim: me 10 mostra për lëvizje, MC humbi në Scopone — 38% dhe 31%; prandaj tani janë deri në 40, të kufizuara nga një buxhet pune: në Chromium ~99% e lëvizjeve nën ~115 ms, rrallë një kulm ~200 ms.)

## Testet (jashtë paketës)

53 teste të motorit (përfshirë 500 ndeshje IA kundër IA në secilin nga 7 variantet me lëvizje të validuara në çdo hap, pandryshueshmërinë e 40 letrave, rezultate të krahasuara me një zbatim të pavarur, 60 000 krahasime të gjeneratorit kundrejt numërimit shterues), 17 teste UI me Playwright (një ndeshje e plotë përmes UI për secilin variant, CSP, rrjeti, celulari, tastiera, kontrasti, localStorage i bllokuar) dhe barazia i18n.

## Privatësia dhe rrjeti

Pa rrjet, llogari apo telemetri; CSP strikte (`default-src 'none'`, skriptet lejohen vetëm me hash SHA-256, pa `connect-src`). `localStorage` (në try/catch) vetëm për gjuhën, kuvertën, variantin e fundit, statistikat lokale. Lidhjet Buy Me a Coffee në fund të faqes hapen vetëm me klikim (`rel=noopener`).

## Kufizime dhe paralajmërime

- Rregullat u lexuan nga Pagat.com, Wikipedia italiane dhe udhëzues italianë; rregulloret e Federatës Italiane të Scopone-s nuk mund të konsultoheshin.
- Aty ku burimet ndryshojnë (emrat Scopone/scientifico — verifikuar te Pagat, Aranzulla, Sisal, Wikipedia IT/EN; objektivi 11 kundrejt 21; scopa në letrën e fundit) fleta thotë çfarë u zbatua; opsionet janë të ekspozuara.
- Cirulla dhe Rubamazzo kanë përafrime ⚠; IA nuk është e nivelit të turneve.
- Letrat janë vizatime origjinale, jo riprodhime të kuvertave rajonale.

## Burimet

pagat.com/fishing/scopa.html · scopone.html · cirulla.html · it.wikipedia.org (Scopone scientifico, Rubamazzetto) · en.wikipedia.org (Scopone) · aranzulla.it (Scopone scientifico) · sisal.it (Scopone) · qualcherisposta.it (Rubamazzo).

## Përdorimi lokal

Shkarkoni `index.html` dhe hapeni në një shfletues; funksionon pa internet.

## Gjendja

E qëndrueshme, versioni 2.0.1 (27 tetor 2026). 8 variante luhen kundër IA-së lokale (heuristik / Monte Carlo), me sugjerimin (💡 / H), trajnerin e strategjisë, statistikat lokale dhe një lojë me dy lojtarë përmes rrjetit. Një mënyrë e unifikuar lokale me shumë lojtarë për lojërat me letra është e planifikuar, jo e zbatuar. Ndryshimet: `CHANGELOG.md`.

## Jashtë linje

Një skedar i vetëm, `index.html`: pa CDN, pa shkronja apo skripta të jashtme, pa gjurmim, pa llogari. Një CSP strikte (`default-src 'none'`) bllokon lidhjet e rrjetit; një service worker e ruan aplikacionin në cache për nisje jashtë linje. Loja opsionale me dy lojtarë i lidh lojtarët drejtpërdrejt (WebRTC, sinjalizim manual).

## Licenca

MIT — shihni skedarin LICENSE

## Autori

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Përmbledhje në anglisht

Atlas jashtë linje në një skedar të vetëm i familjes Scopa/Scopone me një kuvertë italiane prej 40 letrash (simbole origjinale SVG, mënyrë me simbole franceze): 8 variante që luhen kundër një IA lokale (Scopa, Scopone 9+4 ⚠emri, Scopone 10 letra ⚠emri — burimet nuk pajtohen se cili është „scientifico“, Scopa a 15, Asso piglia tutto ⚠, Scopa d'assi ⚠, Cirulla ⚠, Rubamazzo ⚠), 7 vetëm në atlas. UI në 8 gjuhë, tekste të gjata RO+EN. Gjenerator shterues i kapjeve të ligjshme i verifikuar kundrejt forcës brutale; 500 ndeshje IA kundër IA për variant pa shkelje. Pa rrjet, pa telemetri. Licenca MIT.

## Veçori të reja (v1.1.0)

- **Lojë me dy lojtarë përmes rrjetit** (butoni „Luaj me dy lojtarë, përmes rrjetit“): një ndeshje Scopone mes dy njerëzve, pritësi ka vendin 0, i ftuari vendin 1. Shpërndarja është identike për të dy (farë e përbashkët), dora e kundërshtarit mbetet e fshehur, lëvizjet jashtë radhe refuzohen, sugjerimi i IA-së është çaktivizuar. Lidhja bëhet drejtpërdrejt mes dy shfletuesve (WebRTC), pa server të yni: shkëmbeni dy tekste (offer/answer), si tekst ose kod QR, përmes çdo kanali që zgjidhni. Si parazgjedhje nuk kontaktohet asnjë server STUN; një STUN mund të futet manualisht në dritaren e lidhjes, vetëm nëse e dëshironi (kjo është e vetmja dalje e mundshme në rrjet dhe ndodh vetëm me zgjedhjen tuaj). Nëse lidhja ndërpritet, aplikacioni e tregon dhe mund ta rifillojë lojën nga regjistri i lëvizjeve.
- **Leximi me zë i fletëve** (butoni „Dëgjo fletën“ në atlas): titulli, origjina dhe rregullat, përmes sintezës së të folurit të shfletuesit (FFF.tts), me përzgjedhës zëri te „Rreth“; nëse nuk ka zë, shfaqet një mesazh, jo një gabim. Tekstet e gjata janë në anglisht, prandaj lexohen me zë anglisht (shënuar në aplikacion).
- **Kit i përbashkët** (core, label, bundle, p2p, qr, tts): etiketa e versionit, kopja rezervë .fff.json me statistikat lokale.
- Tekstet e reja janë në të 8 gjuhët (ro, en, fr, it, es, pt, hu, de); përkthimet fr/it/es/pt/hu/de janë automatike dhe jo të verifikuara nga folës amtarë.
- Testet: `tests/fff-r8.test.mjs` (Playwright, rrjeti i bllokuar, dy kontekste të lidhura përmes dritares reale, axe 0 shkelje në 1280 dhe 360 px).

## Historiku / Changelog

### 1.2.5 — 2026-10-23

- Çelësat e ruajtjes lokale tani përdorin parashtesën `scopone.` (`FFF.store.migrate` në nisje, para çdo leximi): të dhënat ekzistuese ruhen automatikisht, dhe kopjet rezervë të vjetra `.fff.json` mund të importohen ende.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit; objektivat e prekjes dhe madhësia e tekstit u korrigjuan.

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracione, mbrojtje kundër clickjacking

### 14 tetor 2026 (v1.1.0)
- E re: lojë me dy lojtarë përmes rrjetit (WebRTC, pa server), leximi me zë i fletëve, kit i përbashkët (etiketë, kopje rezervë .fff.json), 8 gjuhë për veçoritë e reja, teste.

### 12 tetor 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion

### 11 tetor 2026
- Rreshti nën përzgjedhësin e variantit te „Luaj“ shfaqte numrin e lojtarëve në rumanisht në gjuhët e tjera („2 (3 or 4 in pairs: atlas only)“) dhe një „⚠ ⚠“ të dyfishtë; tani është përkthyer në të 7 gjuhët dhe për përafrimet shfaqet një ⚠ i vetëm.
- Pilula e dhurimeve („Mbështet:“, etiketat ARIA, titujt) tani ndjek gjuhën e ndërfaqes (7 gjuhë), duke mos mbetur më në rumanisht.
- Butoni **Sugjerim** (💡, tasti H) për lëvizjen e lojtarit, në të gjitha variantet e luajtshme (përfshirë Rubamazzo) dhe në 7 gjuhë.
- Etiketat në atlas (filtri „Të gjitha“, numri i lojtarëve, etiketat e fletëve, etiketat ARIA) tani janë përkthyer në të 7 gjuhët, pa përzierje RO/EN.
- Në ekrane ≤560 px pilula e dhurimeve është si parazgjedhje një buton i vogël ♥ (zgjerohet me prekje/Hapësirë) dhe faqja ka një margjinë poshtë.
- Struktura: `nav` pa rolin `tablist` në vetë landmark-un (tablist është brenda), `aside` për dhurimet, titujt h1→h2 me radhë, h1 edhe në pamjen „Luaj“ (axe: 0 shkelje në të 4 pamjet); hashi CSP i skriptit u rillogarit.
