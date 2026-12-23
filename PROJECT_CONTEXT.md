# Kelven Kimya — Proje Bağlamı

İnceleme: 8 Ekim 2026, Europe/Istanbul.

## Kapsam ve sınırlar

Bu kayıt kaynak dosyaları, README, yerel Git geçmişi, veri/rota envanteri ve proje içindeki teknik notlara dayanır. Eski sohbetin tamamına erişilmedi; dosyalardan doğrulanamayan kararlar varsayılmadı. Şirket beyanları bağımsız doğrulama sayılmaz.

Bu tur yalnızca PROJECT_CONTEXT.md oluşturuldu. Mevcut tasarım, içerik ve dosyalar korunmuştur. Commit, push veya yayın yapılmadı. Aşağıdaki “mevcut” ifadesi kodda uygulanmış anlamındadır; nihai kabul veya canlı yayın anlamına gelmez.

Kaynak envanteri ve ana sayfa/veri/bileşen akışları incelendi. Tüm görsellerin tek tek görsel QA'sı, tüm PDF sayfalarının yeniden okunması, tüm videoların izlenmesi ve tarayıcıda masaüstü/mobil test yapılmadı. node_modules, .next ve tmp içindeki yardımcı paketler ürün kaynak kodu olarak değerlendirilmedi.

## Güncel teknoloji

- package.json: Next.js 15, React 19, TypeScript, Tailwind CSS 4, next-intl 4, Framer Motion, Lucide React. Bunlar sürüm aralıklarıdır.
- app/: App Router sayfaları, locale layout, globals.css, sitemap/robots.
- src/views/, src/components/, src/data/, src/hooks/, src/lib/, src/i18n/, src/types/: aktif uygulama katmanları.
- messages/tr.json ve messages/en.json gerçek çeviri/katalog dosyaları. Yeni sayfalarda TSX/veri dosyalarında doğrudan TR/EN metinler de bulunuyor.
- npm run dev = next dev; build = next build; start = next start. preview scripti yok.
- TR varsayılan, EN ikinci dil. localePrefix: as-needed; TR URL'ler / ve /urunlerimiz vb.; EN /en/... . İngilizcede de Türkçe slug'lar kullanılıyor.
- NEXT_PUBLIC_SITE_URL yoksa https://kelvenkimya.com kullanılıyor; bu, canlı yayının kanıtı değildir.

README güncel değil: Vite, React Router, i18next, localhost:5173, src/locales, src/pages ve npm run preview bilgileri mevcut kodla uyuşmuyor. /references anlatımı da güncel /projelerimiz ile uyuşmuyor. README değiştirilmedi.

## Git ve korunacak çalışma ağacı

Başlangıç dalı main; HEAD 1b887ce, yerel origin/main aynı committe. Fetch yapılmadı; gerçek uzak sunucu durumu doğrulanmadı. Son commit: Add ISO certificate section to about page, 8 Ekim 2026.

Yerel tüm commit listesi incelendi. Başlıca aşamalar: ilk Next.js sürümü; Türkçe rotalar/yönlendirmeler; ana sayfa hizmet/ürün/saha bölümleri; kimyasal temizlik detayları; flushing/HRSG/tank fotoğrafları ve mobilizasyon; kazan/soğutma şartlandırma sayfaları; ürün detayları/ambalajlar/menüler; hakkımızda saha görselleri ve ISO belgeleri.

Önceden mevcut modified dosyalar:

- package-lock.json
- src/components/projects/ProjectCard.tsx
- src/views/ProjectsPageClient.tsx
- tsconfig.tsbuildinfo

Önceden mevcut untracked çalışmalar:

- app/[locale]/tasarim/, src/data/projectGroups.ts, src/components/home/SectorsSection.tsx
- docs/alkalen-teknik-referans.md, ferlin-teknik-referans.md, kelven-kimya-hizmet-bilgisi.md, product-bulletins/, sector-image-sources.md, sektor-karsilastirmasi.md, steam-boiler-image-source.md, urun-teknik-bulten-incelemesi.md
- public/images/about/field-pipe.jpg, field-team.jpeg, pipe-surface.jpg; public/images/redesign/, sectors/; public/images/services/flushing-pipe-exterior.jpeg
- tmp/: dönüşüm betikleri, PDF sayfa görüntüleri, görsel/video inceleme çıktıları, SEO HTML/XML kayıtları ve yardımcı paketler.

Bu çalışmalar silinmemeli veya üzerine yazılmamalı. tmp betikleri çalıştırılmadı; eski çıktılar güncel test sonucu sayılmadı. package-lock status modified olsa da diff istatistiğinde içerik değişikliği görünmedi.

## Sayfalar ve mevcut işlevler

