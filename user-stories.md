# VIP Motorlu Kurye - User Stories ve Kabul Kriterleri

> **Proje:** VIP Motorlu Kurye Web Sitesi
> **Tarih:** 2026-03-17
> **Hazırlayan:** Product Owner

---

## Epic 1: Ana Sayfa

### US-1.1: Hero Section ve Ana CTA

**Kullanıcı Hikayesi:**
Bir ziyaretçi olarak, siteye girdiğimde hemen kurye hizmeti alabileceğimi anlamak ve tek tıkla iletişime geçmek istiyorum; böylece zaman kaybetmeden kurye talep edebilirim.

**Kabul Kriterleri:**
- [ ] Hero bölümünde dikkat çekici başlık ve alt başlık görüntülenir
- [ ] "Hemen Kurye Çağır" veya "WhatsApp ile Ulaş" CTA butonu belirgin şekilde yer alır
- [ ] CTA butonu tıklandığında WhatsApp sohbet penceresi açılır (önceden tanımlı mesaj ile)
- [ ] Hero bölümünde profesyonel kurye görseli veya animasyonu bulunur
- [ ] Mobil ve masaüstünde tam uyumlu responsive tasarım
- [ ] Sayfa yüklenme süresi 3 saniyenin altında olmalı (LCP < 2.5s)

---

### US-1.2: Hizmet Kartları Bölümü

**Kullanıcı Hikayesi:**
Bir ziyaretçi olarak, ana sayfada sunulan tüm kurye hizmetlerini hızlıca görmek istiyorum; böylece ihtiyacıma uygun hizmeti kolayca bulabilirim.

**Kabul Kriterleri:**
- [ ] VIP Kurye, Acil Kurye, Gece Kurye, Moto Kurye ve Şehirler Arası Kurye hizmetleri ayrı kartlar halinde listelenir
- [ ] Her kartta hizmet adı, kısa açıklama ve ilgili ikon/görsel bulunur
- [ ] Her kartta ilgili hizmet sayfasına yönlendiren "Detaylı Bilgi" linki yer alır
- [ ] Her kartta doğrudan WhatsApp CTA butonu bulunur
- [ ] Kartlar mobilde dikey, masaüstünde grid yapıda gösterilir
- [ ] Hover/focus durumlarında görsel geri bildirim sağlanır

---

### US-1.3: Güven Unsurları Bölümü

**Kullanıcı Hikayesi:**
Bir potansiyel müşteri olarak, firmanın güvenilir olduğunu gösteren unsurları görmek istiyorum; böylece hizmet almaya karar verebilirim.

**Kabul Kriterleri:**
- [ ] Yıllık deneyim, teslim edilen gönderi sayısı, müşteri memnuniyeti oranı gibi rakamsal veriler gösterilir
- [ ] Sayılar animasyonlu (count-up) şekilde görüntülenir
- [ ] Sigortalı teslimat, 7/24 hizmet, profesyonel ekip gibi güven rozetleri yer alır
- [ ] Müşteri yorumları/testimonial bölümü bulunur (en az 3 yorum)
- [ ] Referans logolar veya iş ortağı logoları gösterilir (varsa)
- [ ] Bölüm viewport'a girdiğinde animasyon tetiklenir

---

### US-1.4: Hizmet Bölgeleri / Kapsama Alanı

**Kullanıcı Hikayesi:**
Bir ziyaretçi olarak, kurye hizmetinin hangi bölgelerde sunulduğunu görmek istiyorum; böylece benim bölgeme hizmet verilip verilmediğini anlayabilirim.

**Kabul Kriterleri:**
- [ ] Hizmet verilen şehir ve ilçeler listelenir
- [ ] Harita veya görsel ile kapsama alanı gösterilir
- [ ] Local SEO için her bölge adı metin olarak sayfada yer alır
- [ ] Bölge bazlı hizmet sayfalarına yönlendirme linkleri bulunur

