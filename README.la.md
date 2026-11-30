# Scopone fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.1.3 · **Ultima renovatio:** 2026-11-22

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas familiae Scopa/Scopone cum fasciculo chartarum Italico XL chartarum: 8 variationes contra intellegentiam artificialem ludibiles, in uno tantum fasciculo HTML sine retibus utibili.

**In rete:** https://chiuta.github.io/Scopone-fara-frontiere/

![Imago tabulae](screenshot.en.png)

**Nota 2.0.1:** documenta tantum (partes Status et Sine retibus, CHANGELOG.md); codex applicationis immutatus est. Recensio functionem indicii commendavit (iam adest: 💡 / clavis H) nec quicquam aliud pro hac applicatione.

## Quid sit

Atlas (15 paginae: origo, regulae, differentiae regionales, approximationes, fontes) et ludus verus contra adversarium AI localem (heuristicum / Monte-Carlo, non LLM). Semina (Denari, Coppe, Spade, Bastoni) in SVG nostro proprio delineata sunt, fasciculos regionales non imitantia; adest etiam modus cum seminibus Francicis ♦♥♠♣ pro iis qui fasciculum non norunt.

## Facultates (in codice et in probationibus verificatae)

- Machina ab interfacie separata (functiones purae: status → motus legitimi → status novus), in Node probata.
- Generator exhaustivus captionum legitimarum (DFS cum recisione), cum enumeratione bruta 2^n comparatus.
- Delectus captionis: post electam chartam, captiones possibiles ante enumerantur et chartae in mensa illustrantur; si plures combinationes sunt, tu eligis; chartas in mensa etiam signare potes (validatio: delectus captio legitima esse debet).
- Tota claviatura: ← → chartae, Enter/Space eligit, ↑ ↓ vel 1–9 captionem eligunt, Enter confirmat, Esc abrogat.
- **Indicium (💡 / clavis H)** in vice tua: chartam et captionem illustrat quam heuristica simplex AI eligeret, ad ea tantum applicata quae vides (non ad chartas occultas). Generatore numerorum fortuitorum separato utitur, itaque nec miscendi rationem nec motus AI mutat; in statisticam non intrat nec motum optimum spondet. Textus in omnibus 8 linguis sunt.
- Punctatio: scope, chartae, denari, settebello, primiera (7=21, 6=18, Ace=16, 5=15, 4=14, 3=13, 2=12, figurae=10; semen deficiens nihil valet), ad libitum Re bello et Napola/Napoleone; Cirulla: bona manuum/distributoris, piccola, grande, cappotto.
- Interfacies in 8 linguis (RO/EN/FR/IT/ES/PT/DE/HU) cum detectione automatica; textus longi in atlante: RO + EN (in FR/IT/ES/PT/DE/HU Anglice monstratur, cum nota „textus Anglice“). Paritas clavium scripto verificatur.
- Miscendi ratio per `crypto.getRandomValues` (rejection sampling) vel per semen iterabile (mulberry32).
- Accessibilitas: aria-live, focus visibilis, areae tactiles ≥44 px (excepta pilula donationis fixa in pede paginae, ex serie exscripta), contrastus ≥4,5:1 (mensus), `prefers-reduced-motion`, 390 px sine volutatione horizontali, `<noscript>`.

## Variationes

| Nomen | Ludibilisne? | ⚠ Approximationes |
|---|---|---|
| Scopa (2 lusores) | ita | — (Pagat fidelis; „chiamarsi fuori“ deest) |
| Scopone cum 9 chartis + 4 in mensa (4 lusores in paribus) | ita | ⚠ NOMEN tantum inter fontes disputatur (vide infra); regulae sunt eae quae in fontibus leguntur |
| Scopone cum 10 chartis, mensa vacua (4 lusores) — „scientifico“ apud Pagat/Aranzulla, „a 10 carte“ apud Vicipaediam | ita | ⚠ NOMEN tantum disputatur; scopa in ultima charta: optio (ex condicione non numeratur) |
| Scopa a 15 (versiones a et b ex Pagat; b = charta par, copula eiusdem valoris vel copula quae 15 efficit) | ita | versio 3 et „minimum chartarum“ in atlante tantum |
| Asso piglia tutto | ita | ⚠ pluribus assibus in mensa, as id capit quod elegeris (Pagat non dicit) |
| Scopa d'assi (4 lusores, 10 chartae) | ita | ⚠ fontes in singulis discrepant |
| Cirulla | ita | ⚠ bona automatice declarantur; piccola/grande ex uno conspectu tantum |
| Rubamazzo | ita | ⚠ regulae regionales variabiles, AI simplex |
| Scopa Bazzica, scalette/Napola, Sbarazzina/Piva, Scopa corsa, Chkobba, Hurrikan, Cicera/Cirullone | atlas tantum | — |