| Bölüm | Kodda mevcut | Eksik veya inceleme bekleyen |
| --- | --- | --- |
| Ana sayfa | Hero, istatistikler, hizmetler, temizlik ürünleri, saha deneyimi, hakkımızda önizlemesi, müşteri referansları, iletişim CTA | SectorsSection dosyası var fakat HomePage'e bağlanmamış |
| Hizmetler | Kimyasal temizlik uygulamaları ve tamamlayıcı hizmetler; ürün ve hizmet bağlantıları | Su hazırlama/laboratuvar gibi alanlar genel sayfada bölümler; her biri için ayrı detay rotası yok |
| Kimyasal temizlik | Ana sayfa ve 6 detay; kapsam, teknik hazırlık, süreç, referanslar, HRSG/flushing özel bölümleri, tank galerisi | Mobilizasyon ayrı sayfa değil, #mobilizasyon bölümü; nihai şirket metin onayı bilinmiyor |
| Su şartlandırma | Kazan suyu ve soğutma kulesi suyu için 2 detay sayfası; ilgili ürün bağlantıları | Her katalog ürünü için ayrı detay sayfası yok |
| Temizlik ürünleri hizmet sayfası | Ferlin/Alkalen sunumu ve bağlantıları | Bülten/SDS indirme akışı tamamlanmış değil |
| Ürün kataloğu | TR/EN: 12 kategori, 59 katalog kaydı; arama, kategori ve hash filtresi, modal/görsel bileşenleri | 59 kayıt benzersiz ürün sayısı değildir; sadece 16 özel detay rotası var |
| Ürün detayları | Amaç, uygulamalar, teknik bilgiler/ambalaj, ilgili ürün/hizmetler, teklif CTA, breadcrumb JSON-LD | Polyquest K Serisi ve reçinede fotoğraf yerine ikon; catalogNames boş. ProductPageView PDF/SDS indirme bağlantısı sunmuyor |
| Projeler | TR/EN: 22 kayıt, ülke filtresi, istatistik, kart ve bazı videolar; mevcut çalışma ağacında 6 uygulama grubu | Gruplandırma commit edilmemiş; /projelerimiz/[slug] yok; Ahal/Mary/Aksa ayrı vaka sayfaları yok |
| Hakkımızda | Saha ekibi kapak, 5 hizmet, teknik süreç, saha fotoğrafları, ekipman bağlantısı, 3 ISO PDF/önizlemesi | Deneyim tarihi ve belge kapsamlarının son teyidi gerekli |
| İletişim | Telefonlar, e-posta, adres, Google Maps bölümü; ortak WhatsApp düğmesi | Form/backend/CRM talep kaydı yok; ürün adı genel iletişim bağlantısına otomatik taşınmıyor |
| Tasarım önizlemesi | /tasarim, ayrı preview.css, saha görselleri, hizmet/proje/süreç/tedarik bölümleri, noindex/nofollow | Ana sayfanın yerini almıyor; Türkçe sabit metinli, İngilizce uyarlaması yok. Kullanıcı kabulü bilinmiyor |

Kimyasal temizlik slug'ları: on-temizlik-flushing, hrsg-kimyasal-temizligi, buhar-kazani-kimyasal-temizligi, sogutma-kulesi-kimyasal-temizligi, esanjor-kondenser-kimyasal-temizligi, tank-boru-hatti-kimyasal-temizligi.

Ürün detay slug'ları: kelvenoks-ferlin-123, kelvenoks-ferlin-124, kelvenoks-ferlin-128, kelvenoks-ferlin-130, alkalen-np-100, kelvenoks-ferlin-101, kelvenoks-ferlin-150, polyquestamin, polyox-432, polyquest-k-serisi, org-311, abacid-microbiosid, monoetilen-glikol, katyonik-iyon-degisim-recinesi, alkelen-np150, carbohydrazide.

Proje grupları: HRSG/atık ısı kazanları, buhar kazanları, soğutma kuleleri/devreleri, kondenser/eşanjörler, tank/boru/proses, su hazırlama. getProjectGroup bilinmeyen ID için process grubuna düşüyor; gelecekteki projelerde sınıflandırma kontrol edilmeli.

## Varlıklar ve kaynaklar

src/app/messages envanteri 134 dosya; TS/TSX/CSS/JSON toplam yaklaşık 11.133 satır. public envanteri 124 dosya: marka/favicon/OG, ürün/referans/hizmet/saha/sektör görselleri, 5 MP4, 3 ISO PDF.

Kaynak/JSON içindeki düz yazılmış /images/, /videos/, /documents/ dosya yollarında eksik dosya bulunmadı. Dinamik şablon yolları ve uzak kaynaklar bu kontrolün dışındadır. site-team-cover.webp görsel olarak açıldı: tesiste insanları gösteren saha fotoğrafı. Hukuki sahiplik veya kişilerin şirket rolü görselden varsayılmadı.

- docs/sector-image-sources.md: Pexels stok fotoğrafları; Kelven saha fotoğrafları değildir.
- docs/steam-boiler-image-source.md: kazan görselinin dış kaynak kaydı.
- docs/product-bulletins/manifest.json: 16 PDF kaydı; 14 ürün bülteni ve aynı hash ile mükerrer işaretlenmiş 2 hizmet sunumu. Hash'ler bu tur yeniden hesaplanmadı.
- Teknik notlar: ferlin-teknik-referans.md, alkalen-teknik-referans.md, urun-teknik-bulten-incelemesi.md.
- Hizmet kaynakları: kelven-kimya-hizmet-bilgisi.md, chemical-cleaning-pages.md.
- Yön önerileri: sektor-karsilastirmasi.md. Bu belge öneriler içerir; her önerinin kullanıcı tarafından kabul edildiği varsayılmamalı.

Eski notlardaki “site henüz değiştirilmedi” veya “ürün sayfaları hazırlanacak” gibi durum cümleleri güncel kodla örtüşmüyor. Güncel uygulama için kod ve bu kayıt esas alınmalı; teknik teyit notları korunmalı. Önceki about/services/home bileşenleri, src/assets/vite.svg ve özgün JPEG/WebP varyantları mevcut; dosyanın bulunması aktif sayfada kullanıldığı anlamına gelmez.

## Açık içerik teyitleri

1. Kaynak notlarda 1968, sitede 1985/40+ yıl: şirket kuruluşu, ekip deneyimi ve önceki şirket referanslarının ayrımı açık değil.
2. Ferlin 135 bülteni kodda Ferlin 101 ile eşleştirilmiş; 135 URL'si 101'e yönlendiriliyor. Git'te eşleştirme commit'i var; teknik eşdeğerliğin bağımsız doğrulaması değil.
3. ABACID/ABACIDE, Kelvenoks150/Ferlin150, Alkalen/Alkelen adları ve katalog/bülten eşleşmeleri teyit edilmeli.
4. Bültenler farklı ambalajlar içeriyor; Git'te standart ambalaj düzenlemeleri var. Güncel tedarik seçenekleri ile kaynak ambalaj farkları teyit edilmeli.
5. Alkalen NP-100 alkali tanımı/asidik pH tablosu, Ferlin128 Cu satırları, Ferlin130 sürekli şartlandırma iddiaları açık teknik konular.
6. Polyquestamin doz birimi/oksijen tutucu iddiası, glikol donma tablosu ve reçine yoğunluk birimi; güncel SDS, bülten sürümü ve dayanak test raporları teyit bekliyor.
7. MW değerleri tesis kapasitesidir; temizlenen ekipman kapsamı veya sonuç garantisi değildir. Proje kaydı güncel ortaklık anlamına gelmez.
8. ISO bileşeni IQR, belge numaraları, ilk belgelendirme 11.05.2026 ve geçerlilik 10.05.2027 tarihlerini gösteriyor. PDF'ler mevcut; kuruluş üzerinden güncel geçerlilik doğrulaması yapılmadı.

