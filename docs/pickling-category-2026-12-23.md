# Pickling kategori sayfası — 23 Aralık 2026

## Son durum: canlı yayın onayı

Kullanıcı kendi KELVEN markasıyla satış yapacağını belirttikten sonra çalışmanın siteye işlenmesini açıkça istedi. Bu son onayla K-711 yerel taslak kısıtı kaldırıldı; üç ürün üretim sürümüne dahil edilir. Aşağıdaki development-only ve yayın yapılmadı notları önceki inceleme turlarının tarihsel kayıtlarıdır. Önceden kalan ilgisiz kullanıcı değişiklikleri yayın kapsamına alınmaz. Teknik metinler ve güvenlik uyarıları korunur; yeni performans/üstünlük iddiası eklenmez.

Kullanıcının son ekli metni esas alınmıştır. Önceki iptal edilmiş çalışma `tmp/reverted-metal-surface-20261222` altında arşiv olarak korunur; eski ürün/hizmet/blog rotaları yeniden etkinleştirilmedi.

## Kapsam

- Tek yeni kategori: `/urunlerimiz/paslanmaz-celik-pickling-kimyasallari`, İngilizcesi `/en` önekli.
- Mevcut kurumsal renkler, Inter, Container, ürün menüsü ve katalog korunur. Kategori temizlik kimyasallarının ardından sıralanır; ana sayfa ürün önizleme seçimi değişmez.
- Yerel development çıktısında K-711, K-101 ve ALKALEN NP-100 bu sırayla üç eşit sütunda; mobilde tek sütun. Native details ile ürün detayları açılır. Her ürünün güvenlik/uygunluk notu kapalı detayların dışında görünür.
- K-711 yalnızca development ortamında görünür. Production HTML, katalog ve yapılandırılmış verilerde bulunmaz. Ayrı ürün URL'si veya sitemap kaydı oluşturulmadı. Markalama/satış koşulları açık teyit konusudur.
- K-711 açıklama ve avantajları, K-101 inhibitör/form/pH/ambalaj/raf ömrü bilgileri son kullanıcı metninden alınmıştır; bağımsız belge doğrulaması olarak sunulmaz. K-711 doz/miktar/çözelti hazırlama/seyreltme talimatı ve doğrulanmamış ultrasonik uygunluk yoktur.
- NP-100 mevcut `/urunlerimiz/alkalen-np-100` sayfasına bağlanır; kaynak sayfa değiştirilmedi. Üç ürün zorunlu sıra veya doğrudan karıştırılabilir ürünler olarak sunulmaz.
- Hizmet kapsamı aynı sayfada ve mevcut hizmet listesine bağlıdır. Yeni hizmet rotası açılmadı.
- Referans olarak yalnızca mevcut GTG-INT proje kaydı kullanıldı. Yeni müşteri/proje/tonaj/başarı oranı eklenmedi; bu ürünlerin o projede kullanıldığı iddia edilmedi.
- Mevcut üç blog yazısıyla karşılıklı bağlantı: tank/boru hattı hazırlığı, endüstriyel kimyasal temizlik rehberi ve devreye alma öncesi temizlik. Yeni/mükerrer makale oluşturulmadı.
- TDS/SDS belgeleri talep edilir; PDF veya ürün formülü yüklenmedi. Ürün bazlı WhatsApp talepleri ürün kodunu içerir; genel fiyat/numune/teknik destek/saha hizmeti talepleri kategori adını içerir. İletişim numaraları değişmez, otomatik mesaj gönderilmez.

## Fotoğraflar

`public/images/pickling` iptal turunda aktif projeden kaldırılmıştı. Önceki optimize WebP kopyaları arşivden aynı içerikle geri kopyalandı. Orijinal kullanıcı dosyaları ve arşiv korunur; yüzeylere rötuş yapılmadı. Next Image ekran boyutuna uygun teslim sağlar.

- `stainless-grating-inspection.webp`: kullanıcı tarafından uygulama öncesi olarak tanımlanan kirli ızgara.
- `stainless-grating-detail.webp`, `stainless-grating-surface.webp`: DSC kaynaklı uygulama sonrası ızgara kayıtları.
- `stainless-spool-field.webp`: DSC_0210 kaynaklı spool saha kaydı.
- `tank-field-work.webp`: DSC_0046 kaynaklı tank içi saha bağlamı; bir parçanın bitmiş yüzeyi gibi etiketlenmedi.

