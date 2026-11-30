# Scopone fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.1.3 · **Posljednje ažuriranje:** 22. studenoga 2026.

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas obitelji igara Scopa/Scopone s talijanskim špilom od 40 karata: 8 varijanti koje se mogu igrati protiv UI-ja, u jednoj izvanmrežnoj HTML datoteci.

**Uživo:** https://chiuta.github.io/Scopone-fara-frontiere/

![Snimka zaslona](screenshot.en.png)

**Napomena 2.0.1:** samo dokumentacija (odjeljci Status i Izvanmrežno, CHANGELOG.md); kod aplikacije je nepromijenjen. Pregled je preporučio funkciju savjeta (već postoji: 💡 / tipka H) i ništa drugo za ovu aplikaciju.

## Što je to

Atlas (15 listova: podrijetlo, pravila, regionalne razlike, aproksimacije, izvori) i prava igra protiv lokalnog UI protivnika (heuristika / Monte Carlo, ne LLM). Boje (Denari, Coppe, Spade, Bastoni) nacrtane su u našem vlastitom SVG-u, bez kopiranja regionalnih špilova; postoji i način s francuskim bojama ♦♥♠♣ za one koji ne poznaju špil.

## Značajke (provjereno u kodu i testovima)

- Engine odvojen od sučelja (čiste funkcije: stanje → legalni potezi → novo stanje), testiran u Nodeu.
- Iscrpni generator legalnih uzimanja (DFS s podrezivanjem), provjeren prema potpunom nabrajanju 2^n.
- Odabir uzimanja: nakon odabira karte moguća uzimanja unaprijed se ispisuju, a karte na stolu se ističu; ako postoji više kombinacija, vi birate; možete i označiti karte na stolu (validacija: odabir mora biti legalno uzimanje).
- Potpuno upravljanje tipkovnicom: ← → karte, Enter/Razmaknica bira, ↑ ↓ ili 1–9 biraju uzimanje, Enter potvrđuje, Esc otkazuje.
- **Savjet (💡 / tipka H)** na vašem potezu: ističe kartu i uzimanje koje bi odabrala jednostavna heuristika UI-ja, primijenjena samo na ono što vidite (ne na skrivene karte). Koristi zaseban generator slučajnih brojeva, pa ne mijenja miješanje ni poteze UI-ja; ne ulazi u statistiku i ne jamči optimalan potez. Tekstovi su na svih 8 jezika.
- Bodovanje: scope, karte, denari, settebello, primiera (7=21, 6=18, as=16, 5=15, 4=14, 3=13, 2=12, figure=10; boja koja nedostaje ne donosi ništa), neobavezni Re bello i Napola/Napoleone; Cirulla: bonusi za ruku/djelitelja, piccola, grande, cappotto.
- Sučelje na 8 jezika (RO/EN/FR/IT/ES/PT/DE/HU) s automatskim prepoznavanjem; dugi tekstovi u atlasu: RO + EN (u FR/IT/ES/PT/DE/HU prikazuje se engleski, uz napomenu „tekst na engleskom“). Paritet ključeva provjerava se skriptom.
- Miješanje s `crypto.getRandomValues` (rejection sampling) ili ponovljivo sjeme (mulberry32).
- Pristupačnost: aria-live, vidljiv fokus, ciljevi ≥44 px (osim fiksne pilule za donacije u podnožju, preuzete iz serije), kontrast ≥4,5:1 (izmjeren), `prefers-reduced-motion`, 390 px bez vodoravnog pomicanja, `<noscript>`.

## Varijante

