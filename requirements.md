# VIP Motorlu Kurye - Proje Gereksinimleri Dokumani

**Proje:** VIP Motorlu Kurye Web Sitesi
**Versiyon:** 1.0
**Tarih:** 2026-03-17
**Hazirlayan:** Business Analyst

---

## 1. Proje Ozeti

VIP Motorlu Kurye, Istanbul merkezli profesyonel motorlu kurye hizmeti sunan bir firmadin. Bu proje, firmanin dijital varligini guclendirecek, musterilere hizli erisim saglayacak ve organik arama trafigini arttiracak modern bir web sitesi gelistirmeyi amaclamaktadir.

### 1.1 Proje Hedefleri
- Profesyonel ve guvenilir bir kurumsal web varligi olusturmak
- WhatsApp uzerinden aninda musteri iletisimi saglamak
- Google arama sonuclarinda ust siralarda yer almak (SEO)
- Istanbul ilce bazinda yerel arama gorunurlugunu maksimize etmek (Local SEO)
- Blog icerikleriyle organik trafik ve otorite olusturmak
- Mobil oncelikli, hizli ve erisilebilir bir deneyim sunmak

### 1.2 Hedef Kitle
- **Bireysel Musteriler:** Acil dokuman/paket gonderimi ihtiyaci olan kisiler
- **Kurumsal Musteriler:** Bankalar, hukuk burolari, muhasebe ofisleri, insaat firmalari, lojistik sirketleri, holdingler
- **E-ticaret Isletmeleri:** Ayni gun teslimat ihtiyaci olan online magazalar

### 1.3 Teknoloji Secimi
- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS
- **Deployment:** Vercel
- **CMS (Blog):** MDX veya Headless CMS (Contentlayer/Sanity)

---

## 2. Sayfa Gereksinimleri

### 2.1 Ana Sayfa (Homepage)

**URL:** `/`

**Amac:** Firmanin hizmetlerini one cikaran, guven veren ve aksiyona yonlendiren ana giris sayfasi.

**Icerik Bloklari:**
| Blok | Aciklama | Oncelik |
|------|----------|---------|
| Hero Section | Baslik, alt baslik, CTA butonu (WhatsApp + Telefon), arka plan gorseli/video | Yuksek |
| Hizmet Kartlari | Ana hizmet kategorileri (VIP Kurye, Standart Kurye, Kurumsal Kurye, Acil Kurye) | Yuksek |
| Neden Biz? | Avantajlar (7/24, Sigorta, Takip, Hiz) ikon kartlari | Yuksek |
| Hizmet Bolgeleri | Istanbul haritasi veya ilce listesi | Orta |
| Musterilerimiz / Referanslar | Kurumsal musteri logolari veya testimonial | Orta |
| CTA Banner | WhatsApp ile hemen siparis ver | Yuksek |
| SSS (FAQ) | Sik sorulan sorular - FAQ Schema ile | Orta |
| Footer | Iletisim, sosyal medya, hizli linkler, yasal bilgiler | Yuksek |

**Fonksiyonel Gereksinimler:**
- FR-HP-01: Hero section'da WhatsApp CTA butonu yer almali
- FR-HP-02: Hizmet kartlari ilgili hizmet sayfasina yonlendirmeli
- FR-HP-03: Telefon numarasi tiklanabilir (tel: protokolu) olmali
- FR-HP-04: Mobil gorunumde sticky WhatsApp butonu gorunmeli

### 2.2 Hakkimizda Sayfasi

**URL:** `/hakkimizda`

**Amac:** Firma hikayesi, degerler ve guven unsurlarini aktarma.

**Icerik Bloklari:**
- Firma hikayesi ve misyon/vizyon
- Rakamlarla biz (yillik teslimat, musteri sayisi, kurye sayisi)
- Ekip/filo tanitimi
- Sertifikalar ve belgeler
- CTA: Iletisim veya WhatsApp yonlendirme

### 2.3 Hizmetler Ana Sayfasi

**URL:** `/hizmetler`

**Amac:** Tum hizmet kategorilerinin listelendigi hub sayfa.