Mevcut metinler silinmedi; açık konular doğrulanmadan yeni iddia eklenmemeli.

## Doğrulama sonuçları

- npx tsc --noEmit --incremental false: başarılı, çıkış kodu 0. tsbuildinfo yazılmadı.
- npm run lint: başarısız; ESLint 9.39.4 yeni eslint.config.js/mjs/cjs arıyor, projede eski .eslintrc.json var. Kurulum hatası nedeniyle kaynak kuralları denetlenemedi. Yapılandırma değiştirilmedi.
- Production build, Lighthouse ve tarayıcı QA bu tur yapılmadı. .next ve tmp SEO kayıtları güncel başarı kanıtı değildir.
- Lighthouse prod scripti POSIX env ataması kullanıyor; Windows uyarlaması gerekebilir.
- Canonical/hreflang, sitemap, robots, organizasyon ve ürün breadcrumb JSON-LD mevcut. Genel lastModified 2025-06-01; ürün detayları 2026-10-08. Genel tarih 2026 değişikliklerini yansıtmıyor.
- VideoModal Escape/kapatma/scroll kilidi içeriyor; odak tuzağı, odak geri yükleme ve gerçek altyazı kaynağı görünmüyor; klavye/erişilebilirlik testi gerekli.
- Hosting/canlı sürüm, analitik/dönüşüm ölçümü ve eski sohbetin nihai tasarım onayı doğrulanmadı.

## Önerilen devam sırası — uygulanmadı

1. Analiz üzerinden kaydedilmemiş proje gruplandırması ve /tasarim önizlemesinin yönünü belirlemek.
2. README/lint güncellemesi; production build, TR/EN rotalar, menüler, filtreler, modallar ve mobil görünüm kontrolü.
3. Teknik ad/ambalaj/uygulama teyitleri; yayımlanabilir bülten/SDS bağlantıları.
4. Belgelendirilmiş kapsamla Ahal/Mary/Aksa vaka sayfaları; istenirse sektör bölümünün bağlanması.
5. Ürün/hizmet bağlamının talep akışına taşınması; form/CRM gereksinimi kullanıcı tercihiyle belirlenmeli.

Kullanıcının bu tur talebi analiz ve bağlam kaydıdır. Uygulama, silme, yeniden tasarım veya yayına geçilmemelidir.
## 9 Ekim 2026 — Projeler sayfası düzenlemesi

Kullanıcı profesyonel/SEO uyumlu proje düzenlemesi ve birlikte değerlendirmek için önizleme istedi. Yerel uygulama yapıldı; commit/push/yayın yapılmadı.

- Yeni sunucuda oluşturulan giriş: Ahal saha görseli, açıklayıcı H1, proje sayıları, arşiv ve iletişim bağlantıları.
- Ahal, Mary ve Aksa için seçilmiş proje kartları; mevcut proje açıklamaları korundu.
- Arşiv: uygulama alanı navigasyonu, ülke filtresi, proje/konum/metin araması, sıfırlama ve ilgili hizmet bağlantıları.
- Komando Tugay kaydı için Isıtma ve Su Tesisatı Devreleri grubu eklendi; artık tank/proses varsayılan grubuna düşmüyor. Mevcut 6 grup korunuyor, toplam 7 grup var.
- Kartlar tam açıklama ve tüm kapsam öğelerini gösteriyor; videolar korunuyor. İçeriği başlangıçta görünmez yapan animasyon kaldırıldı. Ülke düğmeleri aria-pressed kullanıyor; sonuç sayısı canlı durum alanı.
- Proje hash bağlantıları arşiv filtrelerini sıfırlayıp hedef kaydı gösteriyor.
- TR/EN SEO başlıkları ve açıklamaları; CollectionPage, ItemList ve BreadcrumbList JSON-LD; proje sitemap tarihi 2026-10-09. Canonical/hreflang yapısı korundu.
- Önceki dosyaların kopyaları tmp/projects-redesign-20261009/ altında; TS/TSX yedekleri .bak uzantısıyla derleme kapsamı dışında.

Kontrol: TypeScript başarılı; TR/EN HTTP 200; tek H1; tüm 22 kayıt ilk HTML'de; 22 ItemList öğesi; CollectionPage/breadcrumb/canonical doğrulandı. Her iki dilde projects.items dizileri eski kopyayla birebir aynı. Dört kullanılan proje görseli HTTP 200. Production build ve tarayıcıda mobil/etkileşim QA yapılmadı; bağlı tarayıcı bulunamadı. Arama/filtre davranışı kaynak üzerinden incelendi, tarayıcıda tıklanarak test edilmedi.

Önizleme: http://localhost:3000/projelerimiz ve http://localhost:3000/en/projelerimiz. Sonraki adım kullanıcıyla görsel düzeni değerlendirmek ve istenen revizyonları yapmak.
## 9 Ekim 2026 — Ahal GTG önceliği ve kullanıcı fotoğrafları

Kullanıcı Ahal'ın en üstte öne çıkarılmasını ve dört Rönesans klasörü fotoğrafının Ahal saha arşivi olarak kullanılmasını istedi; pompaların kendilerine ait olduğunu belirtti.