| Naziv | Može li se igrati? | ⚠ Aproksimacije |
|---|---|---|
| Scopa (2 igrača) | da | — (vjerno prema Pagatu; „chiamarsi fuori“ nedostaje) |
| Scopone 9 karata + 4 na stolu (4 igrača u parovima) | da | ⚠ među izvorima je sporan samo NAZIV (vidi dolje); pravila su ona iz izvora |
| Scopone 10 karata, prazan stol (4 igrača) — „scientifico“ kod Pagata/Aranzulle, „a 10 carte“ na Wikipediji | da | ⚠ sporan je samo NAZIV; scopa na zadnjoj karti: opcija (prema zadanim postavkama ne računa se) |
| Scopa a 15 (verzije a i b prema Pagatu; b = jednaka karta, skup iste vrijednosti ili skup koji daje 15) | da | verzija 3 i „minimum karata“ samo u atlasu |
| Asso piglia tutto | da | ⚠ s više asova na stolu as uzima jedan prema vašem izboru (Pagat to ne navodi) |
| Scopa d'assi (4 igrača, 10 karata) | da | ⚠ izvori se razlikuju u detaljima |
| Cirulla | da | ⚠ bonusi se objavljuju automatski; piccola/grande na temelju jednog sažetka |
| Rubamazzo | da | ⚠ regionalna pravila variraju, jednostavan UI |
| Scopa Bazzica, scalette/Napola, Sbarazzina/Piva, Scopa corsa, Chkobba, Hurrikan, Cicera/Cirullone | samo atlas | — |

O nazivima: „9 karata svakome i prazan stol“ nemoguće je (4×9=36). Postoje dvije igre: 9 karata + 4 na stolu i 10 karata s praznim stolom. Pagat i jedan talijanski vodič (Aranzulla) varijantu s 10 karata nazivaju „Scopone scientifico“; talijanska i engleska Wikipedija varijantu 9+4 nazivaju „scientifico“, a onu s 10 karata „Scopone a 10 carte“. Zato aplikacija varijante označava brojem karata i obilježava ih znakom ⚠. Bodovi po ruci ne daju stalan zbroj od 11; „11“ je cilj igre (neobavezno 21).

## Korisnički priručnik

1. Na kartici „Atlas“ pročitajte list varijante i pritisnite „▶ Igraj“ ili idite na „Igraj“.
2. Odaberite varijantu, razinu UI-ja, cilj, opcije pravila; prazno „Seed“ = nasumično miješanje. „▶ Započni meč“.
3. Na svom potezu odaberite kartu iz ruke; moguća uzimanja pojavljuju se ispod i ističu se na stolu. Odaberite jedno (klikom, ↑↓ ili znamenkom) i pritisnite „Potvrdi“ / Enter. Ako nema uzimanja, karta se spušta na stol. Uzimanje je obvezno kada je moguće.
4. Na kraju ruke pojavljuje se tablica bodova; „Sljedeća ruka“ ili „Novi meč“.
5. Neobavezno: „Prikaži ruke UI-ja“ (samo za učenje) i „Prikaži odigrane karte“ (pomoć pri pamćenju).

## UI (iskren opis)

Nije LLM. „Heuristika“: vrijednost po potezu + procjena rizika od scope iz neviđenih karata. „Monte Carlo“: determinizacija (moguće raspodjele neviđenih karata) + simulacije s heurističkom politikom. UI prima samo opažanje (stol, vlastitu ruku, odbačene karte, broj karata ostalih): test provjerava jesu li opažanja i odluke identični kada se skrivene karte permutiraju. Izmjereno (neovisni audit, 40 uzoraka s determinističkim proračunom rada, mečevi s izmjeničnim sjedalima, MC protiv heuristike): Scopa 136/200 (68% ±6,5), Scopone 9+4 103/160 (64% ±7,4), Scopone 10 karata 90/160 (56% ±7,7 — prednost nije statistički dokazana), Cirulla 100/150 (67% ±7,5), Scopa d'assi 128/200 (64% ±6,7), Scopa a 15 132/200 (66% ±6,6), Asso piglia tutto 130/200 (65% ±6,6; posljednje tri s nešto većim proračunom); heuristika pobjeđuje nasumičnog protivnika 185/200 u Scopi. Nije igrač turnirske razine. (Napomena: s 10 uzoraka po potezu MC je u Scoponeu gubio — 38% i 31%; zato ih sada ima do 40, ograničenih proračunom rada: u Chromiumu ~99% poteza traje ispod ~115 ms, rijetko se dogodi vrh od ~200 ms.)

