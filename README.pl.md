# Scopone fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.1.3 · **Ostatnia aktualizacja:** 22.11.2026

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas rodziny gier Scopa/Scopone z włoską talią 40 kart: 8 wariantów, w które można grać przeciwko sztucznej inteligencji, w jednym pliku HTML działającym offline.

**Na żywo:** https://chiuta.github.io/Scopone-fara-frontiere/

![Zrzut ekranu](screenshot.en.png)

**Uwaga 2.0.1:** wyłącznie dokumentacja (sekcje Status i Offline, CHANGELOG.md); kod aplikacji bez zmian. Recenzja zaleciła funkcję podpowiedzi (już obecną: 💡 / klawisz H) i nic więcej dla tej aplikacji.

## Czym jest

Atlas (15 kart: pochodzenie, zasady, różnice regionalne, przybliżenia, źródła) oraz prawdziwa gra przeciwko lokalnemu przeciwnikowi AI (heurystyka / Monte Carlo, nie LLM). Kolory (Denari, Coppe, Spade, Bastoni) są narysowane naszym własnym SVG, bez kopiowania talii regionalnych; jest też tryb z kolorami francuskimi ♦♥♠♣ dla tych, którzy nie znają talii.

## Funkcje (zweryfikowane w kodzie i testach)

- Silnik oddzielony od interfejsu (czyste funkcje: stan → legalne ruchy → nowy stan), testowany w Node.
- Wyczerpujący generator legalnych zbić (DFS z przycinaniem), zweryfikowany względem pełnego wyliczenia 2^n.
- Wybór zbicia: po wybraniu karty możliwe zbicia są wstępnie wypisane, a karty na stole podświetlone; jeśli istnieje kilka kombinacji, wybierasz; możesz też zaznaczać karty na stole (walidacja: wybór musi być legalnym zbiciem).
- Pełna obsługa klawiaturą: ← → karty, Enter/Spacja wybiera, ↑ ↓ lub 1–9 wybierają zbicie, Enter potwierdza, Esc anuluje.
- **Podpowiedź (💡 / klawisz H)** w twojej turze: podświetla kartę i zbicie, które wybrałaby prosta heurystyka AI, zastosowana tylko do tego, co widzisz (nie do ukrytych kart). Używa oddzielnego generatora losowego, więc nie zmienia tasowania ani ruchów AI; nie wchodzi do statystyk i nie gwarantuje optymalnego ruchu. Teksty są we wszystkich 8 językach.
- Punktacja: scope, karty, denari, settebello, primiera (7=21, 6=18, As=16, 5=15, 4=14, 3=13, 2=12, figury=10; brakujący kolor nie daje nic), opcjonalnie Re bello i Napola/Napoleone; Cirulla: premie za rękę/rozdającego, piccola, grande, cappotto.
- Interfejs w 8 językach (RO/EN/FR/IT/ES/PT/DE/HU) z automatycznym wykrywaniem; długie teksty w atlasie: RO + EN (w FR/IT/ES/PT/DE/HU wyświetlany jest angielski, z adnotacją „tekst po angielsku”). Zgodność kluczy jest weryfikowana skryptem.
- Tasowanie przy użyciu `crypto.getRandomValues` (rejection sampling) lub odtwarzalnego ziarna (mulberry32).
- Dostępność: aria-live, widoczny fokus, cele ≥44 px (z wyjątkiem stałej pastylki darowizn w stopce, skopiowanej z serii), kontrast ≥4,5:1 (zmierzony), `prefers-reduced-motion`, 390 px bez przewijania poziomego, `<noscript>`.

## Warianty