**Alt Hizmet Sayfalari:**

#### 2.3.1 VIP Kurye Hizmeti
**URL:** `/hizmetler/vip-kurye`
- Ozel tahsisli kurye tanimi
- 45-75 dakika icinde teslimat garantisi
- Kullanim senaryolari (hukuki evrak, onemli paket, acil dokuman)
- Fiyatlandirma bilgisi veya teklif al CTA
- FAQ bolumu

#### 2.3.2 Motorlu Kurye Hizmeti
**URL:** `/hizmetler/motorlu-kurye`
- Standart motorlu kurye hizmeti detaylari
- Teslimat sureleri ve bolgeleri
- Avantajlar
- FAQ bolumu

#### 2.3.3 Kurumsal Kurye Hizmeti
**URL:** `/hizmetler/kurumsal-kurye`
- Anlasmali kurye cozumleri
- Fatura ve raporlama
- Toplu gonderim avantajlari
- Referans musteriler
- FAQ bolumu

#### 2.3.4 Acil Kurye Hizmeti
**URL:** `/hizmetler/acil-kurye`
- 7/24 acil kurye erisilebilirligi
- Oncelikli teslimat sureci
- Kullanim alanlari
- FAQ bolumu

#### 2.3.5 Gun Ici Kurye Hizmeti
**URL:** `/hizmetler/gun-ici-kurye`
- Ayni gun teslimat detaylari
- Siparis kesme saatleri
- Bolgesel sureleri
- FAQ bolumu

#### 2.3.6 E-Ticaret Kurye Hizmeti
**URL:** `/hizmetler/e-ticaret-kurye`
- E-ticaret entegrasyon cozumleri
- Kapida odeme desteği
- Iade yonetimi
- FAQ bolumu

**Fonksiyonel Gereksinimler:**
- FR-HZ-01: Her hizmet sayfasinda WhatsApp CTA bulunmali
- FR-HZ-02: Her hizmet sayfasinda ilgili FAQ bolumu olmali (FAQ Schema)
- FR-HZ-03: Hizmet sayfalari arasi cross-linking yapilmali
- FR-HZ-04: Her sayfada breadcrumb navigasyon olmali

### 2.4 Hizmet Bolgeleri Sayfalari (Local SEO)

**URL Yapisi:** `/hizmet-bolgeleri/[ilce-adi]`

**Amac:** Istanbul ilce bazinda yerel arama gorunurlugu saglamak.

**Kapsam:** Istanbul'un tum ilcelerini kapsayan sayfa seti (39 ilce).

**Ornek Sayfalar:**
- `/hizmet-bolgeleri/besiktas` - Besiktas Motorlu Kurye
- `/hizmet-bolgeleri/kadikoy` - Kadikoy Motorlu Kurye
- `/hizmet-bolgeleri/sisli` - Sisli Motorlu Kurye
- `/hizmet-bolgeleri/uskudar` - Uskudar Motorlu Kurye
- `/hizmet-bolgeleri/bakirkoy` - Bakirkoy Motorlu Kurye
- ... (tum 39 ilce)

**Her Ilce Sayfasi Icerigi:**
- Ilceye ozel baslik ve meta aciklama
- Ilcede sunulan hizmetler ozeti
- Teslimat sureleri (yaklasik)
- Ilceye ozel referanslar veya bilgiler
- Google Maps embed (opsiyonel)
- WhatsApp CTA
- Yakin ilcelere ic linkler
- FAQ bolumu (ilceye ozel)

**Fonksiyonel Gereksinimler:**
- FR-LB-01: Ilce sayfalari dinamik olarak template'ten uretilmeli (SSG)
- FR-LB-02: Her ilce sayfasi benzersiz meta title ve description icermeli
- FR-LB-03: Ilceler arasi cross-linking yapilmali (yakin ilceler)
- FR-LB-04: Her ilce sayfasinda LocalBusiness Schema bulunmali
- FR-LB-05: Breadcrumb navigasyon olmali

### 2.5 Blog Sayfasi

