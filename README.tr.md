# Scopone fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.1.3 · **Son güncelleme:** 2026-11-22

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Scopa/Scopone ailesinin 40 kartlık İtalyan destesiyle bir atlası: yapay zekâya karşı oynanabilen 8 varyant, tek bir çevrimdışı HTML dosyasında.

**Canlı:** https://chiuta.github.io/Scopone-fara-frontiere/

![Ekran görüntüsü](screenshot.en.png)

**Not 2.0.1:** yalnızca belgelendirme (Durum ve Çevrimdışı bölümleri, CHANGELOG.md); uygulama kodu değişmedi. İnceleme, ipucu özelliğini önerdi (zaten mevcut: 💡 / H tuşu) ve bu uygulama için başka bir şey önermedi.

## Nedir

Bir atlas (15 sayfa: köken, kurallar, bölgesel farklar, yaklaşımlar, kaynaklar) ve yerel bir yapay zekâ rakibe (sezgisel / Monte-Carlo, LLM değil) karşı gerçek bir oyun. Takımlar (Denari, Coppe, Spade, Bastoni) bölgesel desteleri kopyalamadan kendi SVG çizimimizle çizilmiştir; desteyi bilmeyenler için Fransız takımlı ♦♥♠♣ bir mod da vardır.

## Özellikler (kodda ve testlerde doğrulanmıştır)