| Nazwa | Grywalny? | ⚠ Przybliżenia |
|---|---|---|
| Scopa (2 graczy) | tak | — (wierna Pagatowi; brak „chiamarsi fuori”) |
| Scopone 9 kart + 4 na stole (4 graczy w parach) | tak | ⚠ między źródłami sporna jest tylko NAZWA (patrz niżej); zasady są takie jak w źródłach |
| Scopone 10 kart, pusty stół (4 graczy) — „scientifico” u Pagata/Aranzulli, „a 10 carte” w Wikipedii | tak | ⚠ sporna jest tylko NAZWA; scopa na ostatniej karcie: opcja (domyślnie nie jest liczona) |
| Scopa a 15 (wersje a i b od Pagata; b = ta sama karta, zestaw tej samej wartości lub zestaw dający 15) | tak | wersja 3 i „minimum kart” tylko w atlasie |
| Asso piglia tutto | tak | ⚠ przy kilku asach na stole as zbiera jednego do twojego wyboru (Pagat tego nie precyzuje) |
| Scopa d'assi (4 graczy, 10 kart) | tak | ⚠ źródła różnią się szczegółami |
| Cirulla | tak | ⚠ premie ogłaszane automatycznie; piccola/grande na podstawie jednego streszczenia |
| Rubamazzo | tak | ⚠ zmienne zasady regionalne, proste AI |
| Scopa Bazzica, scalette/Napola, Sbarazzina/Piva, Scopa corsa, Chkobba, Hurrikan, Cicera/Cirullone | tylko atlas | — |

O nazwach: „po 9 kart każdemu i pusty stół” jest niemożliwe (4×9=36). Istnieją dwie gry: 9 kart + 4 na stole oraz 10 kart przy pustym stole. Pagat i jeden włoski poradnik (Aranzulla) nazywają wariant 10-kartowy „Scopone scientifico”; włoska i angielska Wikipedia nazywają „scientifico” wariant 9+4, a 10-kartowy „Scopone a 10 carte”. Dlatego aplikacja oznacza je liczbą kart i opatruje znakiem ⚠. Punkty za rozdanie nie sumują się do stałej wartości 11; „11” to cel gry (opcjonalnie 21).

## Instrukcja użytkownika

1. W zakładce „Atlas” przeczytaj kartę wariantu i naciśnij „▶ Graj”, albo przejdź do „Graj”.
2. Wybierz wariant, poziom AI, cel, opcje zasad; puste „Seed” = losowe tasowanie. „▶ Rozpocznij mecz”.
3. W swojej turze wybierz kartę z ręki; możliwe zbicia pojawiają się poniżej i są podświetlone na stole. Wybierz jedno (kliknięciem, ↑↓ lub cyfrą) i naciśnij „Potwierdź” / Enter. Jeśli nie ma zbicia, karta jest kładziona na stole. Zbicie jest obowiązkowe, gdy jest możliwe.
4. Pod koniec rozdania pojawia się tabela punktów; „Następne rozdanie” lub „Nowy mecz”.
5. Opcjonalnie: „Pokaż ręce AI” (tylko do nauki) i „Pokaż zagrane karty” (pomoc dla pamięci).

## AI (uczciwy opis)

To nie jest LLM. „Heurystyka”: wartość ruchu + oszacowanie ryzyka scopy na podstawie niewidzianych kart. „Monte Carlo”: determinizacja (możliwe rozkłady niewidzianych kart) + symulacje z polityką heurystyczną. AI otrzymuje tylko obserwację (stół, własną rękę, karty odrzucone, liczbę kart pozostałych graczy): test weryfikuje, że obserwacje i decyzje są identyczne po spermutowaniu ukrytych kart. Zmierzone (niezależny audyt, 40 próbek z deterministycznym budżetem pracy, mecze ze zmianą miejsc, MC przeciwko heurystyce): Scopa 136/200 (68% ±6,5), Scopone 9+4 103/160 (64% ±7,4), Scopone 10 kart 90/160 (56% ±7,7 — przewaga nie została statystycznie wykazana), Cirulla 100/150 (67% ±7,5), Scopa d'assi 128/200 (64% ±6,7), Scopa a 15 132/200 (66% ±6,6), Asso piglia tutto 130/200 (65% ±6,6; ostatnie trzy z nieco większym budżetem); heurystyka pokonuje losowego przeciwnika 185/200 w Scopie. Nie jest to gracz poziomu turniejowego. (Uwaga: przy 10 próbkach na ruch MC przegrywało w Scopone — 38% i 31%; dlatego jest ich teraz do 40, ograniczone budżetem pracy: w Chromium ~99% ruchów poniżej ~115 ms, rzadko szczyt ~200 ms.)