---

### US-1.5: SSS (Sık Sorulan Sorular) Bölümü

**Kullanıcı Hikayesi:**
Bir ziyaretçi olarak, kurye hizmeti hakkında sıkça sorulan soruları ve yanıtlarını görmek istiyorum; böylece aklımdaki soruları hızlıca çözebilirim.

**Kabul Kriterleri:**
- [ ] En az 5 sık sorulan soru ve yanıtı accordion formatında gösterilir
- [ ] FAQ bölümü için FAQPage schema markup uygulanır
- [ ] Sorular SEO dostu anahtar kelimeler içerir
- [ ] Accordion açılıp kapanma animasyonu smooth olmalı
- [ ] Mobilde tam uyumlu görüntülenir

---

## Epic 2: VIP Kurye Hizmet Sayfası

### US-2.1: VIP Kurye Hizmet Detayları

**Kullanıcı Hikayesi:**
Özel ve değerli gönderileri olan bir müşteri olarak, VIP kurye hizmetinin ne sunduğunu detaylıca öğrenmek istiyorum; böylece premium hizmetin benim ihtiyaçlarıma uygun olup olmadığını değerlendirebilirim.

**Kabul Kriterleri:**
- [ ] VIP kurye hizmetinin kapsamı, avantajları ve farkları açıkça anlatılır
- [ ] Özel paketleme, sigortalı teslimat, öncelikli taşıma gibi özellikler listelenir
- [ ] Hizmetin hangi tür gönderiler için uygun olduğu belirtilir (belgeler, değerli eşyalar, vb.)
- [ ] Sayfa başında dikkat çekici hero/banner bölümü bulunur
- [ ] En az 2 adet WhatsApp CTA butonu stratejik noktalara yerleştirilir (sayfa başı ve sonu)
- [ ] SEO için `<title>`, `<meta description>`, `<h1>` etiketleri optimize edilir
- [ ] Service schema markup uygulanır
- [ ] Breadcrumb navigasyonu yer alır

---

### US-2.2: VIP Kurye Fiyatlandırma Bilgisi

**Kullanıcı Hikayesi:**
Bir potansiyel müşteri olarak, VIP kurye hizmetinin fiyatlandırma yaklaşımını anlamak istiyorum; böylece bütçeme uygun olup olmadığını değerlendirebilirim.

**Kabul Kriterleri:**
- [ ] Fiyatlandırma politikası hakkında genel bilgi verilir (teklif bazlı veya sabit fiyat)
- [ ] "Fiyat Teklifi Al" CTA butonu WhatsApp'a yönlendirir
- [ ] Fiyatı etkileyen faktörler (mesafe, gönderi tipi, aciliyet) açıklanır

---

## Epic 3: Acil Kurye Hizmet Sayfası

### US-3.1: Acil Kurye Hizmet Detayları

**Kullanıcı Hikayesi:**
Acil gönderi ihtiyacı olan bir müşteri olarak, acil kurye hizmetinin hız garantisi ve kapsamını öğrenmek istiyorum; böylece kritik gönderilerimi güvenle teslim ettirebilirim.

**Kabul Kriterleri:**
- [ ] Acil kurye hizmetinin teslimat süreleri ve hız avantajları vurgulanır
- [ ] 7/24 hizmet verilebildiği belirtilir
- [ ] Acil kurye talep süreci adım adım anlatılır
- [ ] Acil durumlar için hangi tür gönderilerin kabul edildiği listelenir
- [ ] "Hemen Acil Kurye Çağır" CTA butonu WhatsApp'a yönlendirir
- [ ] Aciliyet hissi veren görsel ve renk kullanımı uygulanır
- [ ] Sayfa SEO optimize edilir (title, meta, h1, schema)
- [ ] Breadcrumb navigasyonu yer alır

---

## Epic 4: Gece Kurye Hizmet Sayfası