Öncesi ve sonrası görseller yan yana, aynı parça olmadıkları açıklanarak sunulur. Diğer fotoğraflar ayrı galeri kaydıdır. Yeni müşteri isimleri görsel açıklamalarına eklenmedi. Native modal dialog büyütme, önceki/sonraki, Escape ve kapatma sağlar.

## Doğrulama

TR/EN yerel sayfalar HTTP 200; tek H1, istenen title, özgün description, canonical, tr/en/x-default hreflang ve parse edilebilir CollectionPage/ItemList, Service ve BreadcrumbList kontrol edildi. Üç yerel ürün kartı ve iki production kartı doğrulandı. Ürün talepleri, sayfa içi hedefler, üç yazının iki dilde geri bağlantıları, katalog ve 92 benzersiz sitemap URL'si kontrol edildi. K-711 production kategori/katalog HTML'inde bulunmadı.

CUA envanterinde bağlı tarayıcı yoktu. Gerçek masaüstü/mobil ekran ve tıklama testi yapılamadı; görseller ayrı görüntülenerek, responsive düzen ve modal kaynak üzerinden incelendi. Son görsel kabul yerel önizlemede kullanıcıyla yapılacak.

Canlı yayın, commit, push ve deploy yapılmadı.

## Son fotoğraf revizyonu — 23 Aralık 2026

Kullanıcının `Desktop/Yeni klasör` altındaki yedi yeni eki görsel olarak incelendi. Aktif galeride önceki fotoğraf seçimi aşağıdaki beş kayıtla değiştirildi; eski varlık dosyaları silinmedi.

| Kaynak | Optimize kopya | Sunum |
| --- | --- | --- |
| meıser kirli ızgara.JPG | grating-before-20261223.webp | Kullanıcı beyanına göre uygulama öncesi |
| DSC_0227.JPG | grating-after-20261223.webp | Kullanıcı beyanına göre uygulama sonrası yakın yüzey |
| DSC_0071.jpg | spool-field-team-20261223.webp | Spool boruları ve teknik ekip |
| DSC_0212.jpg | spool-preservation-20261223.webp | Uçları kapatılmış spool boruları |
| DSC_0042(1).jpg | tank-surface-work-20261223.webp | Farklı uygulama alanını gösteren tank içi saha kaydı |

DSC_0223, seçilen ızgara görünümüne benzer olduğu için; Türkmenistan.jpeg, daha düşük netlik ve benzer ekip/spool içeriği nedeniyle seçilmedi. DSC_0042 daha düşük ışıkta olmasına rağmen ayrı tank içi uygulama kapsamını göstermek üzere seçildi. Hiçbir görselde rötuş, yüzey düzenlemesi, renk/kontrast değişikliği veya kırpma yapılmadı. EXIF yönü uygulanıp oran korunarak en uzun kenarı 1600 piksele sınırlandı; WebP kalite82. Kaynak JPG/JPEG dosyaları değiştirilmedi. Yeni dosyalar yaklaşık71–288KB; Next Image duyarlı boyut ve lazy loading kullanır. Müşteri isimleri kamuya açık dosya adları/alt metinlere eklenmedi.

Ürün kartlarının hemen altındaki uygulamalar bölümünde önce iki ayrı kayda ait öncesi/sonrası, ardından üç fotoğraflı Saha Uygulama Galerisi gelir. Aynı parça ve ürün performans testi iddiası yoktur. Kapaktaki benzer spool fotoğrafının tekrarı kaldırılarak teknik değerlendirme bilgi kutusu kullanıldı. Modal büyük görseli açılmadan yüklemez; Escape/kapatma, önceki/sonraki ve sağ/sol ok tuşları desteklenir. Gerçek tarayıcı etkileşim testi bu oturumda doğrulanmadı.

`PicklingApplicationVideo.tsx` ve `picklingVideo` ayarı video altyapısıdır. Gerçek src tanımlanınca kontrollü, autoplay olmadan, preload=none ile görünür; poster/altyazı alanları vardır. Kaynak boşken bölüm, video etiketi ve medya isteği üretilmez.

Son lint, dosya üretmeyen typecheck ve production build başarılı. TR/EN yerel sayfalarda beş benzersiz lazy görsel/alt metin/sizes, karşılaştırma ve ayrı galeri başlıkları, bölüm sırası ve video alanının yokluğu doğrulandı. Beş dosya HTTP200. Yayın/push/deploy yok.