- Motor arayüzden ayrıdır (saf fonksiyonlar: durum → yasal hamleler → yeni durum), Node'da test edilmiştir.
- Yasal alışların kapsamlı üreteci (budamalı DFS), kaba kuvvetle 2^n sayımına karşı doğrulanmıştır.
- Alış seçimi: bir kart seçtikten sonra olası alışlar önceden listelenir ve masadaki kartlar vurgulanır; birden çok kombinasyon varsa siz seçersiniz; masadaki kartları işaretleyebilirsiniz de (doğrulama: seçim yasal bir alış olmalıdır).
- Tam klavye desteği: ← → kartlar, Enter/Boşluk seçer, ↑ ↓ veya 1–9 alışı seçer, Enter onaylar, Esc iptal eder.
- Sıranızda **İpucu (💡 / H tuşu)**: yapay zekânın basit sezgisinin seçeceği kartı ve alışı, yalnızca görebildiğiniz şeye (gizli kartlara değil) uygulanarak vurgular. Ayrı bir rastgele sayı üreteci kullanır, bu yüzden karıştırmayı veya yapay zekânın hamlelerini değiştirmez; istatistiklere girmez ve en iyi hamleyi garanti etmez. Metinler 8 dilin hepsinde mevcuttur.
- Puanlama: scope, kartlar, denari, settebello, primiera (7=21, 6=18, As=16, 5=15, 4=14, 3=13, 2=12, resimli kartlar=10; eksik bir takım hiçbir şey kazandırmaz), isteğe bağlı Re bello ve Napola/Napoleone; Cirulla: el/dağıtıcı bonusları, piccola, grande, cappotto.
- 8 dilde arayüz (RO/EN/FR/IT/ES/PT/DE/HU), otomatik algılamalı; atlastaki uzun metinler: RO + EN (FR/IT/ES/PT/DE/HU'da "metin İngilizce" notuyla İngilizce gösterilir). Anahtar eşliği bir betikle doğrulanır.
- `crypto.getRandomValues` ile (ret örneklemesi) veya yinelenebilir bir tohumla (mulberry32) karıştırma.
- Erişilebilirlik: aria-live, görünür odak, hedefler ≥44 px (altbilgideki, seriden kopyalanan sabit bağış hapı hariç), kontrast ≥4,5:1 (ölçülmüş), `prefers-reduced-motion`, 390 px'te yatay kaydırma yok, `<noscript>`.

## Varyantlar

| Ad | Oynanabilir mi? | ⚠ Yaklaşımlar |
|---|---|---|
| Scopa (2 oyuncu) | evet | — (Pagat'a sadık; "chiamarsi fuori" eksik) |
| Scopone 9 kart + masada 4 (4 oyuncu, çiftler halinde) | evet | ⚠ kaynaklar arasında yalnızca AD tartışmalıdır (aşağıya bakın); kurallar kaynaklardakilerdir |
| Scopone 10 kart, boş masa (4 oyuncu) — Pagat/Aranzulla'da "scientifico", Vikipedi'de "a 10 carte" | evet | ⚠ yalnızca AD tartışmalıdır; son karttaki scopa: seçenek (varsayılan olarak sayılmaz) |
| Scopa a 15 (Pagat'tan a ve b sürümleri; b = eşit kart, aynı değerde bir set veya 15 yapan bir set) | evet | 3. sürüm ve "asgari kart" yalnızca atlasta |
| Asso piglia tutto | evet | ⚠ masada birden çok as varsa, as sizin seçtiğiniz birini alır (Pagat bunu belirtmez) |
| Scopa d'assi (4 oyuncu, 10 kart) | evet | ⚠ kaynaklar ayrıntılarda farklılaşır |
| Cirulla | evet | ⚠ bonuslar otomatik ilan edilir; piccola/grande tek bir özete dayanır |
| Rubamazzo | evet | ⚠ değişken bölgesel kurallar, basit yapay zekâ |
| Scopa Bazzica, scalette/Napola, Sbarazzina/Piva, Scopa corsa, Chkobba, Hurrikan, Cicera/Cirullone | yalnızca atlas | — |

Adlar hakkında: "herkese 9 kart ve boş masa" imkânsızdır (4×9=36). İki oyun vardır: 9 kart + masada 4 ve boş masayla 10 kart. Pagat ve bir İtalyan kılavuzu (Aranzulla) 10 kartlı varyanta "Scopone scientifico" der; İtalyanca ve İngilizce Vikipedi 9+4 varyantına "scientifico", 10 kartlıya "Scopone a 10 carte" der. Bu nedenle uygulama bunları kart sayısına göre etiketler ve ⚠ ile işaretler. El başına puanlar sabit bir 11 toplamına ulaşmaz; "11" oyunun hedefidir (isteğe bağlı 21).

## Kullanım kılavuzu

1. "Atlas" sekmesinden bir varyantın sayfasını okuyun ve "▶ Oyna"ya basın ya da "Oyna"ya gidin.
2. Varyantı, yapay zekâ düzeyini, hedefi, kural seçeneklerini seçin; boş "Seed" = rastgele karıştırma. "▶ Maçı başlat".
3. Sıranızda elinizden bir kart seçin; olası alışlar aşağıda görünür ve masada vurgulanır. Birini seçin (tıklama, ↑↓ veya rakam) ve "Onayla" / Enter'a basın. Alış yoksa kart masaya konur. Mümkün olduğunda alış zorunludur.
4. Elin sonunda puan tablosu görünür; "Sonraki el" veya "Yeni maç".
5. İsteğe bağlı: "Yapay zekâ ellerini göster" (yalnızca öğrenme için) ve "Oynanan kartları göster" (bellek yardımı).

## Yapay zekâ (dürüst bir tanım)

Bir LLM değildir. "Heuristic": hamle başına değer + görülmemiş kartlardan scopa riski tahmini. "Monte-Carlo": belirlileştirme (görülmemiş kartların olası dağılımları) + sezgisel bir politikayla simülasyonlar. Yapay zekâ yalnızca bir gözlem alır (masa, kendi eli, bırakılanlar, diğerlerinin kart sayısı): test, gizli kartlar permüte edildiğinde gözlemlerin ve kararların özdeş olduğunu doğrular. Ölçülmüştür (bağımsız denetim, belirlenimci bir iş bütçesiyle 40 örnek, dönüşümlü koltuklarla maçlar, MC'ye karşı heuristic): Scopa 136/200 (%68 ±6,5), Scopone 9+4 103/160 (%64 ±7,4), Scopone 10 kart 90/160 (%56 ±7,7 — üstünlük istatistiksel olarak kanıtlanmamıştır), Cirulla 100/150 (%67 ±7,5), Scopa d'assi 128/200 (%64 ±6,7), Scopa a 15 132/200 (%66 ±6,6), Asso piglia tutto 130/200 (%65 ±6,6; son üçü biraz daha büyük bir bütçeyle); heuristic, Scopa'da rastgele bir rakibi 185/200 yener. Turnuva düzeyinde bir oyuncu değildir. (Not: hamle başına 10 örnekle MC, Scopone'da kaybetti — %38 ve %31; bu yüzden artık 40'a kadar, bir iş bütçesiyle sınırlı: Chromium'da hamlelerin ~%99'u ~115 ms altında, nadiren ~200 ms'lik bir tepe.)

## Testler (paketin dışında)

53 motor testi (7 varyantın her birinde her adımda doğrulanan hamlelerle 500 yapay zekâya karşı yapay zekâ maçı, 40 kart değişmezi, bağımsız bir uygulamayla karşılaştırılan puanlar, üreteç ile kaba kuvvet sayımının 60.000 karşılaştırması), 17 Playwright arayüz testi (her varyant için arayüzden tam bir maç, CSP, ağ, mobil, klavye, kontrast, engellenmiş localStorage) ve i18n eşliği.

## Gizlilik ve ağ

Ağ, hesap veya telemetri yok; katı CSP (`default-src 'none'`, betiklere yalnızca SHA-256 özetiyle izin verilir, `connect-src` yok). `localStorage` (try/catch içinde) yalnızca dil, deste, son varyant ve yerel istatistikler için. Altbilgideki Buy Me a Coffee bağlantıları yalnızca tıklamayla açılır (`rel=noopener`).

## Sınırlar ve uyarılar

- Kurallar Pagat.com'dan, İtalyanca Vikipedi'den ve İtalyanca kılavuzlardan okunmuştur; İtalyan Scopone Federasyonu'nun yönetmeliklerine başvurulamamıştır.
- Kaynakların ayrıldığı yerlerde (Scopone/scientifico adları — Pagat, Aranzulla, Sisal, Vikipedi IT/EN'de doğrulanmıştır; hedef 11 ve 21; son karttaki scopa) sayfa neyin uygulandığını söyler; seçenekler sunulur.
- Cirulla ve Rubamazzo ⚠ yaklaşımlarına sahiptir; yapay zekâ turnuva düzeyinde değildir.
- Kartlar özgün çizimlerdir, bölgesel desteklerin yeniden üretimleri değildir.

## Kaynaklar

pagat.com/fishing/scopa.html · scopone.html · cirulla.html · it.wikipedia.org (Scopone scientifico, Rubamazzetto) · en.wikipedia.org (Scopone) · aranzulla.it (Scopone scientifico) · sisal.it (Scopone) · qualcherisposta.it (Rubamazzo).

## Yerel kullanım

`index.html` dosyasını indirin ve bir tarayıcıda açın; internet olmadan çalışır.

## Durum

Kararlı, sürüm 2.0.1 (2026-10-27). 8 varyant yerel yapay zekâya (heuristic / Monte-Carlo) karşı oynanabilir; ipucu (💡 / H), strateji koçu, yerel istatistikler ve iki kişilik bir ağ oyunu vardır. Kart oyunları arasında birleşik bir yerel çok oyunculu mod planlanmıştır, uygulanmamıştır. Değişiklikler: `CHANGELOG.md`.

## Çevrimdışı

Tek bir dosya, `index.html`: CDN yok, harici yazı tipi veya betik yok, izleme yok, hesap yok. Katı bir CSP (`default-src 'none'`) ağ bağlantılarını engeller; bir service worker uygulamayı çevrimdışı başlatma için önbelleğe alır. İsteğe bağlı iki kişilik oyun oyuncuları doğrudan bağlar (WebRTC, elle sinyalleşme).

## Lisans

MIT — LICENSE dosyasına bakın

## Yazar

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## İngilizce özet

40 kartlık İtalyan destesiyle Scopa/Scopone ailesinin tek dosyalı çevrimdışı atlası (özgün SVG takımlar, Fransız takım modu): yerel bir yapay zekâya karşı oynanabilen 8 varyant (Scopa, Scopone 9+4 ⚠ad, Scopone 10 kart ⚠ad — kaynaklar hangisinin "scientifico" olduğunda ayrışır, Scopa a 15, Asso piglia tutto ⚠, Scopa d'assi ⚠, Cirulla ⚠, Rubamazzo ⚠), 7'si yalnızca atlasta. 8 dilde arayüz, uzun metinler RO+EN. Kaba kuvvetle doğrulanmış kapsamlı yasal alış üreteci; varyant başına ihlalsiz 500 yapay zekâya karşı yapay zekâ maçı. Ağ yok, telemetri yok. MIT lisansı.

## Yeni özellikler (v1.1.0)

- **İki kişilik ağ oyunu** ("İki kişilik oyna, ağ üzerinden" düğmesi): iki insan arasında bir Scopone maçı; ev sahibi 0 numaralı, konuk 1 numaralı koltuğu alır. Dağıtım ikisi için de aynıdır (ortak tohum), rakibin eli gizli kalır, sıra dışı hamleler reddedilir, yapay zekâ ipucu kapatılır. Bağlantı iki tarayıcı arasında doğrudan kurulur (WebRTC), bizim bir sunucumuz olmadan: seçtiğiniz herhangi bir kanaldan, metin veya QR kodu olarak iki metin (offer/answer) değiş tokuş edersiniz. Varsayılan olarak hiçbir STUN sunucusuyla iletişim kurulmaz; bağlantı penceresinde bir STUN elle girilebilir, yalnızca isterseniz (bu ağa tek olası çıkıştır ve yalnızca sizin tercihinizle gerçekleşir). Bağlantı kesilirse uygulama bunu gösterir ve oyunu hamle günlüğünden sürdürebilir.
- **Sayfaların sesli okunması** (atlasta "Sayfayı dinle" düğmesi): başlık, köken ve kurallar, tarayıcının konuşma sentezi (FFF.tts) aracılığıyla, "Hakkında" bölümünde bir ses seçiciyle; ses yoksa hata değil, bir ileti görünür. Uzun metinler İngilizce olduğundan İngilizce bir sesle okunur (uygulamada belirtilmiştir).
- **Ortak kit** (core, label, bundle, p2p, qr, tts): sürüm etiketi, yerel istatistiklerle .fff.json yedeği.
- Yeni metinler 8 dilin hepsindedir (ro, en, fr, it, es, pt, hu, de); fr/it/es/pt/hu/de çevirileri otomatiktir ve ana dili konuşanlarca doğrulanmamıştır.
- Testler: `tests/fff-r8.test.mjs` (Playwright, ağ engelli, gerçek iletişim kutusuyla bağlanan iki bağlam, 1280 ve 360 px'te axe 0 ihlal).

## Geçmiş / Değişiklik günlüğü

### 1.2.5 — 2026-10-23

- Yerel depolama anahtarları artık `scopone.` önekini kullanır (başlangıçta, herhangi bir okumadan önce `FFF.store.migrate`): mevcut veriler otomatik olarak korunur ve eski `.fff.json` yedekleri yine içe aktarılabilir.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu; dokunma hedefleri ve metin boyutu düzeltildi.

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, clickjacking koruması

### 14 Ekim 2026 (v1.1.0)
- Yeni: iki kişilik ağ oyunu (WebRTC, sunucusuz), sayfaların sesli okunması, ortak kit (etiket, .fff.json yedeği), yeni özellikler için 8 dil, testler.

### 12 Ekim 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir

### 11 Ekim 2026
- "Oyna"da varyant seçicinin altındaki satır, diğer dillerde oyuncu sayısını Rumence gösteriyordu ("2 (3 or 4 in pairs: atlas only)") ve çift "⚠ ⚠" vardı; artık 7 dilin hepsine çevrilmiştir ve yaklaşımlar için tek bir ⚠ görünür.
- Bağış hapı ("Support:", ARIA etiketleri, başlıklar) artık arayüz dilini izler (7 dil), Rumence kalmaz.
- Oyuncunun hamlesi için **İpucu** düğmesi (💡, H tuşu), oynanabilir tüm varyantlarda (Rubamazzo dahil) ve 7 dilde.
- Atlastaki etiketler ("Tümü" filtresi, oyuncu sayısı, sayfa etiketleri, ARIA etiketleri) artık 7 dilin hepsine çevrilmiştir, RO/EN karışımı yoktur.
- ≤560 px ekranlarda bağış hapı varsayılan olarak küçük bir ♥ düğmesidir (dokunma/Boşluk ile genişler) ve sayfanın alt boşluğu vardır.
- Yapı: işaret noktasının kendisinde `tablist` rolü olmayan `nav` (tablist içeridedir), bağışlar için `aside`, h1→h2 sırasıyla başlıklar, "Oyna" görünümünde de h1 (axe: 4 görünümün hepsinde 0 ihlal); betiğin CSP özeti yeniden hesaplandı.
