# Code Review - VIP Motorlu Kurye Web Sitesi

**Tarih:** 2026-03-17
**Reviewer:** Team Leader
**Proje:** Istanbul VIP Motorlu Kurye - Next.js Web Sitesi
**Teknolojiler:** Next.js 16.1.7, React 19, TypeScript, Tailwind CSS 4, Lucide Icons

---

## Genel Degerlendirme

| Kategori | Durum | Puan |
|----------|-------|------|
| Kod Kalitesi | Duzeltme Gerekli | 7/10 |
| SEO Implementasyonu | Iyi | 8/10 |
| Schema Markup | Iyi | 8/10 |
| WhatsApp Entegrasyonu | Iyi | 8.5/10 |
| Mobil Uyumluluk | Iyi | 8/10 |
| Performans | Iyi | 8/10 |
| Guvenlik | Duzeltme Gerekli | 6.5/10 |
| Erisilebilirlik | Kabul Edilebilir | 7/10 |
| **Genel** | **Duzeltme Gerekli** | **7.5/10** |

---

## KRITIK - Build Hatasi (BLOKLEYICI)

### K1. TypeScript Build Hatasi - `Service` tipi uyumsuzlugu
- **Dosya:** `src/types/index.ts` + `src/data/services.ts`
- **Oncelik:** KRITIK (Build basarisiz)
- **Aciklama:** `Service` interface'inde `seoTitle`, `seoDescription`, `contentSections` alanlari zorunlu olarak tanimlanmis, ancak `src/data/services.ts` dosyasinda bu alanlar saglanmamis. Proje `npm run build` ile derlenemiyor.
- **Cozum:** Ya `services.ts` dosyasina eksik alanlar eklenmeli, ya da `types/index.ts` dosyasinda bu alanlar opsiyonel (`?`) yapilmali.

---

## 1. Kod Kalitesi ve TypeScript Best Practices

### 1.1 Olumlu Bulgular
- Proje yapisi temiz ve iyi organize edilmis: `components/`, `data/`, `lib/`, `types/` ayrimli
- Component mimarisi mantikli: `layout/`, `sections/`, `shared/`, `ui/`, `seo/` alt kategorileri
- TypeScript strict mode aktif (`tsconfig.json`)
- Path alias (`@/*`) dogru sekilde kullanilmis
- Tailwind CSS 4 ile modern CSS yaklasimi uygulanmis
- `as const` ile sabit degerler immutable yapilmis (constants.ts)
- Component props icin interface tanimlari mevcut

### 1.2 Sorunlar ve Oneriler

#### S1. Non-null assertion (`!`) kullanimi (ORTA)
- **Dosyalar:** `src/app/vip-kurye/page.tsx:6`, `src/app/acil-kurye/page.tsx:6`, `src/app/gece-kurye/page.tsx:6`, `src/app/moto-kurye/page.tsx:6`, `src/app/sehirler-arasi-kurye/page.tsx:6`
- **Sorun:** `services.find((s) => s.slug === 'vip-kurye')!` seklinde non-null assertion kullanilmis. Eger slug yanlis yazilirsa runtime'da sessizce hata olusur.
- **Oneri:** Guard clause eklenip `notFound()` cagirilmali veya ayriltilmis bir `getServiceBySlug` helper fonksiyonu olusturulmali.

#### S2. `Button` componenti kullanilmamis (DUSUK)
- **Dosya:** `src/components/ui/Button.tsx`
- **Sorun:** Bu component tanimlanmis ancak projede hicbir yerde kullanilmamis. Dead code.
- **Oneri:** Kullanilmiyorsa kaldirilmali veya ilgili yerlerde kullanilmali.

#### S3. Blog icerik rendering'i fragile (ORTA)
- **Dosya:** `src/app/blog/[slug]/page.tsx:88-106`
- **Sorun:** Blog icerik parse islemi `split('\n\n')` ve `startsWith` kontrolleri ile yapilmis. Bu yaklasim kirilgan ve Markdown'un daha karmasik yapilarini desteklemez (nested listeler, bold/italic, linkler vb.). `**bold**` metinler duzgun render edilmiyor.
- **Oneri:** `react-markdown` veya `next-mdx-remote` gibi bir Markdown kutuphanesi kullanilmali.