### US-4.1: Gece Kurye Hizmet Detayları

**Kullanıcı Hikayesi:**
Gece saatlerinde gönderi ihtiyacı olan bir müşteri olarak, gece kurye hizmetinin çalışma saatlerini ve kapsamını öğrenmek istiyorum; böylece mesai dışı saatlerde de kurye hizmeti alabileceğimden emin olabilirim.

**Kabul Kriterleri:**
- [ ] Gece kurye hizmetinin çalışma saatleri net olarak belirtilir
- [ ] Gece hizmetinin hangi bölgelerde geçerli olduğu açıklanır
- [ ] Gece hizmetine özel avantajlar ve koşullar listelenir
- [ ] "Gece Kurye Talep Et" CTA butonu WhatsApp'a yönlendirir
- [ ] Gece temasına uygun görsel tasarım (koyu tonlar, gece görseli)
- [ ] Sayfa SEO optimize edilir (title, meta, h1, schema)
- [ ] Breadcrumb navigasyonu yer alır

---

## Epic 5: Moto Kurye Hizmet Sayfası

### US-5.1: Moto Kurye Hizmet Detayları

**Kullanıcı Hikayesi:**
Hızlı ve pratik gönderi ihtiyacı olan bir müşteri olarak, moto kurye hizmetinin avantajlarını ve kapsamını öğrenmek istiyorum; böylece trafikte zaman kaybetmeden gönderimi ulaştırabilirim.

**Kabul Kriterleri:**
- [ ] Moto kurye hizmetinin trafikte hız avantajı vurgulanır
- [ ] Taşınabilecek gönderi tipleri ve boyut/ağırlık sınırları belirtilir
- [ ] Moto kurye hizmetinin uygun olduğu senaryolar açıklanır (belge, küçük paket, vb.)
- [ ] "Moto Kurye Çağır" CTA butonu WhatsApp'a yönlendirir
- [ ] Profesyonel moto kurye görseli kullanılır
- [ ] Sayfa SEO optimize edilir (title, meta, h1, schema)
- [ ] Breadcrumb navigasyonu yer alır

---

## Epic 6: Şehirler Arası Kurye Hizmet Sayfası

### US-6.1: Şehirler Arası Kurye Hizmet Detayları

**Kullanıcı Hikayesi:**
Farklı şehirlere gönderi yapmak isteyen bir müşteri olarak, şehirler arası kurye hizmetinin rotalarını, sürelerini ve kapsamını öğrenmek istiyorum; böylece şehirler arası gönderilerimi planlayabilirim.

**Kabul Kriterleri:**
- [ ] Hizmet verilen şehirler arası güzergahlar listelenir
- [ ] Tahmini teslimat süreleri belirtilir
- [ ] Şehirler arası taşımaya uygun gönderi tipleri açıklanır
- [ ] Özel paketleme ve sigorta seçenekleri hakkında bilgi verilir
- [ ] "Şehirler Arası Kurye Talebi" CTA butonu WhatsApp'a yönlendirir
- [ ] Popüler güzergahlar için ayrı alt bölümler oluşturulur (SEO amaçlı)
- [ ] Sayfa SEO optimize edilir (title, meta, h1, schema)
- [ ] Breadcrumb navigasyonu yer alır

---

## Epic 7: Blog Sistemi

### US-7.1: Blog Listeleme Sayfası

**Kullanıcı Hikayesi:**
Bir ziyaretçi olarak, kurye sektörü hakkında bilgilendirici blog yazılarını listelenmiş şekilde görmek istiyorum; böylece ilgimi çeken konuları okuyabilirim.

**Kabul Kriterleri:**
- [ ] Blog yazıları kart formatında listelenir (başlık, özet, görsel, tarih, kategori)
- [ ] Sayfalama (pagination) uygulanır (sayfa başına 9-12 yazı)
- [ ] Kategori bazlı filtreleme yapılabilir
- [ ] Blog listesi sayfası SEO optimize edilir
- [ ] Her blog kartında "Devamını Oku" linki bulunur
- [ ] Mobilde responsive grid yapıda gösterilir
- [ ] Blog sayfasında da WhatsApp CTA widgetı görünür