- Projeler girişinde Ahal GTG ana odak; DSC_0012.jpg pompa fotoğrafı kapakta. GTG-INT kartı da aynı fotoğrafı kullanıyor. Önceki görseller silinmedi.
- Dört özgün JPEG public/images/projects/ahal/ altında circulation-pumps.jpg, field-team-pipe.jpg, pipe-circulation.jpg, field-application.jpg adlarıyla kopyalandı; kullanıcının orijinalleri değişmedi.
- AhalProjectGallery: tüm fotoğraflar, açıklayıcı TR/EN alt metinler, doğal yönlerini koruyan sunum, native dialog ile büyütme/Escape ve kapatma.
- Reklam metni: 2019 açılışında Kawasaki'nin dünyanın en büyük GTG tesisi tanımı; 600.000 ton/yıl benzin ve 1,785 milyar m³/yıl doğalgaz tasarım kapasitesi. Tüm sanayi tesisleri arasında en büyük fiziksel hacim iddiası kullanılmadı. Rönesans–Kawasaki konsorsiyumu ile Kelven'in kimyasal temizlik iş kapsamı ayrı anlatıldı.
- Kaynaklar: https://global.kawasaki.com/en/corp/newsroom/news/detail/?f=20190628_1858 ; https://ronesans.com/projeler/altyapi-grubu/dogalgazdan-benzin-uretim-tesisi-gtg-projesi ; https://www.guinnessworldrecords.com/world-records/577863-first-gas-to-gasoline-gtg-plant . Guinness kaydı ilk GTG tesisidir, en büyük kaydı olarak sunulmamalı.
- TypeScript başarılı. TR/EN HTTP 200, tek H1, dört galeri fotoğrafı, 22 kayıt ve Rönesans videosu HTML'de doğrulandı. İki portre fotoğrafının Next Image çıktısı dikey olarak doğrulandı. Tarayıcıda görsel/modal etkileşim testi yapılmadı; bu oturumda bağlı tarayıcı yok.
- Önceki ProjectsPage ve projectGroups sürümleri tmp/projects-redesign-20261009/ altında .bak kopyalarında korundu. Commit/push/yayın yapılmadı.
## 9 Ekim 2026 — PDF incelemesi ve Aksa saha galerisi

- Kelven_Kimya_Chemical_Cleaning_Services_EN (1).pdf belgesinin 28 sayfası metin ve görseller üzerinden incelendi. Kaynak: C:/Users/Administrator/Downloads/Kelven_Kimya_Chemical_Cleaning_Services_EN (1).pdf.
- Ahal bölümüne paslanmaz spool, depolama/oksijen/azot tankları ve yüzey kontrolü/yeniden kirlenmeden korunma kapsam kartları TR/EN eklendi. PDF'deki 2016 teklif miktarları tamamlanmış iş veya güncel ekipman envanteri olarak yayımlanmadı.
- PDF sayfa 22–23 içindeki dört özgün Aksa fotoğrafı public/images/projects/aksa/ klasörüne çıkarıldı: hrsg-internal-surface.jpeg, hrsg-drum-internals.jpeg, hrsg-drum-piping.jpeg, hrsg-treatment-stage.jpeg. Kaynak PDF değiştirilmedi.
- Aksa Antalya için 2011 saha arşivi, HRSG ünite 5 ve 6 kapsamı ve büyütülebilen dört fotoğraflı AksaProjectGallery eklendi. 820 MW tesis kapasitesi olarak açıklandı; Kelven iş kapsamı tüm tesise genişletilmedi. Görseller öncesi/sonrası veya kabul sonucu olarak etiketlenmedi.
- Aksa proje kartı PDF fotoğrafını kullanıyor; öne çıkan kart yeni galeriye bağlanıyor. Mevcut 22 proje kaydı, videolar ve eski görseller korundu.
- Kontrol: npx tsc --noEmit --incremental false başarılı; TR/EN sayfaları HTTP 200, tek H1, 22 kayıt, iki galeri ve yapılandırılmış veri doğrulandı. Dört yeni görsel HTTP 200; TR/EN projects.items eski kopyalarla birebir aynı.
- Tarayıcıda görsel/etkileşim kontrolü ve production build yapılmadı. Commit, push ve yayın yapılmadı.
- Önizleme: http://localhost:3000/projelerimiz#aksa-saha-galerisi.
## 9 Ekim 2026 — Mersin Soda kullanıcı fotoğrafı

- Kullanıcı IMG_2776.JPG fotoğrafının Mersin Soda olduğunu doğruladı; kaynak klasör adı Aksa olmasına rağmen Aksa ile eşleştirilmedi.
- Özgün dosya değiştirilmeden public/images/projects/mersin-soda/facility-overview-2009.jpg konumuna kopyalandı ve mersin-soda-sanayi-a-s-4 kartında tesis arşiv görseli olarak kullanıldı.
- Fotoğraftaki 15/10/2009 tarihi proje tamamlanma tarihi olarak yorumlanmadı. Ünite eşleştirmesi doğrulanmış değildir; görsel genel tesis saha fotoğrafıdır. 2019 yılı bulunan diğer Mersin kaydı ve mevcut video korunmuştur. Proje açıklamaları ve kapasite bilgileri değişmedi.
## 9 Ekim 2026 — Ahal oksijen devreleri teknik notu

- Kullanıcının sağladığı İngilizce temizlik/yüzey inceleme notu Ahal GTG galerisinin önüne TR/EN olarak eklendi.
- Not, oksijenle temas eden boru ve tank yüzeylerindeki yağ/gres kalıntılarına karşı sıfır tolerans kriterini ve temizlik sonrası karanlıkta özel kontrol lambasıyla incelemeyi anlatır. Genel hizmet garantisi veya sertifika iddiası eklenmedi.
## 9 Ekim 2026 — Kullanıcının istediği sıralama

- Öne çıkan üç proje ve HRSG arşivinin başlangıcı Mary → Aksa Enerji → fotoğraflı Mersin Soda olarak sıralandı. Diğer kayıtların kendi aralarındaki sırası korundu. Ahal üst tanıtımı korundu.
- Tank, Boru Hatları ve Proses Sistemleri grubu HRSG'den sonra ikinci sıraya taşındı; menü ve yapılandırılmış veri aynı sırayı kullanıyor.
- Mersin Soda video bağlantısı TR/EN kayıtlarından kaldırıldı. Özgün /videos/mersin.mp4 dosyası silinmedi.

## 9 Ekim 2026 — GTG kartının yanında video

- Kullanıcının ekran görüntüsündeki proses grubu boş alanına GTG videosu eklendi. Masaüstünde proje kartı ve yerleşik kontrollü video yan yana, mobilde alt alta. Otomatik oynatma yok; preload none ve mevcut pompa fotoğrafı poster olarak kullanılıyor. Mevcut büyütülmüş video düğmesi korundu.

## 9 Ekim 2026 — SEO denetimi ve yerel düzeltmeler