**URL:** `/blog`
**Yazi URL:** `/blog/[slug]`

**Amac:** Organik trafik, otorite olusturma ve SEO guclendirme.

**Icerik Kategorileri:**
- Kurye Sektoru Haberleri
- Istanbul Ulasim ve Trafik
- Lojistik Ipuclari
- Firma Haberleri
- E-ticaret ve Kargo Rehberleri

**Blog Listesi Sayfasi:**
- Yazi kartlari (gorsel, baslik, ozet, tarih, kategori)
- Kategori filtreleme
- Sayfalama (pagination)
- Arama fonksiyonu (opsiyonel)

**Blog Detay Sayfasi:**
- Baslik, yazar, tarih, kategori
- Icerik alani (MDX destegi: gorsel, video, tablo, kod)
- Iliskili yazilar (related posts)
- Sosyal medya paylasim butonlari
- CTA banner (WhatsApp veya hizmet sayfasina yonlendirme)
- Breadcrumb navigasyon

**Fonksiyonel Gereksinimler:**
- FR-BL-01: Blog yazilari MDX veya Headless CMS uzerinden yonetilmeli
- FR-BL-02: Her blog yazisinda Article Schema bulunmali
- FR-BL-03: Blog sayfalari SSG ile olusturulmali (build time)
- FR-BL-04: Resim optimizasyonu (Next.js Image component)
- FR-BL-05: RSS feed desteği olmali
- FR-BL-06: Kategori bazli filtreleme calismali
- FR-BL-07: Sosyal medya OG meta taglari olmali

### 2.6 Iletisim Sayfasi

**URL:** `/iletisim`

**Icerik:**
- Iletisim formu (Ad, E-posta, Telefon, Mesaj)
- Firma adresi ve Google Maps embed
- Telefon numaralari (tiklanabilir)
- E-posta adresi
- WhatsApp direkt iletisim butonu
- Calisma saatleri

**Fonksiyonel Gereksinimler:**
- FR-IL-01: Form validasyonu (client-side + server-side)
- FR-IL-02: Form gonderimi e-posta bildirimi tetiklemeli
- FR-IL-03: Spam koruması (honeypot veya reCAPTCHA)
- FR-IL-04: Form basarili gonderim mesaji gostermeli
- FR-IL-05: Google Maps embed responsive olmali

### 2.7 SSS (Sikca Sorulan Sorular) Sayfasi

**URL:** `/sss`

**Icerik:**
- Kategorize edilmis SSS (Genel, Fiyat, Teslimat, Kurumsal)
- Accordion/collapse yapisi
- FAQ Schema markup

### 2.8 Yasal Sayfalar

- `/gizlilik-politikasi` - KVKK ve gizlilik politikasi
- `/kullanim-sartlari` - Kullanim kosullari
- `/cerez-politikasi` - Cerez politikasi

---

## 3. WhatsApp Entegrasyon Gereksinimleri

### 3.1 WhatsApp Web API Entegrasyonu

**Anahtar Gereksinimler:**

| ID | Gereksinim | Oncelik |
|----|-----------|---------|
| WA-01 | Floating WhatsApp butonu tum sayfalarda gorunmeli | Yuksek |
| WA-02 | Buton mobilde sag alt kosede sabit (sticky) olmali | Yuksek |
| WA-03 | Desktop'ta hover ile tooltip gostermeli | Dusuk |
| WA-04 | Tiklamada `https://wa.me/90XXXXXXXXXX?text=...` formatinda acilmali | Yuksek |
| WA-05 | Sayfa bazinda on tanimli mesaj sablonu degismeli | Orta |
| WA-06 | CTA butonlari da WhatsApp linkine yonlendirmeli | Yuksek |
| WA-07 | WhatsApp tiklamalari analytics ile takip edilmeli | Orta |

### 3.2 Sayfa Bazinda WhatsApp Mesaj Sablonlari