---

### US-7.2: Blog Detay Sayfası

**Kullanıcı Hikayesi:**
Bir okuyucu olarak, blog yazısının tamamını okunaklı formatta görmek istiyorum; böylece konuyu derinlemesine anlayabilirim.

**Kabul Kriterleri:**
- [ ] Blog yazısı başlık, yazar, tarih, kategori bilgileriyle birlikte gösterilir
- [ ] İçerik okunabilir tipografi ile sunulur (uygun font boyutu, satır aralığı)
- [ ] Yazı içinde görseller responsive olarak görüntülenir
- [ ] İlgili diğer yazılar (related posts) bölümü yer alır
- [ ] Sosyal medya paylaşım butonları bulunur
- [ ] Article schema markup uygulanır
- [ ] Breadcrumb navigasyonu yer alır
- [ ] Yazı sonunda WhatsApp CTA bölümü bulunur ("Kurye mi arıyorsunuz?")
- [ ] Okuma süresi tahmini gösterilir

---

### US-7.3: Blog CMS / İçerik Yönetimi

**Kullanıcı Hikayesi:**
Bir site yöneticisi olarak, blog yazılarını kolayca eklemek, düzenlemek ve yayınlamak istiyorum; böylece düzenli içerik üretimi yapabilirim.

**Kabul Kriterleri:**
- [ ] MDX veya CMS tabanlı blog içerik yönetimi desteklenir
- [ ] Yazı ekleme, düzenleme, silme ve taslak olarak kaydetme işlemleri yapılabilir
- [ ] Kategorilere göre yazı sınıflandırması yapılabilir
- [ ] Yazılara öne çıkan görsel (featured image) eklenebilir
- [ ] SEO meta bilgileri (title, description) yazı bazında düzenlenebilir

---

## Epic 8: WhatsApp Entegrasyonu

### US-8.1: Sabit WhatsApp CTA Widgetı

**Kullanıcı Hikayesi:**
Bir ziyaretçi olarak, sitenin her sayfasında kolayca ulaşabileceğim bir WhatsApp butonu görmek istiyorum; böylece hangi sayfada olursam olayım anında iletişime geçebilirim.

**Kabul Kriterleri:**
- [ ] Ekranın sağ alt köşesinde sabit (fixed) WhatsApp butonu yer alır
- [ ] Buton tüm sayfalarda görüntülenir
- [ ] Butona tıklandığında WhatsApp web/app açılır
- [ ] Önceden tanımlı mesaj metni gönderilir (sayfa bazlı dinamik mesaj)
- [ ] Buton mobilde ve masaüstünde uygun boyutta görüntülenir
- [ ] Buton sayfanın diğer elementlerini engellemez
- [ ] WhatsApp butonu hover durumunda tooltip gösterir
- [ ] Buton animasyonlu dikkat çekici efekt içerir (pulse veya bounce)

---

### US-8.2: Sayfa İçi WhatsApp CTA Butonları

**Kullanıcı Hikayesi:**
Bir ziyaretçi olarak, hizmet sayfalarında stratejik noktalarda WhatsApp iletişim butonları görmek istiyorum; böylece ilgilendiğim hizmet hakkında hemen bilgi alabilirim.

**Kabul Kriterleri:**
- [ ] Her hizmet sayfasında en az 2 adet WhatsApp CTA butonu bulunur (sayfa başı ve sonu)
- [ ] CTA butonları dönüşüm odaklı metinler içerir ("Hemen Teklif Al", "WhatsApp ile Ulaş")
- [ ] Her sayfadaki CTA'dan gönderilen WhatsApp mesajı, hangi hizmetten geldiğini belirtir
- [ ] CTA butonları görsel olarak dikkat çekici ve marka renkleriyle uyumludur
- [ ] Buton tıklama olayları analytics ile izlenir (event tracking)