- Canlı 36 TR sayfa ve yerel 72 TR/EN sayfa denetlendi; rapor docs/seo-audit-2026-10-09.md. Manuel teknik SEO puanı canlı 72/100, yerel 88/100; Google/Lighthouse veya sıralama puanı değil. Search Console, backlink ve Core Web Vitals ölçülmedi.
- www canonical/sitemap/robots/schema adresi, URL tabanlı sabit dil davranışı, iki dilli sitemap, doğrulanamayan genel lastmod tarihinin kaldırılması, ana/hizmet SEO başlıkları, ilk HTML sayaç değerleri ve 18 hizmet sayfasında Service/BreadcrumbList JSON-LD tamamlandı.
- 72 yerel sayfa HTTP 200/tek H1; 79 iç bağlantıda kırık yok. TypeScript ve npm run build başarılı. İlk development taramasında geçici üç 500 yanıt seri tekrarda 200 döndü; üretim derlemesi başarılı.
- Mevcut tasarım ve içerikler korundu. Bu SEO turunda commit/push veya yayın yapılmadı. Sonraki işler: canlı yayın doğrulaması, Search Console, mobil hız ölçümü, doğrulanmış bilgilerle ayrı proje sayfaları ve teknik içerik geliştirme.
## 9 Ekim 2026 — İkinci SEO denetimi

- 21734ef canlıda doğrulandı: 72 URL HTTP 200/tek H1/www canonical; 18 Service sayfası, sabit TR URL. Güncel canlı manuel puan 88/100.
- 20 ürünün kısa iki dilli SEO başlıkları, ortak İngilizce ürün isimleri, kısa hakkımızda başlıkları, WebSite ve ürün kataloğu CollectionPage/ItemList/BreadcrumbList tamamlandı. Yerel manuel puan 90/100; Google/Lighthouse puanı değildir.
- TypeScript ve production build başarılı. Üretim 72 sayfada JSON-LD parse edildi; iki katalogda 20'şer ürün bağlantısı var. Kanıt tmp/seo-audit-20261009/build-followup.json.
- İkinci turda commit/push yapılmadı. Hesap erişimi gereken Search Console/Business Profile ve mobil saha hız ölçümü halen doğrulanmamıştır. Detaylar SEO raporunun ikinci denetim bölümünde.

## 9 Ekim 2026 — Yönlendirme ve tarama denetimi
- Canlı /en/projects 308 ile /en/projelerimiz adresine yönleniyor; ayrı ikinci sayfa değil. 22 hizmet URL'sinde TR/EN/canonical/hreflang doğru. Robots ve 72 URL sitemap HTTP 200.
- Kullanıcının istediği eski sayfa 301 yönlendirmeleri next.config.ts içinde hazır; TR eski yollar doğrudan öneksiz hedefe gider. Production build ve geçici sunucuda HTTP 301 kontrolleri başarılı. Push yapılmadı.
- Search Console erişimi yok; gerçek taranma/indekslenme doğrulanamadı. PageSpeed mobil API HTTP 429 kota hatası; hız puanı üretilemedi. Ayrıntılar SEO raporuna kaydedildi.

## İngilizce ana URL geçişi — 9 Ekim 2026

- Kullanıcı onayıyla İngilizce ana yollar /en/products, /en/services, /en/projects, /en/about ve /en/contact olarak yerelleştirildi. Türkçe yollar değişmedi; ürün ve hizmet detay URL'leri mevcut biçimde korundu.
- next-intl pathnames eşleştirmesi menü ve dil seçicide kullanılır. getLocalePath aynı kaynaktan canonical/hreflang/sitemap/schema URL'lerini üretir. Link sarmalayıcısı query ve fragment'i pathname'den ayırarak kategori/proje hash bağlantılarını korur.
- Önceki İngilizce → Türkçe slug yönlendirmeleri tersine çevrildi: /en/urunlerimiz → /en/products, /en/hizmetlerimiz → /en/services, /en/projelerimiz → /en/projects, /en/hakkimizda → /en/about, /en/iletisim → /en/contact; hepsi 301. Önceki raporlardaki ters yön tarifleri bu geçişle artık geçerli değildir.
- Üretim derlemesi başarılı. Geçici üretim sunucusunda beş yeni adres HTTP 200/en, eski beş adres HTTP 301/doğru Location; canonical ve TR/EN/x-default doğru. Eski İngilizce ana yollar menü bağlantılarında ve sitemap'te yok. Sitemap'teki 72 adresin tamamı HTTP 200; döngü yok.
- Dil seçici ortak next-intl eşleştirmesini kullanır; tarayıcıda tıklama/görsel QA yapılmadı. Kanıt: tmp/seo-audit-20261009/english-url-migration.json.
## 9 Ekim 2026 — Kapsamlı canlı SEO ve karşılaştırma araştırması

- Canlı 72 sitemap sayfası, 79 iç URL ve 93 medya adresi denetlendi: sayfalar HTTP 200/tek H1, başlık/açıklama tekrarları yok, normalize canonical hatası yok, medya/iç bağlantı hatası yok. İngilizce eski beş ana URL doğru 301; geçiş canlıda doğrulandı.
- Teknik manuel puan 90/100; farklı kapsamlı içerik/teklif hazırlığı 76/100. Google/Lighthouse puanı değil; sıralama, trafik, backlink ve hesap verileri ölçülmedi.
- Proses Devreye Alma Teknolojileri, PH Kimya, Akar Arıtım, Fenix açık sayfaları incelendi; Solenis içerik organizasyonu benchmark'ı. Rakiplere sayısal SEO puanı verilmedi ve şirket teknik iddiaları doğrulanmış kabul edilmedi.
- Öncelikler: Search Console/ölçüm, gerçek teslimli teklif formu, doğrulanmış proje vaka sayfaları, teknik belge erişimi, ihtiyaç odaklı rehberler, gerçek mobil hız ve yerel profil kontrolleri.
- Tam rapor docs/seo-competitor-research-2026-10-09.md. Kod/tasarım/canlı yayın değişmedi, commit/push yapılmadı.