De nominibus: „novem chartae singulis et mensa vacua“ fieri non potest (4×9=36). Duo ludi sunt: 9 chartae + 4 in mensa, et 10 chartae cum mensa vacua. Pagat et ductor Italicus (Aranzulla) variationem decem chartarum „Scopone scientifico“ appellant; Vicipaedia Italica et Anglica variationem 9+4 „scientifico“ et eam decem chartarum „Scopone a 10 carte“ appellant. Quare applicatio eas numero chartarum designat et signo ⚠ notat. Puncta per manum non summam constantem 11 efficiunt; „11“ est finis ludi (ad libitum 21).

## Instructio usoris

1. Ex tabula „Atlas“ paginam variationis lege et preme „▶ Ludere“, vel ad „Ludere“ i.
2. Variationem, gradum AI, finem, optiones regularum elige; „Semen“ vacuum = miscendi ratio fortuita. „▶ Certamen incipere“.
3. In vice tua chartam ex manu elige; captiones possibiles infra apparent et in mensa illustrantur. Unam elige (click, ↑↓ vel numerus) et preme „Confirmare“ / Enter. Si nulla captio est, charta in mensa ponitur. Captio obligatoria est cum fieri potest.
4. In fine manus tabula punctorum apparet; „Manus proxima“ vel „Certamen novum“.
5. Ad libitum: „Manus AI ostendere“ (ad discendum tantum) et „Chartas lusas ostendere“ (adiumentum memoriae).

## AI (descriptio sincera)

LLM non est. „Heuristica“: valor per motum + aestimatio periculi scopae ex chartis non visis. „Monte-Carlo“: determinizatio (distributiones possibiles chartarum non visarum) + simulationes cum consilio heuristico. AI observationem tantum accipit (mensam, manum propriam, chartas abiectas, numerum chartarum aliorum): probatio verificat observationes et decisiones easdem esse cum chartae occultae permutantur. Mensum (recensio independens, 40 exempla cum copia laboris deterministica, certamina cum sedibus alternantibus, MC contra heuristicam): Scopa 136/200 (68% ±6,5), Scopone 9+4 103/160 (64% ±7,4), Scopone decem chartarum 90/160 (56% ±7,7 — praestantia statistice non demonstrata), Cirulla 100/150 (67% ±7,5), Scopa d'assi 128/200 (64% ±6,7), Scopa a 15 132/200 (66% ±6,6), Asso piglia tutto 130/200 (65% ±6,6; tres ultimae cum copia paulo maiore); heuristica adversarium fortuitum 185/200 in Scopa vincit. Lusor gradus certaminum publicorum non est. (Nota: cum 10 exemplis per motum, MC in Scopone victus est — 38% et 31%; quare nunc usque ad 40 sunt, copia laboris limitata: in Chromium ~99% motuum sub ~115 ms, raro culmen ~200 ms.)

## Probationes (extra fasciculum)

53 probationes machinae (inter quas 500 certamina AI contra AI in singulis 7 variationibus cum motibus in omni gradu validatis, invariantia XL chartarum, puncta cum implementatione independenti comparata, 60 000 comparationes generatoris contra enumerationem brutam), 17 probationes UI cum Playwright (certamen completum per interfaciem pro qualibet variatione, CSP, rete, telephonum mobile, claviatura, contrastus, localStorage obstructum) et paritas i18n.

## Secretum et rete

Nullum rete, ratio vel telemetria; CSP severa (`default-src 'none'`, scripta tantum per SHA-256 hash permissa, sine `connect-src`). `localStorage` (in try/catch) tantum pro lingua, fasciculo chartarum, ultima variatione, statisticis localibus. Nexus Buy Me a Coffee in pede paginae tantum click aperiuntur (`rel=noopener`).

## Limites et monita

- Regulae ex Pagat.com, Vicipaedia Italica et ductoribus Italicis lectae sunt; statuta Foederationis Italicae Scopone consuli non potuerunt.
- Ubi fontes discrepant (nomina Scopone/scientifico — apud Pagat, Aranzulla, Sisal, Vicipaediam IT/EN verificata; finis 11 contra 21; scopa in ultima charta) pagina dicit quid implementatum sit; optiones expositae sunt.
- Cirulla et Rubamazzo approximationes ⚠ habent; AI gradus certaminum publicorum non est.
- Chartae sunt delineationes originales, non reproductiones fasciculorum regionalium.

## Fontes

pagat.com/fishing/scopa.html · scopone.html · cirulla.html · it.wikipedia.org (Scopone scientifico, Rubamazzetto) · en.wikipedia.org (Scopone) · aranzulla.it (Scopone scientifico) · sisal.it (Scopone) · qualcherisposta.it (Rubamazzo).

## Usus localis

`index.html` descarica et in navigatro aperi; sine interrete operatur.

## Status

Stabilis, versio 2.0.1 (2026-10-27). 8 variationes contra AI localem (heuristicam / Monte-Carlo) ludibiles sunt, cum indicio (💡 / H), praeceptore strategiae, statisticis localibus et ludo duorum lusorum per rete. Modus localis multorum lusorum unificatus per ludos chartarum cogitatur, non est implementatus. Mutationes: `CHANGELOG.md`.

## Sine retibus