```
Ana Sayfa: "Merhaba, kurye hizmeti hakkinda bilgi almak istiyorum."
VIP Kurye: "Merhaba, VIP kurye hizmeti hakkinda bilgi almak istiyorum."
Acil Kurye: "Merhaba, acil kurye gondermek istiyorum."
Ilce Sayfalari: "Merhaba, [IlceAdi] bolgesinde kurye hizmeti almak istiyorum."
Blog: "Merhaba, kurye hizmetleriniz hakkinda bilgi almak istiyorum."
```

### 3.3 WhatsApp Butonu Teknik Detaylar
- Animasyonlu giris (sayfa yuklenince 2-3 saniye sonra gorunmeli)
- Pulse/bounce animasyonu ile dikkat cekmeli
- Z-index diger elementlerin ustunde olmali
- Cookie banner veya diger overlay'ler ile cakismamali
- Accessibility: aria-label ile tanimlanmali
- Lazy load ile performans etkisi minimize edilmeli

---

## 4. SEO Gereksinimleri

### 4.1 Teknik SEO

| ID | Gereksinim | Detay |
|----|-----------|-------|
| SEO-01 | SSR/SSG | Tum sayfalar server-side rendered veya static generated olmali |
| SEO-02 | Meta Tags | Her sayfada benzersiz title, description, canonical URL |
| SEO-03 | Open Graph | OG title, description, image tum sayfalarda |
| SEO-04 | Twitter Cards | summary_large_image formati |
| SEO-05 | Sitemap | Otomatik XML sitemap (`/sitemap.xml`) |
| SEO-06 | Robots.txt | `/robots.txt` dosyasi |
| SEO-07 | Canonical URL | Her sayfada canonical tag |
| SEO-08 | Hreflang | Gerekirse (tek dil ise gerekmez) |
| SEO-09 | 404 Sayfasi | Ozel 404 sayfasi ile yonlendirme |
| SEO-10 | Redirect | 301 redirect yonetimi |
| SEO-11 | URL Yapisi | Temiz, Turkce karakter uyumlu, kucuk harf slug'lar |
| SEO-12 | Sayfa Hizi | Core Web Vitals optimizasyonu (LCP < 2.5s, FID < 100ms, CLS < 0.1) |
| SEO-13 | Mobile First | Mobil oncelikli tasarim |
| SEO-14 | HTTPS | SSL sertifikasi zorunlu |
| SEO-15 | Image Alt | Tum gorsellerde alt text |
| SEO-16 | Heading Hierarchy | H1 > H2 > H3 dogru hiyerarsi |
| SEO-17 | Internal Linking | Sayfalar arasi stratejik ic linking |
| SEO-18 | Breadcrumb | Tum sayfalarda breadcrumb navigasyon |

### 4.2 On-Page SEO

**Meta Title Formati:**
```
Ana Sayfa: VIP Motorlu Kurye | Istanbul 7/24 Hizli ve Guvenli Kurye Hizmeti
Hizmet: [Hizmet Adi] | VIP Motorlu Kurye Istanbul
Ilce: [Ilce] Motorlu Kurye | 7/24 Hizli Teslimat | VIP Kurye
Blog: [Yazi Basligi] | VIP Motorlu Kurye Blog
```