---

### US-8.3: WhatsApp Mesaj Şablonları

**Kullanıcı Hikayesi:**
Bir ziyaretçi olarak, WhatsApp'a yönlendirildiğimde otomatik olarak ilgili hizmetle ilgili bir mesaj taslağı görmek istiyorum; böylece ne istediğimi tekrar yazmak zorunda kalmayayım.

**Kabul Kriterleri:**
- [ ] Her hizmet sayfası için ayrı WhatsApp mesaj şablonu tanımlanır
- [ ] Mesaj şablonunda hizmet adı ve kısa talep metni yer alır
- [ ] Şablon mesaj URL encode edilmiş şekilde WhatsApp API linkine eklenir
- [ ] Örnek şablonlar:
  - Ana Sayfa: "Merhaba, kurye hizmeti hakkında bilgi almak istiyorum."
  - VIP Kurye: "Merhaba, VIP Kurye hizmeti hakkında bilgi almak istiyorum."
  - Acil Kurye: "Merhaba, acil kurye hizmeti talep etmek istiyorum."
  - Gece Kurye: "Merhaba, gece kurye hizmeti hakkında bilgi almak istiyorum."
  - Moto Kurye: "Merhaba, moto kurye hizmeti hakkında bilgi almak istiyorum."
  - Şehirler Arası: "Merhaba, şehirler arası kurye hizmeti hakkında bilgi almak istiyorum."

---

## Epic 9: Dönüşüm Odaklı CTA Stratejisi

### US-9.1: CTA Yerleşim Stratejisi

**Kullanıcı Hikayesi:**
İşletme sahibi olarak, sitenin her noktasında ziyaretçileri müşteriye dönüştürecek stratejik CTA'lar bulunmasını istiyorum; böylece dönüşüm oranını maksimize edebilirim.

**Kabul Kriterleri:**
- [ ] Her sayfada en az 3 CTA noktası bulunur (hero, içerik arası, sayfa sonu)
- [ ] CTA butonları birincil (WhatsApp) ve ikincil (telefon) olmak üzere hiyerarşik yapıdadır
- [ ] CTA metinleri aksiyon odaklıdır ("Hemen Ara", "Teklif Al", "Kurye Çağır")
- [ ] CTA butonları marka renkleriyle uyumlu ve kontrast oranı yüksektir (WCAG AA)
- [ ] Mobilde CTA butonları parmakla kolayca tıklanabilir boyuttadır (min 44x44px)
- [ ] Scroll derinliğine göre CTA görünürlüğü optimize edilir

---

### US-9.2: Telefon CTA

**Kullanıcı Hikayesi:**
WhatsApp kullanmayan bir ziyaretçi olarak, doğrudan telefonla arama yapabilmek istiyorum; böylece alternatif bir iletişim kanalı ile firmaya ulaşabilirim.

**Kabul Kriterleri:**
- [ ] Header'da telefon numarası görünür ve tıklanabilir (tel: link)
- [ ] Mobilde "Hemen Ara" butonu sticky footer olarak görüntülenir
- [ ] Telefon numarası schema markup ile işaretlenir
- [ ] Tıklama olayları analytics ile izlenir

---

## Epic 10: Güven Unsurları ve Sosyal Kanıt

### US-10.1: Müşteri Yorumları / Testimonials

**Kullanıcı Hikayesi:**
Bir potansiyel müşteri olarak, mevcut müşterilerin deneyimlerini ve yorumlarını okumak istiyorum; böylece firmaya güven duyabilirim.