## Testy (poza pakietem)

53 testy silnika (w tym 500 meczów AI przeciwko AI w każdym z 7 wariantów z ruchami walidowanymi na każdym kroku, niezmiennik 40 kart, wyniki porównane z niezależną implementacją, 60 000 porównań generatora z pełnym wyliczeniem), 17 testów UI w Playwright (kompletny mecz przez UI dla każdego wariantu, CSP, sieć, urządzenia mobilne, klawiatura, kontrast, zablokowany localStorage) oraz zgodność i18n.

## Prywatność i sieć

Brak sieci, konta i telemetrii; ścisłe CSP (`default-src 'none'`, skrypty dozwolone tylko po skrócie SHA-256, brak `connect-src`). `localStorage` (w try/catch) tylko dla języka, talii, ostatniego wariantu, lokalnych statystyk. Linki Buy Me a Coffee w stopce otwierają się tylko po kliknięciu (`rel=noopener`).

## Ograniczenia i ostrzeżenia

- Zasady przeczytano na Pagat.com, we włoskiej Wikipedii i we włoskich poradnikach; nie udało się zapoznać z przepisami Włoskiej Federacji Scopone.
- Tam, gdzie źródła się różnią (nazwy Scopone/scientifico — sprawdzone u Pagata, Aranzulli, Sisal, w Wikipedii IT/EN; cel 11 vs 21; scopa na ostatniej karcie), karta podaje, co zaimplementowano; opcje są udostępnione.
- Cirulla i Rubamazzo mają przybliżenia ⚠; AI nie jest na poziomie turniejowym.
- Karty są oryginalnymi rysunkami, nie reprodukcjami talii regionalnych.

## Źródła

pagat.com/fishing/scopa.html · scopone.html · cirulla.html · it.wikipedia.org (Scopone scientifico, Rubamazzetto) · en.wikipedia.org (Scopone) · aranzulla.it (Scopone scientifico) · sisal.it (Scopone) · qualcherisposta.it (Rubamazzo).

## Użycie lokalne

Pobierz `index.html` i otwórz go w przeglądarce; działa bez internetu.

## Status

Stabilna, wersja 2.0.1 (27.10.2026). 8 wariantów jest grywalnych przeciwko lokalnemu AI (heurystyka / Monte Carlo), z podpowiedzią (💡 / H), trenerem strategii, lokalnymi statystykami i grą dwuosobową przez sieć. Ujednolicony lokalny tryb wieloosobowy dla gier karcianych jest planowany, nie zaimplementowany. Zmiany: `CHANGELOG.md`.

## Offline

Jeden plik, `index.html`: bez CDN, bez zewnętrznych czcionek ani skryptów, bez śledzenia, bez kont. Ścisłe CSP (`default-src 'none'`) blokuje połączenia sieciowe; service worker buforuje aplikację na potrzeby uruchamiania offline. Opcjonalna gra dwuosobowa łączy graczy bezpośrednio (WebRTC, ręczna sygnalizacja).

## Licencja

MIT — zobacz plik LICENSE

## Autor

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Podsumowanie po angielsku