**Meta Description:**
- Her sayfa icin benzersiz, 150-160 karakter
- Anahtar kelime icermeli
- CTA icermeli (Hemen arayin, WhatsApp'tan ulasin vb.)

### 4.3 Anahtar Kelime Stratejisi

**Ana Anahtar Kelimeler:**
- motorlu kurye
- motorlu kurye istanbul
- vip kurye
- acil kurye istanbul
- kurumsal kurye hizmeti
- moto kurye

**Uzun Kuyruk Anahtar Kelimeler:**
- istanbul motorlu kurye fiyatlari
- ayni gun kurye hizmeti istanbul
- 7/24 acil kurye
- [ilce] motorlu kurye
- vip kurye hizmeti nedir
- kurumsal kurye anlasma

---

## 5. Local SEO Gereksinimleri

### 5.1 Google Business Profile Entegrasyonu
- Google Business Profile olusturulmali/optimize edilmeli
- NAP (Name, Address, Phone) tutarliligi saglanmali
- Hizmet kategorileri dogru secilmeli
- Calisma saatleri guncellenmeli
- Fotograf ve gorsel eklenmeli
- Google Reviews yonetimi

### 5.2 Local SEO Sayfa Yapisi
- Her Istanbul ilcesi icin ayri landing page (`/hizmet-bolgeleri/[ilce]`)
- Ilce bazinda benzersiz icerik (duplicate content onleme)
- Yerel referanslar ve bilgiler
- Google Maps entegrasyonu
- Yerel anahtar kelimeler (orn: "Besiktas motorlu kurye", "Kadikoy acil kurye")

### 5.3 NAP Tutarliligi
```
Firma Adi: VIP Motorlu Kurye
Adres: [Tam adres, Istanbul]
Telefon: [Sabit numara]
GSM: [Mobil numara]
WhatsApp: [WhatsApp numarasi]
```
- NAP bilgileri tum sayfalarda footer'da tutarli olmali
- Structured data ile isaretlenmeli

### 5.4 Yerel Dizin Kayitlari (Off-Site)
- Google Business Profile
- Yandex Haritalar
- Bing Places
- Foursquare
- Yerel is dizinleri

---

## 6. Schema Markup Gereksinimleri

### 6.1 Zorunlu Schema Tipleri

#### 6.1.1 LocalBusiness Schema (Tum Sayfalar)
```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "VIP Motorlu Kurye",
  "image": "[logo-url]",
  "url": "[website-url]",
  "telephone": "+90XXXXXXXXXX",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "[Adres]",
    "addressLocality": "Istanbul",
    "addressRegion": "Istanbul",
    "postalCode": "[Posta Kodu]",
    "addressCountry": "TR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "[enlem]",
    "longitude": "[boylam]"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    "opens": "00:00",
    "closes": "23:59"
  },
  "priceRange": "$$",
  "areaServed": {
    "@type": "City",
    "name": "Istanbul"
  }
}
```

#### 6.1.2 Service Schema (Hizmet Sayfalari)
```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "VIP Kurye Hizmeti",
  "provider": { "@type": "LocalBusiness", "name": "VIP Motorlu Kurye" },
  "areaServed": { "@type": "City", "name": "Istanbul" },
  "description": "[Hizmet aciklamasi]"
}
```

#### 6.1.3 FAQ Schema (FAQ Iceren Sayfalar)
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "VIP kurye hizmeti nedir?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "VIP kurye, gonderinizin yalnizca size ozel tahsis edilen bir kurye tarafindan..."
      }
    }
  ]
}
```

#### 6.1.4 Article Schema (Blog Yazilari)
```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "[Yazi Basligi]",
  "author": { "@type": "Organization", "name": "VIP Motorlu Kurye" },
  "datePublished": "[tarih]",
  "dateModified": "[tarih]",
  "image": "[gorsel-url]",
  "publisher": {
    "@type": "Organization",
    "name": "VIP Motorlu Kurye",
    "logo": { "@type": "ImageObject", "url": "[logo-url]" }
  }
}
```

#### 6.1.5 BreadcrumbList Schema (Tum Sayfalar)
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": "[url]" },
    { "@type": "ListItem", "position": 2, "name": "[Sayfa]", "item": "[url]" }
  ]
}
```