**Kabul Kriterleri:**
- [ ] En az 6 müşteri yorumu carousel/slider formatında gösterilir
- [ ] Her yorumda müşteri adı (veya baş harfleri), firma adı ve yorum metni yer alır
- [ ] Yıldız puanlama (rating) görsel olarak gösterilir
- [ ] Review schema markup uygulanır
- [ ] Carousel otomatik ve manuel geçiş destekler
- [ ] Google Reviews entegrasyonu değerlendirilir

---

### US-10.2: Rakamlarla Başarı (İstatistikler)

**Kullanıcı Hikayesi:**
Bir ziyaretçi olarak, firmanın deneyimini ve başarısını somut rakamlarla görmek istiyorum; böylece hizmet kalitesi hakkında fikir edinebilirim.

**Kabul Kriterleri:**
- [ ] En az 4 istatistik gösterilir (yıl deneyim, teslimat sayısı, müşteri sayısı, memnuniyet oranı)
- [ ] Sayılar animasyonlu count-up efekti ile gösterilir
- [ ] İstatistikler görsel ikonlarla desteklenir
- [ ] Viewport'a girdiğinde animasyon tetiklenir (Intersection Observer)

---

## Epic 11: Site Geneli ve Navigasyon

### US-11.1: Header ve Navigasyon Menüsü

**Kullanıcı Hikayesi:**
Bir ziyaretçi olarak, sitenin her sayfasında tutarlı ve kullanımı kolay bir navigasyon menüsü görmek istiyorum; böylece istediğim sayfaya kolayca ulaşabilirim.

**Kabul Kriterleri:**
- [ ] Logo, ana menü linkleri ve CTA butonu header'da yer alır
- [ ] Menü öğeleri: Ana Sayfa, Hizmetler (dropdown), Blog, İletişim
- [ ] Hizmetler dropdown'unda tüm hizmet sayfaları listelenir
- [ ] Mobilde hamburger menü açılır
- [ ] Header scroll durumunda sticky olarak sabitlenir
- [ ] Aktif sayfa menüde vurgulanır
- [ ] Header'da telefon numarası ve WhatsApp ikonu yer alır

---

### US-11.2: Footer

**Kullanıcı Hikayesi:**
Bir ziyaretçi olarak, sayfa sonunda firma bilgileri, hızlı linkler ve iletişim bilgilerini görmek istiyorum; böylece ihtiyacım olan bilgiye ulaşabilirim.

**Kabul Kriterleri:**
- [ ] Footer'da firma logosu ve kısa tanıtım metni bulunur
- [ ] Hızlı linkler bölümünde tüm önemli sayfalar listelenir
- [ ] İletişim bilgileri (adres, telefon, e-posta) yer alır
- [ ] Sosyal medya ikonları ve linkleri bulunur
- [ ] Çalışma saatleri bilgisi gösterilir
- [ ] LocalBusiness schema markup uygulanır
- [ ] Footer responsive tasarıma sahiptir

---

### US-11.3: 404 Hata Sayfası

**Kullanıcı Hikayesi:**
Bir ziyaretçi olarak, yanlış bir URL'ye gittiğimde kullanıcı dostu bir hata sayfası görmek istiyorum; böylece siteyi terk etmek yerine doğru sayfaya yönlenebilirim.

**Kabul Kriterleri:**
- [ ] Özel tasarlanmış 404 sayfası bulunur
- [ ] Ana sayfaya ve popüler sayfalara yönlendirme linkleri yer alır
- [ ] WhatsApp CTA butonu bu sayfada da görüntülenir
- [ ] Arama çubuğu veya önerilen sayfalar gösterilir

---

## Epic 12: SEO ve Teknik Gereksinimler

### US-12.1: On-Page SEO Optimizasyonu

**Kullanıcı Hikayesi:**
İşletme sahibi olarak, sitenin arama motorlarında üst sıralarda yer almasını istiyorum; böylece organik trafikle daha fazla müşteriye ulaşabilirim.