#### S4. Hardcoded inline veriler (DUSUK)
- **Dosya:** `src/components/sections/HeroSection.tsx:31-36`
- **Sorun:** Hero section'daki istatistikler inline olarak tanimlanmis. `StatsSection` ile benzer veriler tekrarlanmis.
- **Oneri:** Ortak bir veri kaynagindan cekilmeli.

---

## 2. SEO Implementasyonu

### 2.1 Olumlu Bulgular
- `metadataBase` dogru sekilde `layout.tsx` icinde tanimlanmis
- Her sayfa icin `generatePageMetadata()` ile metadata olusturuluyor
- Canonical URL'ler `alternates.canonical` ile dogru belirlenmis
- OpenGraph (og:title, og:description, og:url, og:image, og:siteName, og:locale) tam
- Twitter Cards (`summary_large_image`) dogru yapilmis
- `robots.ts` dosyasi ile robots.txt olusturuluyor
- `sitemap.ts` ile dinamik sitemap.xml olusturuluyor (blog postlari dahil)
- `lang="tr"` HTML attribute'u dogru
- Title template pattern (`%s | VIP Motorlu Kurye`) kullanilmis
- `next/font/google` ile Inter fontu `display: 'swap'` ile yukleniyor (CLS onlemi)

### 2.2 Sorunlar ve Oneriler

#### S5. OG Image dosyalari eksik (ORTA)
- **Dosya:** `src/lib/metadata.ts:15`, `public/` dizini
- **Sorun:** `ogImage` default degeri `/images/og/default.jpg` olarak belirtilmis, ancak `public/` dizininde hicbir image dosyasi yok. Tum OG image'lar ve blog post image'lari eksik.
- **Oneri:** OG image dosyalari olusturulmali veya Next.js OG Image Generation (`opengraph-image.tsx`) kullanilmali.

#### S6. Sitemap'te `lastModified: new Date()` (DUSUK)
- **Dosya:** `src/app/sitemap.ts:9-16`
- **Sorun:** Statik sayfalar icin `lastModified` her build'de guncel tarihe ayarlaniyor. Bu, arama motorlarina yanlis sinyal gonderir.
- **Oneri:** Sabit tarihler veya git commit tarihi kullanilmali.

#### S7. Ana sayfa metadata'sinda canonical URL eksik (DUSUK)
- **Dosya:** `src/app/layout.tsx:14-31`
- **Sorun:** Root layout'ta genel metadata tanimlanmis ancak `alternates.canonical` belirtilmemis. Ana sayfa icin `page.tsx`'te de ayri metadata export edilmemis.
- **Oneri:** Ana sayfa icin `page.tsx`'te canonical URL iceren metadata export edilmeli.

---

## 3. Schema Markup Gecerliligi

### 3.1 Olumlu Bulgular
- **LocalBusiness** schema tum sayfalarda (`layout.tsx` icinde) dogru uygulandi
  - `@id`, address, geo, openingHours, priceRange, sameAs, areaServed mevcut
- **FAQPage** schema her SSS bolumleri icin otomatik olusuyor (`FAQSchema` component)
- **Service** schema hizmet sayfalarinda dogru kullaniliyor
- **BreadcrumbList** schema hizmet ve blog sayfalarinda mevcut
- **Article** schema blog detay sayfalarinda mevcut
- `JsonLd` component reusable ve temiz yazilmis

### 3.2 Sorunlar ve Oneriler

#### S8. LocalBusiness schema'da `serviceType` standart degil (DUSUK)
- **Dosya:** `src/lib/schema.ts:36`
- **Sorun:** `serviceType: 'Motorlu Kurye Hizmeti'` Schema.org standartlarinda tanimli bir deger degil. `additionalType` veya `hasOfferCatalog` kullanilmali.
- **Oneri:** Schema.org'un `CourierService` veya benzer standart tipini kullanmayi degerlendir.