Jednoplikowy atlas offline rodziny Scopa/Scopone z włoską talią 40 kart (oryginalne kolory SVG, tryb kolorów francuskich): 8 wariantów grywalnych przeciwko lokalnemu AI (Scopa, Scopone 9+4 ⚠nazwa, Scopone 10 kart ⚠nazwa — źródła nie zgadzają się, który jest „scientifico”, Scopa a 15, Asso piglia tutto ⚠, Scopa d'assi ⚠, Cirulla ⚠, Rubamazzo ⚠), 7 tylko w atlasie. Interfejs w 8 językach, długie teksty RO+EN. Wyczerpujący generator legalnych zbić zweryfikowany względem brute force; 500 meczów AI przeciwko AI na wariant bez naruszeń. Brak sieci, brak telemetrii. Licencja MIT.

## Nowe funkcje (v1.1.0)

- **Gra dwuosobowa przez sieć** (przycisk „Graj we dwóch przez sieć”): mecz Scopone między dwoma ludźmi, gospodarz ma miejsce 0, gość miejsce 1. Rozdanie jest identyczne dla obu (wspólne ziarno), ręka przeciwnika pozostaje ukryta, ruchy poza kolejnością są odrzucane, podpowiedź AI jest wyłączona. Połączenie powstaje bezpośrednio między dwiema przeglądarkami (WebRTC), bez naszego serwera: wymieniacie dwa teksty (offer/answer), jako tekst lub kod QR, dowolnym wybranym kanałem. Domyślnie nie jest kontaktowany żaden serwer STUN; STUN można wpisać ręcznie w oknie połączenia, tylko jeśli tego chcesz (to jedyne możliwe wyjście do sieci i następuje wyłącznie z twojego wyboru). Jeśli łącze zostanie przerwane, aplikacja to pokazuje i może wznowić grę z dziennika ruchów.
- **Czytanie kart głosem** (przycisk „Posłuchaj karty” w atlasie): tytuł, pochodzenie i zasady, za pomocą syntezy mowy przeglądarki (FFF.tts), z wyborem głosu w „O aplikacji”; jeśli nie ma głosu, pojawia się komunikat, nie błąd. Długie teksty są po angielsku, więc są czytane głosem angielskim (zaznaczone w aplikacji).
- **Wspólny zestaw** (core, label, bundle, p2p, qr, tts): etykieta wersji, kopia zapasowa .fff.json z lokalnymi statystykami.
- Nowe teksty są we wszystkich 8 językach (ro, en, fr, it, es, pt, hu, de); tłumaczenia fr/it/es/pt/hu/de są automatyczne i niezweryfikowane przez native speakerów.
- Testy: `tests/fff-r8.test.mjs` (Playwright, sieć zablokowana, dwa konteksty połączone przez prawdziwe okno dialogowe, axe 0 naruszeń przy 1280 i 360 px).

## Historia / Changelog

### 1.2.5 — 2026-10-23

- Klucze pamięci lokalnej używają teraz prefiksu `scopone.` (`FFF.store.migrate` przy uruchomieniu, przed jakimkolwiek odczytem): istniejące dane są zachowywane automatycznie, a stare kopie `.fff.json` można nadal importować.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu; cele dotykowe i rozmiar tekstu poprawione.

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem

### 14 października 2026 (v1.1.0)
- Nowość: gra dwuosobowa przez sieć (WebRTC, bez serwera), czytanie kart głosem, wspólny zestaw (etykieta, kopia .fff.json), 8 języków dla nowych funkcji, testy.

### 12 października 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji

### 11 października 2026
- Wiersz pod selektorem wariantu w „Graj” pokazywał liczbę graczy po rumuńsku w pozostałych językach („2 (3 or 4 in pairs: atlas only)”) oraz podwójne „⚠ ⚠”; teraz jest przetłumaczony na wszystkie 7 języków, a przy przybliżeniach pojawia się pojedyncze ⚠.
- Pastylka darowizn („Wesprzyj:”, etykiety ARIA, tytuły) podąża teraz za językiem interfejsu (7 języków) i nie zostaje już po rumuńsku.
- Przycisk **Podpowiedź** (💡, klawisz H) dla ruchu gracza, we wszystkich grywalnych wariantach (w tym Rubamazzo) i w 7 językach.
- Etykiety w atlasie (filtr „Wszystkie”, liczba graczy, tagi kart, etykiety ARIA) są teraz przetłumaczone na wszystkie 7 języków, bez mieszania RO/EN.
- Na ekranach ≤560 px pastylka darowizn jest domyślnie małym przyciskiem ♥ (rozwija się dotykiem/Spacją), a strona ma dolny margines.
- Struktura: `nav` bez roli `tablist` na samym landmarku (tablist jest w środku), `aside` dla darowizn, nagłówki h1→h2 po kolei, h1 także w widoku „Graj” (axe: 0 naruszeń we wszystkich 4 widokach); skrót CSP skryptu został przeliczony.