**Kabul Kriterleri:**
- [ ] Her sayfa için benzersiz `<title>` ve `<meta description>` tanımlanır
- [ ] Her sayfada tek ve anlamlı `<h1>` etiketi kullanılır
- [ ] Heading hiyerarşisi doğru şekilde uygulanır (h1 > h2 > h3)
- [ ] Görseller için alt text tanımlanır
- [ ] URL yapısı SEO dostu ve Türkçe karakter içermez
- [ ] Internal linking stratejisi uygulanır (sayfalar arası bağlantılar)
- [ ] Canonical URL'ler tanımlanır
- [ ] Sitemap.xml otomatik oluşturulur
- [ ] robots.txt dosyası yapılandırılır

---

### US-12.2: Schema Markup Uygulaması

**Kullanıcı Hikayesi:**
İşletme sahibi olarak, Google'da zengin snippet'lar ile öne çıkmak istiyorum; böylece arama sonuçlarında daha fazla tıklama alabilirim.

**Kabul Kriterleri:**
- [ ] LocalBusiness schema markup uygulanır (firma adı, adres, telefon, çalışma saatleri)
- [ ] Service schema her hizmet sayfasında uygulanır
- [ ] FAQPage schema SSS bölümlerinde uygulanır
- [ ] Article schema blog yazılarında uygulanır
- [ ] BreadcrumbList schema tüm sayfalarda uygulanır
- [ ] Review/AggregateRating schema müşteri yorumlarında uygulanır
- [ ] Schema doğrulaması Google Rich Results Test ile yapılır

---

### US-12.3: Local SEO Optimizasyonu

**Kullanıcı Hikayesi:**
İşletme sahibi olarak, yerel aramalarda (örn. "istanbul kurye", "acil kurye istanbul") üst sıralarda çıkmak istiyorum; böylece bölgemdeki müşterilere ulaşabilirim.

**Kabul Kriterleri:**
- [ ] Hizmet verilen her ilçe/bölge için metin içeriğinde doğal anahtar kelime kullanımı
- [ ] Bölge bazlı içerikler oluşturulur (örn. "Kadıköy Kurye", "Beşiktaş Moto Kurye")
- [ ] Google Business Profile uyumlu bilgiler sayfada yer alır
- [ ] NAP (Name, Address, Phone) bilgileri tüm sayfalarda tutarlıdır
- [ ] LocalBusiness schema'da geo koordinatları yer alır

---

### US-12.4: Performans ve Core Web Vitals

**Kullanıcı Hikayesi:**
Bir mobil kullanıcı olarak, sitenin hızlı yüklenmesini ve akıcı çalışmasını istiyorum; böylece kötü bağlantıda bile siteyi rahatça kullanabilirim.

**Kabul Kriterleri:**
- [ ] LCP (Largest Contentful Paint) < 2.5 saniye
- [ ] FID (First Input Delay) / INP < 200ms
- [ ] CLS (Cumulative Layout Shift) < 0.1
- [ ] Görseller WebP/AVIF formatında ve lazy loading ile yüklenir
- [ ] Next.js Image optimizasyonu kullanılır
- [ ] CSS ve JavaScript bundle boyutları minimize edilir
- [ ] Google PageSpeed Insights skoru mobilde 90+ olmalı

---

## Epic 13: Erişilebilirlik ve Responsive Tasarım

### US-13.1: Mobil Uyumluluk

**Kullanıcı Hikayesi:**
Bir mobil kullanıcı olarak, siteyi telefonumdan sorunsuz kullanmak istiyorum; böylece masaüstü bilgisayara ihtiyaç duymadan kurye hizmeti talep edebilirim.

**Kabul Kriterleri:**
- [ ] Tüm sayfalar 320px - 1920px arası ekran boyutlarına uyum sağlar
- [ ] Dokunmatik hedefler minimum 44x44px boyutundadır
- [ ] Mobilde yatay scroll oluşmaz
- [ ] Form alanları mobilde kolay kullanılabilir
- [ ] Görseller ekran boyutuna göre ölçeklenir
- [ ] Mobilde özel CTA yerleşimi uygulanır (sticky bottom bar)