#### S9. Article schema'da `dateModified` eksik (DUSUK)
- **Dosya:** `src/lib/schema.ts:84-108`
- **Sorun:** Article schema'da `datePublished` var ama `dateModified` eksik. Google bunu rich result icin onerir.
- **Oneri:** `dateModified` alani eklenmeli.

---

## 4. WhatsApp Entegrasyonu

### 4.1 Olumlu Bulgular
- **WhatsApp FAB** (Floating Action Button) dogru implementasyon: scroll bazli gorunurluk, animasyon
- **Sayfa bazli WhatsApp mesajlari** (`WHATSAPP_MESSAGES` objesi) - her hizmet icin ozel mesaj
- `wa.me` linki ile universal WhatsApp baglantisi
- `encodeURIComponent` ile mesaj URL encoding dogru yapilmis
- `target="_blank"` + `rel="noopener noreferrer"` guvenlik onlemi mevcut
- Floating button'da `aria-label` erisilebilirlik destegi
- `{ passive: true }` ile scroll event listener performans optimizasyonu
- WhatsApp numarasi merkezi config'den cekilmis

### 4.2 Sorunlar ve Oneriler

#### S10. WhatsApp numarasi placeholder (ORTA)
- **Dosya:** `src/lib/constants.ts:5`
- **Sorun:** `whatsappNumber: '905XXXXXXXXX'` placeholder. Production'da gercek numara ile degistirilmeli.
- **Not:** Bu `.env.local` dosyasinda da (`NEXT_PUBLIC_WHATSAPP_NUMBER=905XXXXXXXXX`) placeholder, ancak constants dosyasi `.env` degerini kullanmiyor.

#### S11. WhatsApp numarasi environment variable'dan okunmuyor (ORTA)
- **Dosya:** `src/lib/constants.ts`
- **Sorun:** `NEXT_PUBLIC_WHATSAPP_NUMBER` env variable tanimlanmis ama `constants.ts` dosyasinda kullanilmiyor. Hardcoded deger kullaniliyor.
- **Oneri:** `whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '905XXXXXXXXX'` seklinde olmali.

---

## 5. Mobil Uyumluluk ve Responsive Tasarim

### 5.1 Olumlu Bulgular
- Tailwind CSS responsive breakpoints dogru kullanilmis (`sm:`, `md:`, `lg:`)
- Mobile-first yaklasim uygulanmis
- MobileMenu component'i hamburger menu ile mobil navigasyon sagliyor
- Flex-wrap ve grid layout'lar responsive
- WhatsApp FAB mobilde sadece icon, masaustunde text gosteriyor
- Touch-friendly padding ve spacing degerler uygun (min 44px touch targets: py-4, py-3)
- Header sticky pozisyon ile mobilde her zaman erisilebilir

### 5.2 Sorunlar ve Oneriler

#### S12. MobileMenu body scroll kilidi yok (ORTA)
- **Dosya:** `src/components/layout/MobileMenu.tsx`
- **Sorun:** Mobil menu acikken sayfa arka planda scroll edilebilir. Bu kotu kullanici deneyimi yaratir.
- **Oneri:** Menu acikken `document.body.style.overflow = 'hidden'` eklenmeli.

#### S13. MobileMenu'de ESC ile kapatma yok (DUSUK)
- **Dosya:** `src/components/layout/MobileMenu.tsx`
- **Sorun:** Klavyeden ESC tusu ile menu kapanmiyor.
- **Oneri:** `useEffect` ile `keydown` event listener eklenmeli.

#### S14. MobileMenu overlay/backdrop eksik (DUSUK)
- **Dosya:** `src/components/layout/MobileMenu.tsx`
- **Sorun:** Menu acikken arka planda karanlik bir overlay yok. Kullanici menunun sinirlarini anlamakta zorlanabilir.
- **Oneri:** Semi-transparent backdrop eklenmeli.