## Testovi (izvan paketa)

53 testa enginea (uključujući 500 mečeva UI protiv UI-ja na svakoj od 7 varijanti s potezima validiranima na svakom koraku, invarijantu od 40 karata, bodove usporedene s neovisnom implementacijom, 60 000 usporedbi generatora s potpunim nabrajanjem), 17 Playwright UI testova (cijeli meč kroz sučelje za svaku varijantu, CSP, mreža, mobilni uređaji, tipkovnica, kontrast, blokiran localStorage) i i18n paritet.

## Privatnost i mreža

Bez mreže, računa i telemetrije; stroga CSP (`default-src 'none'`, skripte dopuštene samo putem SHA-256 hasha, bez `connect-src`). `localStorage` (u try/catch) samo za jezik, špil, zadnju varijantu, lokalnu statistiku. Veze Buy Me a Coffee u podnožju otvaraju se samo klikom (`rel=noopener`).

## Ograničenja i upozorenja

- Pravila su pročitana s Pagat.com, talijanske Wikipedije i talijanskih vodiča; propisi Talijanske federacije Scopone nisu mogli biti konzultirani.
- Gdje se izvori razlikuju (nazivi Scopone/scientifico — provjereno kod Pagata, Aranzulle, Sisala, Wikipedije IT/EN; cilj 11 naspram 21; scopa na zadnjoj karti) list navodi što je implementirano; opcije su izložene.
- Cirulla i Rubamazzo imaju aproksimacije ⚠; UI nije turnirske razine.
- Karte su izvorni crteži, a ne reprodukcije regionalnih špilova.

## Izvori

pagat.com/fishing/scopa.html · scopone.html · cirulla.html · it.wikipedia.org (Scopone scientifico, Rubamazzetto) · en.wikipedia.org (Scopone) · aranzulla.it (Scopone scientifico) · sisal.it (Scopone) · qualcherisposta.it (Rubamazzo).

## Lokalna uporaba

Preuzmite `index.html` i otvorite ga u pregledniku; radi bez interneta.

## Status

Stabilna, verzija 2.0.1 (27. 10. 2026.). 8 varijanti može se igrati protiv lokalnog UI-ja (heuristika / Monte Carlo), sa savjetom (💡 / H), trenerom strategije, lokalnom statistikom i mrežnom igrom za dvoje. Jedinstveni lokalni višekorisnički način za kartaške igre planiran je, nije implementiran. Promjene: `CHANGELOG.md`.

## Izvanmrežno

Jedna datoteka, `index.html`: bez CDN-a, bez vanjskih fontova ili skripti, bez praćenja, bez računa. Stroga CSP (`default-src 'none'`) blokira mrežne veze; service worker sprema aplikaciju u predmemoriju za izvanmrežno pokretanje. Neobavezna igra za dvoje povezuje igrače izravno (WebRTC, ručna signalizacija).

## Licencija

MIT — pogledajte datoteku LICENSE

## Autor

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Sažetak na engleskom

