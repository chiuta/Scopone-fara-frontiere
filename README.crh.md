# Scopone fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.1.3 · **Soñki yañartma:** 2026-11-22

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Scopa/Scopone ailesiniñ 40 kartlı italyan destesinen atlası: suniy zekâga qarşı oynalğan 8 variant, bir tek internetsiz HTML dosyasında.

**Canlı:** https://chiuta.github.io/Scopone-fara-frontiere/

![Ekran körünişi](screenshot.en.png)

**Not 2.0.1:** yalıñız belgeleme (Hal ve İnternetsiz bölümleri, CHANGELOG.md); uygulama kodu deñişmedi. Teşkerüv ipucu qabiliyetini tevsiye etti (er kimden bar: 💡 / H tuşu) ve bu uygulama içün başqa bir şey tevsiye etmedi.

## Bu nedir

Bir atlas (15 saife: kelip çıqış, qaideler, bölgeviy farqlar, yaqınlaştırmalar, menbalar) ve yerli suniy zekâ raqibine (evristik / Monte-Carlo, LLM degil) qarşı aqiqiy oyun. Mastlar (Denari, Coppe, Spade, Bastoni) bölgeviy destelerni köçürmey, öz SVG çizgimiznen çizilgendir; desteni bilmegenler içün fransuz mastlı ♦♥♠♣ bir rejim de bardır.

## Qabiliyetler (kodta ve testlerde tasdiqlanğan)