#### 6.1.6 Organization Schema (Ana Sayfa)
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "VIP Motorlu Kurye",
  "url": "[website-url]",
  "logo": "[logo-url]",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+90XXXXXXXXXX",
    "contactType": "customer service",
    "availableLanguage": "Turkish"
  },
  "sameAs": [
    "[facebook-url]",
    "[instagram-url]",
    "[linkedin-url]"
  ]
}
```

### 6.2 Schema Uygulama Kurallari
- JSON-LD formati kullanilmali (Google'in tercih ettigi format)
- Her sayfada ilgili schema tipleri nest edilmeli
- Schema dogrulama araci ile test edilmeli (Google Rich Results Test)
- Schema'lar `<head>` icinde `<script type="application/ld+json">` ile eklenmeli

---

## 7. Blog Sistemi Gereksinimleri

### 7.1 Icerik Yonetimi
- MDX tabanli blog sistemi (dosya bazli) veya Headless CMS
- Yazar yonetimi
- Kategori ve etiket sistemi
- Taslak/Yayinda durum yonetimi
- Gorsel yukleme ve optimizasyon

### 7.2 Blog Sayfa Tipleri
- Blog listesi sayfasi (`/blog`)
- Blog detay sayfasi (`/blog/[slug]`)
- Kategori sayfasi (`/blog/kategori/[kategori]`) - opsiyonel

### 7.3 Blog SEO
- Her yazida benzersiz meta title ve description
- Article Schema markup
- OG ve Twitter Card meta taglari
- Canonical URL
- Yapilandirilmis baslik hiyerarsisi
- Gorsel alt text ve optimizasyon
- Internal linking stratejisi
- RSS feed

### 7.4 Blog Ozellikleri
- Okuma suresi hesaplama
- Iliskili yazilar (tag/kategori bazli)
- Sosyal medya paylasim butonlari
- Table of Contents (uzun yazilar icin)
- Kod blogu destegi (opsiyonel)
- Gorsel galeri destegi

---

## 8. Fonksiyonel Olmayan Gereksinimler (Non-Functional Requirements)

### 8.1 Performans
| Metrik | Hedef |
|--------|-------|
| Largest Contentful Paint (LCP) | < 2.5 saniye |
| First Input Delay (FID) | < 100ms |
| Cumulative Layout Shift (CLS) | < 0.1 |
| Time to First Byte (TTFB) | < 800ms |
| Lighthouse Performance Score | > 90 |
| Sayfa Boyutu | < 1MB (initial load) |

### 8.2 Erisilebilirlik (Accessibility)
- WCAG 2.1 AA uyumlulugu
- Klavye navigasyonu destegi
- Screen reader uyumlulugu
- Yeterli renk kontrasti (4.5:1 minimum)
- Alt text tum gorsellerde
- Focus indicator gorunurlugu
- Aria etiketleri

### 8.3 Tarayici Uyumlulugu
- Chrome (son 2 versiyon)
- Firefox (son 2 versiyon)
- Safari (son 2 versiyon)
- Edge (son 2 versiyon)
- Mobil Safari (iOS)
- Chrome Android

### 8.4 Guvenlik
- HTTPS zorunlu (SSL/TLS)
- Content Security Policy (CSP) header'lari
- XSS koruması
- CSRF koruması (form gonderimlerinde)
- Rate limiting (form spam koruması)
- Guvenli HTTP header'lari (X-Frame-Options, X-Content-Type-Options vb.)

### 8.5 Olceklenebilirlik
- Vercel uzerinde otomatik olcekleme
- CDN ile statik asset dagilimi
- ISR (Incremental Static Regeneration) destegi blog icin

---

## 9. Analitik ve Izleme Gereksinimleri

### 9.1 Google Analytics 4 (GA4)
- Sayfa goruntulenme takibi
- WhatsApp tiklanma event'leri
- Telefon tiklanma event'leri
- Form gonderim event'leri
- Scroll derinligi takibi
- Hizmet sayfasi etkilesim takibi

### 9.2 Google Search Console
- Sitemap gonderimi
- Arama performansi izleme
- Index kapsami kontrolu
- Core Web Vitals izleme

### 9.3 Google Tag Manager
- Tum event'lerin GTM uzerinden yonetimi
- Custom event tanimlari
- WhatsApp conversion tracking

---

## 10. Site Haritasi ve Navigasyon

### 10.1 Ana Navigasyon (Header)
```
Ana Sayfa
Hakkimizda
Hizmetler (Dropdown)
  ├── VIP Kurye
  ├── Motorlu Kurye
  ├── Kurumsal Kurye
  ├── Acil Kurye
  ├── Gun Ici Kurye
  └── E-Ticaret Kurye