## Blog araştırması ve önizleme — 2026-10-09
Solenis Blog, Proses ve PH Kimya sayfaları ile Google içerik/Article belgeleri incelendi. Yazılı sunum: docs/blog-arastirma-sunumu-2026-10-09.md. Yerel Türkçe önizleme /blog-onizleme; dört ayrı taslak yazı, kategori filtresi ve arama. Kaynak src/data/blogDrafts.ts, bileşen src/components/blog/BlogPreview.tsx. Menü/sitemap değiştirilmedi, noindex/nofollow; İngilizce taslak yok (404). Blog yayına alınmadı ve push yapılmadı. Yazılar teknik inceleme bekliyor; yazar/tarih uydurulmadı. npm run build ve npx tsc --noEmit geçti. Production HTTP kontrolünde 5 sayfa 200, tek H1/noindex; bilinmeyen yazı ve EN 404; sitemap önizlemeyi içermiyor. Tarayıcı görsel/etkileşim kontrolü yapılmadı.


## Kurumsal içerik ve SEO güncellemesi
Dört yazı daha açık başlıklar ve beşer içerik bölümüyle yeniden düzenlendi. P&ID/spool terimleri açıklandı; hazırlık listeleri, ikişer SSS, ilgili rehberler ve açıklayıcı hizmet bağlantıları eklendi. Her yazı için özgün title/description ve sosyal paylaşım metadata hazırlandı. Önizleme noindex olarak kaldı; yayın tarihi, teknik inceleyen ve yayın sürümü canonical/schema işlemleri henüz tamamlanmadı. Menü/sitemap/push değişikliği yok. Google faydalı içerik rehberi tekrar kontrol edildi: https://developers.google.com/search/docs/fundamentals/creating-helpful-content

Blog sadeleştirme: Kullanıcı düzeni karmaşık buldu. Blog girişinde mevcut PageHero kullanıldı; yalnızca Blog başlığı, kısa açıklama ve iki sütunlu dört yazı listesi bırakıldı. Tekrarlanan öne çıkan yazı, arama/filtre ve büyük CTA kaldırıldı. Yazı gövdesi daraltıldı, başlangıçtaki içindekiler kaldırıldı; hazırlık listesi açılır bölüme taşındı. Yazı metinleri/veri kaynağı korundu; önceki bileşenler tmp/blog-before-simplification altında saklandı. TypeScript kontrolü geçti. Tarayıcı aracı etkin yüzey döndürmediği için görsel QA yapılamadı. Önizleme/yayın durumu değişmedi.

Kullanıcı main'e push istedi. Blog önizlemesi, yazılı araştırmalar ve development/production önbellek ayrımı gönderim kapsamındadır. Blog menü ve sitemap'e eklenmedi, noindex korunuyor. Diğer yerel tasarım/teknik doküman değişiklikleri gönderim dışındadır.


## Blog yayını ve menü — 2026-10-09
Kullanıcı blogu menüye açıp main'e push etmeyi istedi. TR/EN nav.items listelerine Projeler ile İletişim arasına Blog eklendi; masaüstü ve mobil aynı listeyi kullanır. Menü kalabalığını önlemek için masaüstü navbar xl genişliğinde açılır. /blog ve /en/blog, dört yazının iki dilde sürümleri yayınlandı. Mevcut önizleme kaynakları korundu; adresleri yayın sayfalarına 301 ile yönlenir. Yayın sayfalarında noindex yok; canonical/hreflang, özgün metadata ve BlogPosting eklendi. Site haritası 82 URL içerir. Üretim derlemesi başarılı; geçici üretim sunucusunda 10 blog adresi HTTP 200, canonical/menu/indexable, yazılarda schema; eski önizleme 301; bilinmeyen yazı 404 doğrulandı. Tarayıcı görsel kontrolü yapılmadı. Tarih/yazar bilgisi uydurulmadı.


İndüksiyon ocağı rehberi: Kullanıcı döküm tesislerine Ferlin 124 verdiklerini belirtti ve teknik rehber istedi. /blog/induksiyon-ocagi-sogutma-devresi-kimyasal-temizligi yazısı TR/EN eklendi. Soğutma suyu devresi kapsamı, birikinti değerlendirmesi, malzeme uyumu, bakım hazırlığı ve temizlik sonrası kontrol anlatıldı; ocak içi/refrakter temizliği kapsam dışı. Ferlin 124 mevcut ürün verilerine dayanarak bağlantılandı; uygulama referansı veya ölçülmüş sonuç iddiası yok. Üretici kaynakları Inductotherm Cooling and Water Systems ve Judian coil blockage; Judian'ın kimyasal reçetesi alınmadı. npm run build geçti, dev HTTP TR/EN 200, ürün bağlantısı/schema ve sitemap 84 URL doğrulandı. Bu ekleme henüz push edilmedi.

Kullanıcı bu rehberin main'e gönderilmesini istedi; önceki başarılı derleme ve TR/EN HTTP kontrolleri esas alınarak yalnızca rehber, ürün/kaynak bağlantıları ve bağlam kaydı commit kapsamına alındı.


## Ferlin orijinal ürün görselleri — 2026-10-09
Kullanıcının doğru olarak yeniden gönderdiği Ferlin 123 (1), 124, 128 ve 130 PNG görselleri public/images/products/kelvenoks/ferlin-{kod}.png olarak byte eşitliği korunarak kopyalandı. Dört görsel 765x509. Önceki /images/products/2/1..4.png dosyaları silinmedi; src/app/messages içindeki tüm referanslar yeni yollara taşındı. TR/EN ürün kataloğu, ürün detayları, kategori kartı ve indüksiyon ocağı rehberindeki Ferlin 124 görseli güncellendi. Yeni yollar eski önbellek görüntülerini önler. TypeScript ve geliştirme HTTP kontrolleri başarılı: dört PNG, sekiz TR/EN ürün sayfası ve blog bağlantısı. Kullanıcı main'e gönderilmesini istedi; ilgisiz yerel çalışmalar kapsam dışında.