- Motor interfeysten ayrıdır (sade funktsiyalar: hal → qanuniy emirler → yañı hal), Node'da sınalğan.
- Qanuniy alışlarnıñ tam üretkeçi (kesmeli DFS), 2^n zor ile sayımına qarşı tasdiqlanğan.
- Alış saylavı: kart saylağandan soñ mümkün alışlar evelden tizilir ve masadaki kartlar belgilenir; birqaç kombinatsiya olsa, siz saylaysıñız; masadaki kartlarnı da belgilep olasıñız (tasdiq: saylav qanuniy alış olmalı).
- Tam klaviatura: ← → kartlar, Enter/Boşluq saylay, ↑ ↓ yaki 1–9 alışnı saylay, Enter tasdiqlay, Esc ret eter.
- Sıranızda **İpucu (💡 / H tuşu)**: suniy zekâniñ sade evristikası saylağan kartnı ve alışnı, yalıñız körgeniñizge (gizli kartlarğa degil) tatbiq etilgen halda belgiley. Ayrı tesadüfiy san üretkeçini qullana, şunıñ içün qarıştırmanı yaki suniy zekâniñ emirlerini deñiştirmey; statistikağa kirmey ve eñ yahşı emirni kafillemey. Metinler 8 tilniñ episinde bar.
- Sayı: scope, kartlar, denari, settebello, primiera (7=21, 6=18, Tüz=16, 5=15, 4=14, 3=13, 2=12, resimli kartlar=10; eksik mast hiç bir şey bermey), ihtiyariy Re bello ve Napola/Napoleone; Cirulla: el/dağıtıcı bonusları, piccola, grande, cappotto.
- 8 tilde interfeys (RO/EN/FR/IT/ES/PT/DE/HU), avtomatik añlamalı; atlasta uzun metinler: RO + EN (FR/IT/ES/PT/DE/HU'da "metin inglizce" notunen inglizce köstirile). Açar tengligi bir skript ile tasdiqlana.
- `crypto.getRandomValues` ile (ret nümüneleme) yaki tekrarlanır tohum ile (mulberry32) qarıştırma.
- Erişilebilirlik: aria-live, körünür odaq, maqsatlar ≥44 px (altbilgideki, serianen köçürilgen sabit yardım hapı ğayrı), kontrast ≥4,5:1 (ölçülgen), `prefers-reduced-motion`, 390 px'te ufqiy kaydırma yoq, `<noscript>`.

## Variantlar

| Ad | Oynalabilir mi? | ⚠ Yaqınlaştırmalar |
|---|---|---|
| Scopa (2 oyuncı) | ebet | — (Pagat'qa sadıq; "chiamarsi fuori" yoq) |
| Scopone 9 kart + masada 4 (4 oyuncı, juftler ile) | ebet | ⚠ menbalar arasında yalıñız AD munaqaşalıdır (aşağıya baqıñız); qaideler menbalardakinen ayndır |
| Scopone 10 kart, boş masa (4 oyuncı) — Pagat/Aranzulla'da "scientifico", Vikipediya'da "a 10 carte" | ebet | ⚠ yalıñız AD munaqaşalıdır; soñki kartta scopa: ihtiyariy (kelişim boyunca sayılmay) |
| Scopa a 15 (Pagat'tan a ve b versiyaları; b = teñ kart, aynı qıymetli bir set yaki 15 yapqan bir set) | ebet | 3-nci versiya ve "kartlarnıñ asgariy sayısı" yalıñız atlasta |
| Asso piglia tutto | ebet | ⚠ masada birqaç tüz olsa, tüz sizniñ saylağanıñız birini ala (Pagat bunı aytmay) |
| Scopa d'assi (4 oyuncı, 10 kart) | ebet | ⚠ menbalar teferruatlarda farq ete |
| Cirulla | ebet | ⚠ bonuslar avtomatik ilân etile; piccola/grande bir tek hulâsağa dayana |
| Rubamazzo | ebet | ⚠ deñişken bölgeviy qaideler, sade suniy zekâ |
| Scopa Bazzica, scalette/Napola, Sbarazzina/Piva, Scopa corsa, Chkobba, Hurrikan, Cicera/Cirullone | yalıñız atlas | — |

Adlar aqqında: "er keske 9 kart ve boş masa" mümkün degildir (4×9=36). İki oyun bar: 9 kart + masada 4 ve boş masa ile 10 kart. Pagat ve bir italyan rehberi (Aranzulla) 10 kartlı variantnı "Scopone scientifico" dey; italyan ve ingliz Vikipediyası 9+4 variantnı "scientifico", 10 kartlısını "Scopone a 10 carte" dey. Şu sebepten uygulama olarnı kart sayısına köre etiketley ve ⚠ ile işaretley. Elge köre ballar 11 degişmez cem'ine yetmey; "11" oyunnıñ maqsadıdır (ihtiyariy 21).

## Qullanıcı rehberi

1. "Atlas" sekmesinden variantnıñ saifesini oquñ ve "▶ Oyna" basıñ, yaki "Oyna"ğa keçiñ.
2. Variantnı, suniy zekâ seviyesini, maqsadnı, qaide ihtiyarlarını saylañ; boş "Seed" = tesadüfiy qarıştırma. "▶ Maçnı başla".
3. Sıranızda elinizden bir kart saylañ; mümkün alışlar aşağıda körüne ve masada belgilene. Birini saylañ (basuv, ↑↓ yaki rakam) ve "Tasdiqla" / Enter basıñ. Alış olmasa, kart masağa qoyula. Mümkün olğanda alış mecburiydir.
4. Elniñ soñunda bal cedveli peyda ola; "Soñraki el" yaki "Yañı maç".
5. İhtiyariy: "Suniy zekâ ellerini köster" (yalıñız öğrenüv içün) ve "Oynalğan kartlarnı köster" (hatır yardımı).

## Suniy zekâ (dürüst bir tarif)

LLM degildir. "Heuristic": emir başına qıymet + körülmegen kartlardan scopa tehlükesiniñ baalaması. "Monte-Carlo": belgilileştirme (körülmegen kartlarnıñ mümkün tarqatılmaları) + evristik siyaset ile simulyatsiyalar. Suniy zekâ yalıñız bir közetüv ala (masa, öz eli, taşlanğanlar, digerlerinde kart sayısı): sınav gizli kartlar almaştırılğanda közetüvlerniñ ve qararlarnıñ ayniy olğanını tasdiqlay. Ölçülgen (serbest denetleme, belgilengen iş bütçesi ile 40 nümüne, almaşıq oturışlar ile maçlar, MC evristikağa qarşı): Scopa 136/200 (%68 ±6,5), Scopone 9+4 103/160 (%64 ±7,4), Scopone 10 kart 90/160 (%56 ±7,7 — üstünlik statistik olaraq isbatlanmağan), Cirulla 100/150 (%67 ±7,5), Scopa d'assi 128/200 (%64 ±6,7), Scopa a 15 132/200 (%66 ±6,6), Asso piglia tutto 130/200 (%65 ±6,6; soñki üçü azcıq büyükçe bütçe ile); heuristic Scopa'da tesadüfiy raqipni 185/200 yeñe. Turnir seviyesinde oyuncı degildir. (Not: emir başına 10 nümune ile MC Scopone'da yeñildi — %38 ve %31; şunıñ içün şimdi 40'qa qadar, iş bütçesi ile çeklengen: Chromium'da emirlerniñ ~%99'u ~115 ms altında, nadir ~200 ms zirve.)

## Sınavlar (paketten tışarıda)

53 motor sınavı (er biri 7 variantta er adımda tasdiqlanğan emirler ile 500 suniy zekâğa qarşı suniy zekâ maçı, 40 kart deñişmezi, serbest bir tatbiqat ile deñeştirilgen ballar, üretkeç ile zor ile sayımınıñ 60.000 deñeştirmesi), 17 Playwright interfeys sınavı (er variant içün interfeys vastasınen tam maç, CSP, şebeke, mobil, klaviatura, kontrast, bloklanğan localStorage) ve i18n tengligi.

## Mahremiyet ve şebeke

Şebeke, hesap yaki telemetriya yoq; qatiy CSP (`default-src 'none'`, skriptlerge yalıñız SHA-256 hash ile izin berile, `connect-src` yoq). `localStorage` (try/catch içinde) yalıñız til, deste, soñki variant ve yerli statistikalar içün. Altbilgideki Buy Me a Coffee bağlantıları yalıñız basuv ile açıla (`rel=noopener`).

## Çekler ve tenbiler

- Qaideler Pagat.com'dan, italyan Vikipediyasından ve italyan rehberlerinden oqulğan; İtalya Scopone Federatsiyasınıñ nizamlarına müracaat etmek mümkün olmadı.
- Menbalar ayrılğan yerlerde (Scopone/scientifico adları — Pagat, Aranzulla, Sisal, Vikipediya IT/EN'de tasdiqlanğan; maqsad 11 ve 21; soñki kartta scopa) saife neniñ tatbiq etilgenini ayta; ihtiyarlar açıqtır.
- Cirulla ve Rubamazzo ⚠ yaqınlaştırmalarına saiptir; suniy zekâ turnir seviyesinde degildir.
- Kartlar asıl çizgilerdir, bölgeviy destelerniñ kopiyaları degildir.

## Menbalar

pagat.com/fishing/scopa.html · scopone.html · cirulla.html · it.wikipedia.org (Scopone scientifico, Rubamazzetto) · en.wikipedia.org (Scopone) · aranzulla.it (Scopone scientifico) · sisal.it (Scopone) · qualcherisposta.it (Rubamazzo).

## Yerli qullanuv

`index.html` dosyasını yükleñiz ve brauzerde açıñız; internetsiz çalışa.

## Hal

Muvazeneli, versiya 2.0.1 (2026-10-27). 8 variant yerli suniy zekâğa (heuristic / Monte-Carlo) qarşı oynalabile; ipucu (💡 / H), strategiya muallimi, yerli statistikalar ve eki kişilik şebeke oyunı bar. Kart oyunları arasında birleşik yerli köp oyuncılı rejim planlaştırılğan, tatbiq etilmegen. Deñişiklikler: `CHANGELOG.md`.

## İnternetsiz

Bir tek dosya, `index.html`: CDN yoq, haricî şriftler yaki skriptler yoq, közetüv yoq, hesaplar yoq. Qatiy CSP (`default-src 'none'`) şebeke bağlanışlarını bloklay; service worker uygulamanı internetsiz başlatuv içün keşke ala. İhtiyariy eki kişilik oyun oyuncılarnı doğrudan bağlay (WebRTC, qol ile sinyallaşma).

## Lisenziya

MIT — LICENSE dosyasına baqıñız

## Müellif

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## İnglizce hulâsa

40 kartlı italyan destesinen Scopa/Scopone ailesiniñ bir dosyalı internetsiz atlası (asıl SVG mastlar, fransuz mast rejimi): yerli suniy zekâğa qarşı oynalabilgen 8 variant (Scopa, Scopone 9+4 ⚠ad, Scopone 10 kart ⚠ad — menbalar qaysısı "scientifico" olğanında ayrıla, Scopa a 15, Asso piglia tutto ⚠, Scopa d'assi ⚠, Cirulla ⚠, Rubamazzo ⚠), 7'si yalıñız atlasta. 8 tilde interfeys, uzun metinler RO+EN. Zor ile tasdiqlanğan qanuniy alışlarnıñ tam üretkeçi; variant başına qaide bozmasız 500 suniy zekâğa qarşı suniy zekâ maçı. Şebeke yoq, telemetriya yoq. MIT lisenziyası.

## Yañı qabiliyetler (v1.1.0)

- **Eki kişilik şebeke oyunı** ("Eki kişilik oyna, şebeke üzerinden" tüymesi): eki insan arasında Scopone maçı; ev saibi 0 numaralı, misafir 1 numaralı yerni ala. Dağıtım ekisi içün de aynıdır (ortaq tohum), raqipniñ eli gizli qala, sırasız emirler ret etile, suniy zekâ ipucu qapatıla. Bağlanış eki brauzer arasında doğrudan qurula (WebRTC), bizim serverimiznen degil: sayladığıñız er hangi kanal ile, metin yaki QR kod olaraq eki metin (offer/answer) almaştırasıñız. Kelişim boyunca ne bir STUN serverine müracaat etilmey; bağlanış penceresinde STUN qol ile kirsetile, yalıñız isteseñiz (bu şebekege yegane mümkün çıqış ve yalıñız sizniñ saylavıñıznen olıp ola). Bağ üzülse, uygulama bunı köstere ve oyunnı emirler jurnalından devam ettire bile.
- **Saifelerniñ sesli oqulması** (atlasta "Saifeni dinle" tüymesi): serlevha, kelip çıqış ve qaideler, brauzerniñ naqış sintezi (FFF.tts) vastasınen, "Aqqında" bölümindeki ses saylayıcı ile; ses olmasa hata degil, habar peyda ola. Uzun metinler inglizce olğanı içün inglizce ses ile oqulalar (uygulamada qayd etilgen).
- **Umumiy kit** (core, label, bundle, p2p, qr, tts): versiya etiketi, yerli statistikalar ile .fff.json yedegi.
- Yañı metinler 8 tilniñ episinde (ro, en, fr, it, es, pt, hu, de); fr/it/es/pt/hu/de tercimeleri avtomatiktir ve ana tilli olğanlar tarafından tasdiqlanmağan.
- Sınavlar: `tests/fff-r8.test.mjs` (Playwright, şebeke bloklanğan, aqiqiy dialog vastasınen bağlanğan eki muhit, 1280 ve 360 px'te axe 0 ihlâl).

## Tarih / Deñişiklik jurnalı

### 1.2.5 — 2026-10-23

- Yerli saqlav açarları endi `scopone.` ön ekini qullana (başlanğıçta, er oqumadan evel `FFF.store.migrate`): bar olğan malümat avtomatik saqlana ve eski `.fff.json` yedekleri yine içeri alına bile.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: tutuv maqsatları ve asgariy metin ölçüsi; tutuv maqsatları ve metin ölçüsi tüzetildi.

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 tekrar, clickjacking qorçalavı

### 2026 senesi 14 oktyabr (v1.1.0)
- Yañı: eki kişilik şebeke oyunı (WebRTC, serversiz), saifelerniñ sesli oqulması, umumiy kit (etiket, .fff.json yedegi), yañı qabiliyetler içün 8 til, sınavlar.

### 2026 senesi 12 oktyabr (v1.0.0)
- 1.0.0 — 2026-10-12: versiya ve soñki yañartma tarihi uygulamada köstirile

### 2026 senesi 11 oktyabr
- "Oyna"da variant saylayıcınıñ astındaki satır, diger tillerde oyuncı sayısını romen tilinde köstere ("2 (3 or 4 in pairs: atlas only)") ve çift "⚠ ⚠" bar edi; endi 7 tilniñ episine tercime etildi ve yaqınlaştırmalar içün bir tek ⚠ peyda ola.
- Yardım hapı ("Support:", ARIA etiketleri, serlevhalar) endi interfeys tilini taqip ete (7 til), romen tilinde qalmay.
- Oyuncınıñ emiri içün **İpucu** tüymesi (💡, H tuşu), oynalabilgen bütün variantlarda (Rubamazzo da dail) ve 7 tilde.
- Atlastaki etiketler ("Episi" süzgeci, oyuncı sayısı, saife tegleri, ARIA etiketleri) endi 7 tilniñ episine tercime etildi, RO/EN qarışması yoq.
- ≤560 px ekranlarda yardım hapı ög-belgilengen olaraq kiçik ♥ tüymesidir (basuv/Boşluq ile ketişleşe) ve saifede alt boşluq bar.
- Yapı: işaret noktasınıñ özünde `tablist` rolü olmağan `nav` (tablist içeride), yardımlar içün `aside`, h1→h2 sıralı serlevhalar, "Oyna" körünişinde de h1 (axe: 4 körünişniñ episinde 0 ihlâl); skriptniñ CSP hash'i yañıdan esaplandı.