Hizmet Bolgeleri
Blog
Iletisim
[WhatsApp Butonu] [Telefon Butonu]
```

### 10.2 Footer Navigasyon
```
Kurumsal          | Hizmetler         | Hizmet Bolgeleri    | Iletisim
Hakkimizda        | VIP Kurye         | Besiktas            | Adres
Referanslarimiz   | Motorlu Kurye     | Kadikoy             | Telefon
Blog              | Kurumsal Kurye    | Sisli               | WhatsApp
SSS               | Acil Kurye        | Uskudar             | E-posta
Kariyer           | Gun Ici Kurye     | Bakirkoy            | Calisma Saatleri
                  | E-Ticaret Kurye   | Tum Ilceler...      |

Gizlilik Politikasi | Kullanim Sartlari | Cerez Politikasi
```

---

## 11. Responsive Tasarim Gereksinimleri

### 11.1 Breakpoint'ler
| Cihaz | Breakpoint |
|-------|-----------|
| Mobil | 0 - 639px |
| Tablet | 640px - 1023px |
| Desktop | 1024px - 1279px |
| Genis Desktop | 1280px+ |

### 11.2 Mobil Ozel Gereksinimler
- Sticky header (scroll'da kuculmeli)
- Hamburger menu
- Sticky WhatsApp butonu (sag alt)
- Sticky telefon butonu (sol alt) - opsiyonel
- Touch-friendly buton boyutlari (min 44x44px)
- Swipe destegi (gorsel karuseller icin)

---

## 12. Kabul Kriterleri Ozeti

### 12.1 Genel Kabul Kriterleri
- [ ] Tum sayfalar responsive ve mobil uyumlu
- [ ] Lighthouse Performance skoru > 90
- [ ] Lighthouse SEO skoru > 95
- [ ] Lighthouse Accessibility skoru > 90
- [ ] Tum schema markup'lar Google Rich Results Test'ten gecer
- [ ] WhatsApp entegrasyonu tum sayfalarda calisir
- [ ] Blog sistemi yazi ekleme/duzenleme destekler
- [ ] Sitemap ve robots.txt dogru calısir
- [ ] SSL sertifikasi aktif
- [ ] 39 ilce sayfasi olusturulmus ve benzersiz icerikli
- [ ] Google Analytics ve Search Console entegrasyonu tamam
- [ ] Core Web Vitals hedefleri karsilanir
- [ ] Cross-browser testler basarili
- [ ] Form validasyonu ve gonderimi calisir
- [ ] 404 sayfasi ozel tasarimli

---

## 13. Proje Disinda Kalan Konular (Out of Scope)

- Mobil uygulama gelistirme
- Odeme sistemi entegrasyonu
- Musteri paneli / siparis takip sistemi
- Coklu dil destegi (sadece Turkce)
- Canli destek (chatbot) entegrasyonu (ilk versiyon icin)
- Kurye takip sistemi (GPS)

---

## 14. Riskler ve Bagimliliklar

### 14.1 Riskler
| Risk | Etki | Olasi Cozum |
|------|------|-------------|
| Ilce sayfalari icin benzersiz icerik uretimi | SEO cezasi (duplicate content) | Ilceye ozel detaylar ve NLP bazli icerik cesitlendirme |
| WhatsApp API degisiklikleri | Entegrasyon bozulması | wa.me URL yapisi standart, dusuk risk |
| Core Web Vitals hedeflerini karsilayamama | SEO siralamasinda dusus | Gorsel optimizasyon, lazy loading, minimal JS |
| Blog icerik uretim surekliligi | Organik trafik hedeflerinin karsilanmamasi | Icerik takvimi ve sablon olusturma |

### 14.2 Bagimliliklar
- Firma logosu ve gorsel materyaller
- Firma iletisim bilgileri (NAP)
- WhatsApp is numarasi
- Hizmet fiyatlari veya fiyat politikasi
- Referans musteri bilgileri ve izinleri
- Google Business Profile erisim bilgileri
- Domain ve hosting (Vercel) hesaplari
- SSL sertifikasi

---

*Bu dokuman, projenin gelistirme surecinde referans noktasi olarak kullanilacaktir. Gereksinimler, paydas geri bildirimleri dogrultusunda guncellenebilir.*