---

## 6. Performans (Lighthouse Tahmini)

### 6.1 Olumlu Bulgular
- `next.config.ts` image optimizasyonu: WebP/AVIF format destegi
- Font: `display: 'swap'` (FOUT yerine FOIT engellenmis)
- Google Maps lazy loading: IntersectionObserver ile sadece gorunur olunca yukleniyor
- StatCounter IntersectionObserver ile viewport'a girince tetikleniyor
- Static sayfalar: `generateStaticParams` ile build-time olusturma (blog)
- Cache-Control header'lari: images ve fonts icin `max-age=31536000, immutable`
- `compress: true` Next.js config'de aktif
- Minimal dependency: sadece `lucide-react`, `next`, `react`, `react-dom`
- `'use client'` sadece gerekli componentlerde (MobileMenu, WhatsAppFAB, StatsSection, GoogleMapSection, Accordion)

### 6.2 Sorunlar ve Oneriler

#### S15. Image dosyalari eksik, `next/image` kullanilmamis (YUKSEK)
- **Dosyalar:** Tum proje geneli
- **Sorun:** `public/` dizininde hicbir image dosyasi yok. Projede `next/image` component'i hic kullanilmamis. Blog post'lar image path'leri iceriyor ama dosyalar mevcut degil.
- **Oneri:** Image dosyalari eklenmeli ve `next/image` ile optimize edilmeli. Bu, Lighthouse Performance skorunu onemli olcude etkiler.

#### S16. Google Maps iframe her zaman yukleniyor (DUSUK)
- **Dosya:** `src/components/sections/GoogleMapSection.tsx:35`
- **Sorun:** Maps iframe yuklendikten sonra surekli aktif kaliyor. Bunun performans etkisi dusuk olmakla birlikte, kullanilmadiginda iframe kaynagi gereksiz.

---

## 7. Guvenlik

### 7.1 Olumlu Bulgular
- `rel="noopener noreferrer"` external link'lerde mevcut
- `.env.local` dosyasi `.gitignore`'a eklenmis
- `dangerouslySetInnerHTML` sadece `JSON.stringify` ile kullaniliyor (JsonLd)
- Kullanici input'u dogrudan HTML'e yazilmiyor
- Framework guvenlik default'lari: React XSS korumalari aktif

### 7.2 Sorunlar ve Oneriler

#### S17. `dangerouslySetInnerHTML` XSS riski (YUKSEK)
- **Dosya:** `src/components/seo/JsonLd.tsx:9`
- **Sorun:** `JSON.stringify(data)` ile `dangerouslySetInnerHTML` kullaniliyor. Eger `data` icerisinde kullanici tarafindan kontrol edilebilen bir deger varsa (ornegin blog icerik), `</script>` tag'i enjekte edilebilir.
- **Oneri:** JSON-LD ciktisinda `</` karakter sirasini escape etmek gerekir:
  ```typescript
  JSON.stringify(data).replace(/</g, '\\u003c')
  ```
  Bu, `</script>` tag injection'i onler.