Fasciculus unus, `index.html`: sine CDN, sine litterarum formis vel scriptis externis, sine vestigatione, sine rationibus. CSP severa (`default-src 'none'`) nexus retis obstruit; service worker applicationem in cella reponit ad initium sine retibus. Ludus optionalis duorum lusorum lusores directe coniungit (WebRTC, signalizatio manualis).

## Licentia

MIT — vide fasciculum LICENSE

## Auctor

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Summarium Anglicum

Atlas sine retibus in uno fasciculo familiae Scopa/Scopone cum fasciculo Italico XL chartarum (semina SVG originalia, modus seminum Francicorum): 8 variationes contra AI localem ludibiles (Scopa, Scopone 9+4 ⚠nomen, Scopone decem chartarum ⚠nomen — fontes dissentiunt utra sit „scientifico“, Scopa a 15, Asso piglia tutto ⚠, Scopa d'assi ⚠, Cirulla ⚠, Rubamazzo ⚠), 7 in atlante tantum. UI in 8 linguis, textus longi RO+EN. Generator exhaustivus captionum legitimarum cum enumeratione bruta verificatus; 500 certamina AI contra AI per variationem sine violationibus. Nullum rete, nulla telemetria. Licentia MIT.

## Facultates novae (v1.1.0)

- **Ludus duorum lusorum per rete** (bottone „Ludere duobus, per rete“): certamen Scopone inter duos homines, hospes sedem 0 habet, invitatus sedem 1. Distributio utrique eadem est (semen commune), manus adversarii occulta manet, motus extra vicem reiciuntur, indicium AI exstinguitur. Nexus directe inter duos navigatra fit (WebRTC), sine servitore nostro: duos textus (offer/answer) commutas, ut textum vel codicem QR, per quemlibet canalem a te electum. Ex condicione nullus servitor STUN contingitur; STUN manu in fenestra nexus inscribi potest, si id tantum vis (hic est unicus exitus possibilis ad rete et solum ex tua electione fit). Si nexus interrumpitur, applicatio id indicat et ludum ex commentario motuum resumere potest.
- **Lectio vocalis paginarum** (bottone „Paginam audire“ in atlante): titulus, origo et regulae, per synthesim vocis navigatri (FFF.tts), cum electore vocis in „De applicatione“; si nulla vox est, nuntius apparet, non error. Textus longi Anglice sunt, itaque voce Anglica leguntur (in applicatione notatum).
- **Instrumentarium commune** (core, label, bundle, p2p, qr, tts): titulus versionis, exemplar subsidiarium .fff.json cum statisticis localibus.
- Textus novi in omnibus 8 linguis sunt (ro, en, fr, it, es, pt, hu, de); versiones fr/it/es/pt/hu/de automaticae sunt nec a loquentibus nativis verificatae.
- Probationes: `tests/fff-r8.test.mjs` (Playwright, rete obstructum, duo contextus per dialogum verum coniuncti, axe 0 violationes in 1280 et 360 px).

## Historia / Index mutationum

### 1.2.5 — 2026-10-23

- Claves repositionis localis nunc praefixo `scopone.` utuntur (`FFF.store.migrate` in initio, ante omnem lectionem): data exstantia automatice servantur et exemplaria subsidiaria vetera `.fff.json` adhuc importari possunt.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: areae tactiles et magnitudo textus minima; areae tactiles et magnitudo textus correctae.

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, protectio contra clickjacking

### 14 Octobris 2026 (v1.1.0)
- Novum: ludus duorum lusorum per rete (WebRTC, sine servitore), lectio vocalis paginarum, instrumentarium commune (titulus, exemplar subsidiarium .fff.json), 8 linguae pro facultatibus novis, probationes.

### 12 Octobris 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione monstrantur

### 11 Octobris 2026
- Linea sub electore variationum in „Ludere“ numerum lusorum Romanice in ceteris linguis monstrabat („2 (3 or 4 in pairs: atlas only)“) et duplex „⚠ ⚠“; nunc in omnes 7 linguas translata est et unum tantum ⚠ pro approximationibus apparet.
- Pilula donationis („Support:“, tituli ARIA, tituli) nunc linguam interfaciei sequitur (7 linguae), non iam Romanice manens.
- Bottone **Indicium** (💡, clavis H) pro motu lusoris, in omnibus variationibus ludibilibus (inclusa Rubamazzo) et in 7 linguis.
- Tituli in atlante (filtrum „Omnia“, numerus lusorum, signa paginarum, tituli ARIA) nunc in omnes 7 linguas translati sunt, sine mixtione RO/EN.
- In tabulis ≤560 px pilula donationis ex condicione est bottone parvum ♥ (tactu/Space expanditur) et pagina marginem inferiorem habet.
- Structura: `nav` sine munere `tablist` in ipso signo orientationis (tablist intus est), `aside` pro donationibus, tituli h1→h2 ordine, h1 etiam in conspectu „Ludere“ (axe: 0 violationes in omnibus 4 conspectibus); hash CSP scripti recomputatus est.