## Blog konu ayrımı — 2026-10-09
Kullanıcı Kelven önsöz.pdf dosyasını inceleyerek kimyasal temizlik ve su şartlandırmayı ayrı yapmayı ve main'e push istedi. Son blog bağlamı esas alındı; blog listesi iki ayrı bölüm/anchor olarak düzenlendi. İki bağımsız rehber TR/EN eklendi: endustriyel-kimyasal-temizlik-rehberi ve endustriyel-su-sartlandirma-rehberi. Önceki karşılaştırma yazısı veri ve URL olarak korundu, konu listesinden çıkarıldı. PDF iki sayfa ve taranmış görüntü olduğundan PyMuPDF ile render edilerek iki sayfa görsel olarak incelendi; metin katmanı boş. PDF'deki hizmetler, keşif/analiz/sirkülasyon/tamamlama/raporlama ve koruyucu ürün grupları kullanıldı. Sayısal fayda, sertifika veya eski iletişim bilgileri yeni iddia olarak aktarılmadı. npm run build başarılı; TR/EN iki bölüm ve dört yeni sayfa HTTP 200; sitemap 88 URL. Hizmetler sayfası değiştirilmedi.

İndüksiyon ocağı blog kapağı: Kullanıcının Desktop/ocak.png fotoğrafı public/images/blog/induksiyon-ocagi.png olarak aynen kopyalandı. TR/EN yazı görseli ve alt metni güncellendi; blog kartı ve sosyal/schema görseli aynı kaynaktan yeni fotoğrafı kullanır. Ferlin 124 ürün bağlantısı korundu. TypeScript kontrolü geçti.

Blog saha kapakları: DSC_0131.jpg endustriyel-kimyasal-temizlik-rehberi, DSC_0195.jpg tank-boru-hatti-temizlik-hazirligi yazısına atandı. Kullanıcı dosyaları public/images/blog altında aynen saklandı; TR/EN alt metinler ve tank yazısındaki görsel açıklaması güncellendi. TypeScript ve dört yazı URL'sinin HTTP/görsel bağlantısı kontrolü geçti.

İletişim iyileştirmesi: Kullanıcı önerileri uygulayıp main'e push istedi. TR/EN başlık teknik destek/teklif olarak netleştirildi. Mevcut whatsapp.href kullanan WhatsApp kartı eklendi. Ekipman/ihtiyaç/fotoğraf paylaşma yönlendirmesi eklendi. Yol Tarifi Al Google Maps directions adresine gider. Kartlar uygun genişlikte 2x2, dar mobilde tek sütun; sol metin üstten hizalandı. TypeScript kontrolü ve iki dilde contact HTTP/link kontrolleri başarılı. Yeni form eklenmedi; iletişim numaraları korunuyor.

## 23 Aralık 2026 — Nihai Pickling kategori talimatı

Yayın hazırlığı: Kullanıcı ürünü kendi KELVEN markasıyla satacağını açıklayıp yapılanların canlı siteye işlenmesini açıkça istedi. K-711'in development-only taslak işareti bu son talep doğrultusunda kaldırıldı; üç ürünün üretim çıktısında görünmesi hedefleniyor. Önceki taslak/yayın yapılmayacak kayıtları bu onaydan önceki durumu anlatır. Kaynak TDS eşlemesi bağımsız doğrulama sayılmaz; mevcut teknik kapsam ve güvenlik notları korunur. Yalnızca bu Pickling çalışması commit/yayın kapsamına alınacak; önceden mevcut ilgisiz yerel değişiklikler korunacak.

Öne çıkan ürün grupları: Kullanıcı isteğiyle `/urunlerimiz` ve EN karşılığındaki üç öne çıkan kartın kazan suyu kimyasalları kartı yerine Paslanmaz Çelik Pickling Kimyasalları grubu kondu. K-101 bidon görseli, yeni kategori filtresi ve ayrı kategori detay bağlantısı kullanılır. Kazan suyu katalog kaydı ve hizmet sayfası korunur; ana sayfa önizleme seçimi değiştirilmedi. İlgili ESLint/typecheck ve yerel HTTP kontrolü başarılı. Canlıya yükleme yok.

Katalog görsel boyutu: Kullanıcı ekran görüntüsündeki büyük pickling bidonlarını diğer ürünlerle eşit istedi. Ana katalogdaki özel kartlar mevcut ProductItemRow düzeniyle aynı yatay sunuma alındı: görseller mobil116x116, sm ve üzeri124x124px; metin sağda, aynı boşluk/font/kenarlık ölçüleri. Ayrı kategori sayfasındaki büyük ürün görselleri korunur. İlgili ESLint ve dosya üretmeyen TypeScript başarılı; yerel katalog HTTP200. Yayın/push/deploy yok.

Ana ürün listesi bidon düzeltmesi: Kullanıcının `/urunlerimiz` ekran görüntüsünde görsellerin eksik olduğu doğrulandı. ProductCategoryCard içindeki özel pickling kartlarına K-711/K-101/NP-100 bidonları, ilgili ürün bölümüne giden görsel bağlantısı ve TR/EN alt metinleri eklendi. Ayrı kategori sayfasındaki görseller de korunur. Kullanıcı ürününü KELVEN markasıyla satacağını belirtti; müşteri kartındaki KEBO kaynak adı ve iç eşleme/markalama teyit notu çıkarıldı, kaynak inceleme bilgisi yalnızca docs içinde tutulur. Kullanım/güvenlik uyarıları ve K-711 development taslak kısıtı korunur. Yerel ana katalog TR/EN üç bidon kontrolü başarılı; canlıya yükleme yok.

K-711 TDS revizyonu: Kullanıcının sağladığı iki sayfalık `TDS_KEBO-LT-711-MOD_EN.pdf` metin ve sayfa görüntüleriyle incelendi. Kaynak KEBO LT 711 MOD adına; KELVEN K-711 eşlemesi/markalama/satış koşulları doğrulanmadı. TDS düşük köpürme bildiriyor, kullanıcı yüksek saha köpürmesi gözlediğini belirtti; bu nedenle iki dilde düşük köpürme iddiası kaldırıldı, yüksek köpük iddiası eklenmedi. Noniyonik sert yüzey temizleme/yağ alma, ıslatma ve dispersiyon odağı korundu. Oksitleyicilerle birlikte kullanmama ve güncel SDS uyarısı görünür notta. Atık su arıtma uygunluğu/doğrudan deşarj iddiası yok; “atık için” kullanımın kapsamı net değil. Doz/seyreltme/formül yayımlanmadı; PDF yüklenmedi. K-711 development taslağı olarak kalır. Kaynak inceleme notu `docs/k711-tds-review-2026-12-23.md`; yerel TR/EN HTTP ve metin kontrolleri başarılı. Canlı yayın/push/deploy yok.