Izvanmrežni atlas obitelji Scopa/Scopone u jednoj datoteci s talijanskim špilom od 40 karata (izvorne SVG boje, način s francuskim bojama): 8 varijanti koje se mogu igrati protiv lokalnog UI-ja (Scopa, Scopone 9+4 ⚠naziv, Scopone 10 karata ⚠naziv — izvori se ne slažu koji je „scientifico“, Scopa a 15, Asso piglia tutto ⚠, Scopa d'assi ⚠, Cirulla ⚠, Rubamazzo ⚠), 7 samo u atlasu. Sučelje na 8 jezika, dugi tekstovi RO+EN. Iscrpni generator legalnih uzimanja provjeren prema potpunom nabrajanju; 500 mečeva UI protiv UI-ja po varijanti bez kršenja. Bez mreže, bez telemetrije. Licencija MIT.

## Nove značajke (v1.1.0)

- **Mrežna igra za dvoje** (gumb „Igraj u dvoje, putem mreže“): meč igre Scopone između dvije osobe, domaćin ima sjedalo 0, gost sjedalo 1. Dijeljenje je identično za oboje (zajedničko sjeme), protivnikova ruka ostaje skrivena, potezi izvan reda se odbacuju, savjet UI-ja je isključen. Veza se uspostavlja izravno između dva preglednika (WebRTC), bez našeg poslužitelja: razmjenjujete dva teksta (offer/answer), kao tekst ili QR kod, putem bilo kojeg kanala po vašem izboru. Prema zadanim postavkama ne kontaktira se nijedan STUN poslužitelj; STUN se može ručno unijeti u prozoru veze, samo ako to želite (to je jedini mogući izlaz na mrežu i događa se samo prema vašem izboru). Ako se veza prekine, aplikacija to prikazuje i može nastaviti igru iz dnevnika poteza.
- **Glasovno čitanje listova** (gumb „Slušaj list“ u atlasu): naslov, podrijetlo i pravila, putem sinteze govora preglednika (FFF.tts), s izborom glasa u „O aplikaciji“; ako nema glasa, pojavljuje se poruka, a ne pogreška. Dugi tekstovi su na engleskom, pa se čitaju engleskim glasom (navedeno u aplikaciji).
- **Zajednički komplet** (core, label, bundle, p2p, qr, tts): oznaka verzije, sigurnosna kopija .fff.json s lokalnom statistikom.
- Novi tekstovi su na svih 8 jezika (ro, en, fr, it, es, pt, hu, de); prijevodi fr/it/es/pt/hu/de su automatski i nisu provjereni od izvornih govornika.
- Testovi: `tests/fff-r8.test.mjs` (Playwright, mreža blokirana, dva konteksta povezana kroz pravi dijalog, axe 0 povreda pri 1280 i 360 px).

## Povijest / Dnevnik promjena

### 1.2.5 — 2026-10-23

- Ključevi lokalne pohrane sada koriste prefiks `scopone.` (`FFF.store.migrate` pri pokretanju, prije bilo kakvog čitanja): postojeći podaci čuvaju se automatski, a stare sigurnosne kopije `.fff.json` i dalje se mogu uvoziti.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: ciljevi dodira i minimalna veličina teksta; ciljevi dodira i veličina teksta ispravljeni.

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracija, zaštita od clickjackinga

### 14. listopada 2026. (v1.1.0)
- Novo: mrežna igra za dvoje (WebRTC, bez poslužitelja), glasovno čitanje listova, zajednički komplet (oznaka, sigurnosna kopija .fff.json), 8 jezika za nove značajke, testovi.

### 12. listopada 2026. (v1.0.0)
- 1.0.0 — 2026-10-12: verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji

### 11. listopada 2026.
- Redak ispod odabira varijante u „Igraj“ prikazivao je broj igrača na rumunjskom u drugim jezicima („2 (3 or 4 in pairs: atlas only)“) i dvostruko „⚠ ⚠“; sada je preveden na svih 7 jezika, a za aproksimacije pojavljuje se jedan ⚠.
- Pilula za donacije („Support:“, ARIA oznake, naslovi) sada prati jezik sučelja (7 jezika), ne ostajući na rumunjskom.
- Gumb **Savjet** (💡, tipka H) za igračev potez, u svim varijantama koje se mogu igrati (uključujući Rubamazzo) i na 7 jezika.
- Oznake u atlasu (filtar „Sve“, broj igrača, oznake listova, ARIA oznake) sada su prevedene na svih 7 jezika, bez miješanja RO/EN.
- Na zaslonima ≤560 px pilula za donacije prema zadanim je postavkama mali gumb ♥ (proširuje se dodirom/Razmaknicom), a stranica ima donju marginu.
- Struktura: `nav` bez uloge `tablist` na samom orijentiru (tablist je unutra), `aside` za donacije, naslovi h1→h2 redom, h1 i u prikazu „Igraj“ (axe: 0 povreda u sva 4 prikaza); CSP hash skripte ponovno je izračunat.