#### S18. Security header'lari eksik (ORTA)
- **Dosya:** `next.config.ts`
- **Sorun:** `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` gibi guvenlik header'lari tanimlanmamis.
- **Oneri:** `next.config.ts` headers fonksiyonuna guvenlik header'lari eklenmeli:
  - `X-Frame-Options: DENY`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`

#### S19. Google Maps API key `.env.local`'de placeholder (DUSUK)
- **Dosya:** `.env.local`
- **Sorun:** `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key_here` placeholder olarak birakilmis ama hiçbir yerde kullanilmiyor. Maps embed dogrudan URL ile calisiyor - bu durumda env variable gereksiz.

---

## 8. Erisilebilirlik (a11y)

### 8.1 Olumlu Bulgular
- Skip-to-content linki `layout.tsx`'te mevcut (`Icerige Atla`)
- `aria-label` WhatsApp FAB'ta ve MobileMenu butonunda mevcut
- `aria-expanded` Accordion component'inde dogru kullanilmis
- Semantic HTML: `header`, `main`, `footer`, `nav`, `section`, `article` kullanilmis
- Color contrast: Primary (#1A1A1A) ve accent (#FFD60A) yeterli kontrast sagliyor

### 8.2 Sorunlar ve Oneriler

#### S20. Header dropdown menu'de keyboard navigasyonu eksik (ORTA)
- **Dosya:** `src/components/layout/Header.tsx:37-54`
- **Sorun:** Desktop "Hizmetler" dropdown menu'su `group-hover` ile calisiyor. Klavye ile erisimde menu acilmiyor ve icerige ulasilamiyor.
- **Oneri:** `onFocus`/`onBlur` veya `aria-expanded` ile klavye destegi eklenmeli.

#### S21. PhoneButton'da dark background kontrast sorunu (DUSUK)
- **Dosya:** `src/components/shared/PhoneButton.tsx:19`
- **Sorun:** PhoneButton `text-primary` (koyu renk) kullanir ancak CTA section gibi koyu arka plana sahip alanlarda da ayni style uygulanir. Kontrast yetersiz olabilir.
- **Oneri:** Dark mode veya koyu arka plan icin `variant` prop'u eklenmeli.

#### S22. Google Maps iframe `title` iyilestirmesi (DUSUK)
- **Dosya:** `src/components/sections/GoogleMapSection.tsx:42`
- **Sorun:** Iframe `title` mevcut ("VIP Motorlu Kurye Konum") - bu olumlu. Ancak daha aciklayici olabilir.

---

## 9. Diger Bulgular

#### S23. `public/` dizini bos (YUKSEK)
- **Sorun:** Projede hicbir statik asset (favicon, images, manifest.json, icons) yok. Bu, production deployment icin buyuk eksiklik.
- **Oneri:** Favicon, apple-touch-icon, OG images, service images, ve manifest.json eklenmeli.

#### S24. ESLint yapilandirmasi eksik (ORTA)
- **Sorun:** `package.json`'da `lint` script'i var ama ESLint config dosyasi (`.eslintrc.json` veya `eslint.config.mjs`) gorunmuyor.

#### S25. Iletisim sayfasi eksik (DUSUK)
- **Sorun:** Footer'da "Hizli Linkler" altinda sadece Ana Sayfa ve Blog var. Iletisim sayfasi, Hakkimizda sayfasi gibi standart sayfalar eksik.

---

## Sonuc ve Karar

### KARAR: DUZELTME GEREKLI (Conditional Approval)

Proje genel olarak iyi bir mimari yapiya ve temiz kod tabanina sahiptir. Ancak asagidaki kritik ve yuksek oncelikli konularin duzeltilmesi gerekmektedir:

### Zorunlu Duzeltmeler (Must Fix - Build bloker):
1. **K1** - TypeScript build hatasi: `Service` type uyumsuzlugu (seoTitle, seoDescription, contentSections eksik)

### Yuksek Oncelikli Duzeltmeler (Should Fix - Production icin):
2. **S17** - `JsonLd` component'inde XSS onlemi (`</script>` injection)
3. **S15** - Image dosyalari ve `next/image` kullanimi
4. **S23** - `public/` dizinine favicon ve temel asset'ler eklenmesi
5. **S18** - Security header'lari eklenmesi

### Orta Oncelikli Oneriler (Nice to Have):
6. **S1** - Non-null assertion yerine guvenli pattern
7. **S5** - OG Image dosyalari
8. **S10/S11** - WhatsApp numarasi env variable entegrasyonu
9. **S12** - MobileMenu scroll kilidi
10. **S20** - Header dropdown keyboard erisilebilirlik
11. **S24** - ESLint yapilandirmasi

Build hatasi giderildikten ve yuksek oncelikli duzeltmeler yapildiktan sonra proje onaylanabilir.

---

*Review tamamlanma tarihi: 2026-03-17*
*Reviewer: Team Leader*