Bidon görselleri: Kullanıcının Downloads klasöründeki “Mavi gövdede KELVEN K-711 etiketi.png”, “KELVEN K-101 paslanmaz temizleyici bidonu.png” ve “Alkalen NP-100 etiketli mavi bidon.png” dosyaları ilgili üç kategori kartına eşlendi. Kaynaklar korunarak `public/images/products/pickling/` altında 1000x667 WebP kopyalar oluşturuldu (yaklaşık24–26KB). Etiket veya içerik değiştirilmedi; eşit oranlı object-contain alanlar ve TR/EN alt metinler kullanıldı. K-711'in development taslak kısıtı korunur. Mevcut NP-100 detay sayfasının görseli değiştirilmedi. Canlıya yükleme/push/deploy yapılmadı.

Son fotoğraf revizyonu: Kullanıcının `Desktop/Yeni klasör` altındaki yedi yeni fotoğrafından kirli ızgara + DSC_0227 karşılaştırma için, DSC_0071/DSC_0212/DSC_0042 saha galerisi için seçildi. DSC_0223 benzer kadraj, Türkmenistan.jpeg daha düşük netlik/benzer içerik nedeniyle kullanılmadı. Beş yeni optimize WebP: `grating-before-20261223`, `grating-after-20261223`, `spool-field-team-20261223`, `spool-preservation-20261223`, `tank-surface-work-20261223`. Orijinaller ve önceki varlıklar korunur; renk/rötuş/kırpma yok, yön düzeltmesi/oranlı boyutlandırma/sıkıştırma uygulanır. Öncesi/sonrası ayrı kayıtlar olup aynı parça oldukları iddia edilmez. TR/EN alt metinler, iki karşılaştırma görseli ve altında üç ayrı galeri fotoğrafı; kapakta tekrar eden fotoğraf yerine teknik değerlendirme bilgi kutusu. Yeni PicklingApplicationVideo bileşeni `picklingVideo` kaynağı tanımlanana kadar görünmez. Modal büyük görseli açılınca yükler; sağ/sol ok desteği eklendi. Lint/typecheck/build ve TR/EN HTTP/HTML/görsel erişim kontrolleri geçti; gerçek tarayıcı etkileşim kontrolü doğrulanmadı. Detaylı seçim kaydı docs belgesinde. Canlıya yükleme/push/deploy yapılmadı.

22 Aralık'taki çok sayfalı çalışma kullanıcı isteğiyle geri alınmıştı. Bu yeni çalışma yalnızca son ekli metne dayanır. Önceki arşiv ve kullanıcı değişiklikleri korunur; eski K-101/K-711/hizmet/blog rotaları yeniden açılmadı. Commit/push/deploy yapılmadı.

- Tek kategori URL'si `/urunlerimiz/paslanmaz-celik-pickling-kimyasallari`, EN karşılığı `/en` önekli. H1 ve SEO title “Paslanmaz Çelik Pickling Kimyasalları” (+ SEO marka eki). Mevcut ürün menüsü/katalog içinde bağımsız kategori; ana sayfa ürün önizleme seçimi korunur.
- Aynı sayfada K-711, K-101 ve ALKALEN NP-100: üç eşit masaüstü kartı, mobilde tek sütun, açılabilir ürün detayları ve sürekli görünür güvenlik notları. K-711 yalnızca development ortamında; üretim HTML, katalog ve schema dışında. Ayrı ürün sayfası/sitemap kaydı yok. NP-100 mevcut sayfası korunur ve bağlantılanır.
- Son kullanıcı metnindeki açıklamalar ve teknik özellikler kullanıldı. K-101 sıvı/kuvvetli asidik/pH0–1/35kg/uygun depolamada24ay bilgileri kullanıcı beyanıdır; bağımsız belge incelemesi değildir. Seyreltme, formül, doz veya garanti eklenmedi. Ürünler zorunlu sıra veya birbirine karıştırılabilir olarak gösterilmez. K-711 markalama/satış ve ultrasonik uygunluğu onaylanmış kabul edilmez.
- Ürünlerin altında Pickling Uygulamalarımız galerisi: kullanıcı bilgisine göre kirli ızgara öncesi, DSC ızgara kayıtları sonrası. Yan yana sunum aynı parça iddiası olmadan; diğer spool/tank kayıtları ayrı saha bağlamı. Arşivdeki beş optimize WebP aktif public klasörüne kopyalandı. Orijinaller ve yüzey görünümü korunur; müşteri adı eklenmedi.
- Hizmetler, tek mevcut ilgili Ahal GTG-INT referansı, dokümantasyon/güvenlik, üç mevcut teknik blog bağlantısı ve fiyat/numune/teknik destek/uygulama talepleri aynı sayfada. Bloglarda karşılıklı kategori bağlantısı eklendi. Yeni blog veya mükerrer ürün/hizmet rotası yok.
- Yeni kaynaklar: `src/data/pickling.ts`, `src/views/PicklingCategoryPage.tsx`, `src/components/products/PicklingGallery.tsx` ve kategori route'u. Ayrıntılı içerik/görsel kaydı `docs/pickling-category-2026-12-23.md` içinde.
- Yerel TR/EN HTTP200, tekH1/title/canonical/hreflang/metadata/schema, üç yerel kart/iki üretim kartı, WhatsApp ürün kodları, bölüm hedefleri, blog geri bağlantıları ve 92 benzersiz sitemap URL'si doğrulandı. K-711 production HTML ve katalogda bulunmadı. Lint, dosya üretmeyen typecheck ve production build kontrolleri yapıldı.
- Bağlı tarayıcı envanteri boş: gerçek mobil/masaüstü görsel ve galeri etkileşim QA'sı yapılamadı. Yerel önizleme `http://localhost:3000/urunlerimiz/paslanmaz-celik-pickling-kimyasallari`; EN `/en` önekli. Kullanıcıyla tasarım incelemesi bekleniyor; yayına geçilmeyecek.