---

### US-13.2: Temel Erişilebilirlik

**Kullanıcı Hikayesi:**
Engelli bir kullanıcı olarak, siteyi ekran okuyucu veya klavye ile kullanabilmek istiyorum; böylece kurye hizmetinden eşit şekilde faydalanabilirim.

**Kabul Kriterleri:**
- [ ] Tüm interaktif elementler klavye ile erişilebilir
- [ ] Görseller anlamlı alt text içerir
- [ ] Renk kontrastı WCAG AA standartlarını karşılar
- [ ] Focus durumları görsel olarak belirgindir
- [ ] ARIA etiketleri gerekli yerlerde kullanılır
- [ ] Sayfa dili `<html lang="tr">` olarak tanımlanır

---

## Önceliklendirme (MoSCoW)

### Must Have (Olmazsa Olmaz)
- US-1.1: Hero Section ve Ana CTA
- US-1.2: Hizmet Kartları Bölümü
- US-2.1, US-3.1, US-4.1, US-5.1, US-6.1: Tüm Hizmet Sayfaları
- US-8.1: Sabit WhatsApp CTA Widgetı
- US-8.2: Sayfa İçi WhatsApp CTA Butonları
- US-8.3: WhatsApp Mesaj Şablonları
- US-11.1: Header ve Navigasyon
- US-11.2: Footer
- US-12.1: On-Page SEO
- US-12.4: Performans ve Core Web Vitals
- US-13.1: Mobil Uyumluluk

### Should Have (Olması Gereken)
- US-1.3: Güven Unsurları Bölümü
- US-1.4: Hizmet Bölgeleri
- US-1.5: SSS Bölümü
- US-7.1: Blog Listeleme
- US-7.2: Blog Detay
- US-9.1: CTA Yerleşim Stratejisi
- US-9.2: Telefon CTA
- US-10.1: Müşteri Yorumları
- US-10.2: Rakamlarla Başarı
- US-12.2: Schema Markup
- US-12.3: Local SEO

### Could Have (Olsa İyi Olur)
- US-2.2: VIP Kurye Fiyatlandırma
- US-7.3: Blog CMS
- US-11.3: 404 Hata Sayfası
- US-13.2: Temel Erişilebilirlik

### Won't Have (Bu Fazda Yok)
- Online ödeme sistemi
- Kullanıcı hesap sistemi
- Gerçek zamanlı gönderi takibi
- Çoklu dil desteği

---

## Sprint Önerisi

### Sprint 1 (Temel Altyapı + Ana Sayfa)
- US-11.1, US-11.2 (Header, Footer)
- US-1.1, US-1.2 (Hero, Hizmet Kartları)
- US-8.1 (WhatsApp Widget)
- US-12.1 (SEO Altyapısı)

### Sprint 2 (Hizmet Sayfaları)
- US-2.1, US-3.1, US-4.1, US-5.1, US-6.1 (Tüm Hizmet Sayfaları)
- US-8.2, US-8.3 (Sayfa İçi CTA ve Mesaj Şablonları)
- US-9.1 (CTA Stratejisi)

### Sprint 3 (Güven + Blog + Polish)
- US-1.3, US-1.4, US-1.5 (Güven, Bölgeler, SSS)
- US-10.1, US-10.2 (Testimonials, İstatistikler)
- US-7.1, US-7.2, US-7.3 (Blog Sistemi)
- US-12.2, US-12.3 (Schema, Local SEO)

### Sprint 4 (Optimizasyon + QA)
- US-12.4 (Core Web Vitals)
- US-13.1, US-13.2 (Responsive, Erişilebilirlik)
- US-9.2, US-2.2 (Telefon CTA, Fiyatlandırma)
- US-11.3 (404 Sayfası)
- Genel QA ve performans testleri
