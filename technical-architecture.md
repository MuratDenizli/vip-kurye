# VIP Motorlu Kurye - Teknik Mimari Dokumani

## 1. Teknoloji Stack

| Katman | Teknoloji | Versiyon | Gerekce |
|--------|-----------|----------|---------|
| Framework | Next.js | 15.x | App Router, SSG, Image Optimization, SEO |
| UI | React | 19.x | Component-based, genis ekosistem |
| Dil | TypeScript | 5.x | Tip guvenligi, gelistirici deneyimi |
| Styling | Tailwind CSS | 4.x | Utility-first, performans, purge destegiyle kucuk bundle |
| Animasyon | Framer Motion | 12.x | Scroll animasyonlari, sayfa gecisleri |
| Form | React Hook Form | 7.x | Performansli form yonetimi |
| Ikon | Lucide React | - | Tree-shakeable, hafif SVG ikonlar |
| Linting | ESLint + Prettier | - | Kod kalitesi ve tutarlilik |
| Paket Yoneticisi | pnpm | 9.x | Hizli, disk-verimli |
| Deployment | Vercel | - | Next.js icin optimize, Edge Network, analytics |

---

## 2. Klasor Yapisi (App Router)

```
vip-motorlu-kurye/
├── public/
│   ├── images/
│   │   ├── hero/                    # Hero section gorselleri
│   │   ├── services/                # Hizmet gorselleri
│   │   ├── icons/                   # Favicon, PWA ikonlari
│   │   └── og/                      # Open Graph gorselleri
│   ├── fonts/                       # Self-hosted fontlar
│   ├── robots.txt
│   └── sitemap.xml                  # Build sirasinda generate edilir
│
├── src/
│   ├── app/
│   │   ├── layout.tsx               # Root layout (metadata, fontlar, analytics)
│   │   ├── page.tsx                 # Ana Sayfa
│   │   ├── not-found.tsx            # 404 sayfasi
│   │   ├── error.tsx                # Error boundary
│   │   ├── loading.tsx              # Global loading state
│   │   ├── globals.css              # Tailwind directives + custom CSS
│   │   ├── sitemap.ts               # Dinamik sitemap olusturucu
│   │   ├── robots.ts                # Dinamik robots.txt
│   │   │
│   │   ├── vip-kurye/
│   │   │   └── page.tsx             # VIP Kurye hizmet sayfasi
│   │   │
│   │   ├── acil-kurye/
│   │   │   └── page.tsx             # Acil Kurye hizmet sayfasi
│   │   │
│   │   ├── gece-kurye/
│   │   │   └── page.tsx             # Gece Kurye hizmet sayfasi
│   │   │
│   │   ├── moto-kurye/
│   │   │   └── page.tsx             # Moto Kurye hizmet sayfasi
│   │   │
│   │   ├── sehirler-arasi-kurye/
│   │   │   └── page.tsx             # Sehirler Arasi Kurye hizmet sayfasi
│   │   │
│   │   ├── blog/
│   │   │   ├── page.tsx             # Blog listeleme sayfasi
│   │   │   └── [slug]/
│   │   │       └── page.tsx         # Blog detay sayfasi
│   │   │
│   │   └── iletisim/
│   │       └── page.tsx             # Iletisim sayfasi (opsiyonel)
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx           # Navbar + mobil menu
│   │   │   ├── Footer.tsx           # Footer + iletisim bilgileri
│   │   │   ├── MobileMenu.tsx       # Hamburger menu (mobil)
│   │   │   └── WhatsAppFAB.tsx      # Floating WhatsApp butonu
│   │   │
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx      # Hero banner + CTA
│   │   │   ├── ServicesGrid.tsx     # Hizmetler grid karti
│   │   │   ├── WhyUsSection.tsx     # Neden biz? bolumu
│   │   │   ├── TestimonialsSection.tsx  # Musteri yorumlari
│   │   │   ├── FAQSection.tsx       # Sikca Sorulan Sorular (accordion)
│   │   │   ├── CTASection.tsx       # Donusum odakli CTA bolumu
│   │   │   ├── StatsSection.tsx     # Istatistik sayaclari
│   │   │   └── GoogleMapSection.tsx # Google Maps embed
│   │   │
│   │   ├── ui/
│   │   │   ├── Button.tsx           # Genel buton componenti
│   │   │   ├── Card.tsx             # Kart componenti
│   │   │   ├── Accordion.tsx        # FAQ icin accordion
│   │   │   ├── Badge.tsx            # Etiket/badge
│   │   │   ├── Container.tsx        # Max-width wrapper
│   │   │   └── SectionHeading.tsx   # Bolum basligi
│   │   │
│   │   ├── seo/
│   │   │   ├── JsonLd.tsx           # Genel JSON-LD wrapper
│   │   │   ├── LocalBusinessSchema.tsx  # LocalBusiness schema
│   │   │   └── FAQSchema.tsx        # FAQ schema
│   │   │
│   │   └── shared/
│   │       ├── WhatsAppButton.tsx   # WhatsApp CTA butonu
│   │       ├── PhoneButton.tsx      # Telefon CTA butonu
│   │       └── ServiceCard.tsx      # Hizmet karti
│   │
│   ├── lib/
│   │   ├── constants.ts             # Sirket bilgileri, telefon, adres
│   │   ├── metadata.ts              # Sayfa bazli metadata factory
│   │   ├── schema.ts                # Schema markup olusturucular
│   │   └── utils.ts                 # Yardimci fonksiyonlar
│   │
│   ├── data/
│   │   ├── services.ts              # Hizmet verileri
│   │   ├── faq.ts                   # FAQ verileri
│   │   ├── testimonials.ts          # Musteri yorumlari
│   │   └── blog-posts.ts           # Blog yaziları (MDX veya statik)
│   │
│   ├── hooks/
│   │   ├── useMediaQuery.ts         # Responsive hook
│   │   └── useScrollPosition.ts     # Scroll pozisyonu hook
│   │
│   └── types/
│       └── index.ts                 # Ortak TypeScript tipleri
│
├── next.config.ts                   # Next.js konfigurasyonu
├── tailwind.config.ts               # Tailwind konfigurasyonu
├── tsconfig.json                    # TypeScript konfigurasyonu
├── package.json
├── pnpm-lock.yaml
├── .env.local                       # Ortam degiskenleri (Google Maps API key vb.)
├── .eslintrc.json
├── .prettierrc
└── .gitignore
```

---

## 3. Sayfa Routing (App Router)

### 3.1 Route Haritasi

| Route | Sayfa | Render Stratejisi | Oncelik |
|-------|-------|-------------------|---------|
| `/` | Ana Sayfa | SSG (Static) | Yuksek |
| `/vip-kurye` | VIP Kurye Hizmeti | SSG | Yuksek |
| `/acil-kurye` | Acil Kurye Hizmeti | SSG | Yuksek |
| `/gece-kurye` | Gece Kurye Hizmeti | SSG | Yuksek |
| `/moto-kurye` | Moto Kurye Hizmeti | SSG | Yuksek |
| `/sehirler-arasi-kurye` | Sehirler Arasi Kurye | SSG | Yuksek |
| `/blog` | Blog Listesi | SSG + ISR (3600s) | Orta |
| `/blog/[slug]` | Blog Detay | SSG + ISR (3600s) | Orta |
| `/iletisim` | Iletisim | SSG | Dusuk |

### 3.2 Render Stratejisi

- **Tum hizmet sayfalari**: `export const dynamic = 'force-static'` ile tamamen statik uretilir. Build zamaninda HTML olusturulur.
- **Blog sayfalari**: `generateStaticParams()` ile build zamaninda statik uretilir. ISR ile 1 saatte bir revalidate edilir.
- **404 sayfasi**: Ozel tasarimli, WhatsApp yonlendirmeli.

### 3.3 Root Layout Yapisi

```tsx
// src/app/layout.tsx
import { Inter } from 'next/font/google'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import WhatsAppFAB from '@/components/layout/WhatsAppFAB'
import { LocalBusinessSchema } from '@/components/seo/LocalBusinessSchema'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://vipmotorlukurye.com'),
  title: {
    default: 'VIP Motorlu Kurye | Istanbul Hizli Kurye Hizmeti',
    template: '%s | VIP Motorlu Kurye'
  },
  description: 'Istanbul ve cevre illerde 7/24 VIP motorlu kurye hizmeti...',
  openGraph: { ... },
  twitter: { ... },
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://vipmotorlukurye.com' }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className={inter.className}>
        <LocalBusinessSchema />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFAB />
      </body>
    </html>
  )
}
```

---

## 4. Component Mimarisi

### 4.1 Tasarim Ilkeleri

- **Server Components (varsayilan)**: Tum sayfalar ve data-fetching componentleri Server Component olarak calisir.
- **Client Components**: Sadece interaktivite gerektiren componentlerde `'use client'` kullanilir (mobil menu, accordion, animasyonlar).
- **Composition Pattern**: Buyuk sectionlar kucuk, tekrar kullanilabilir UI componentlerinden olusturulur.
- **Props-driven**: Hizmet sayfalari ortak bir `ServicePageTemplate` componenti uzerinden farkli props ile render edilir.

### 4.2 Hizmet Sayfasi Sablonu

```tsx
// Ortak hizmet sayfasi sablonu
interface ServicePageProps {
  title: string
  description: string
  features: Feature[]
  faqs: FAQ[]
  heroImage: string
  ctaText: string
  whatsappMessage: string
}

function ServicePageTemplate(props: ServicePageProps) {
  return (
    <>
      <ServiceHero {...props} />
      <ServiceFeatures features={props.features} />
      <WhyUsSection />
      <FAQSection faqs={props.faqs} />
      <CTASection ctaText={props.ctaText} whatsappMessage={props.whatsappMessage} />
      <GoogleMapSection />
    </>
  )
}
```

### 4.3 Client vs Server Component Ayirimi

| Component | Tip | Gerekce |
|-----------|-----|---------|
| Header (desktop nav) | Server | Statik icerik |
| MobileMenu | Client | useState, toggle interaktivite |
| HeroSection | Server | Statik gorsel + metin |
| FAQSection/Accordion | Client | Accordion toggle state |
| WhatsAppFAB | Client | Scroll pozisyonu dinleme |
| GoogleMapSection | Client | iframe lazy-load, IntersectionObserver |
| JsonLd / Schema | Server | Statik JSON-LD script injection |
| ServiceCard | Server | Statik kart |
| Button (WhatsApp link) | Server | Sadece <a> etiketi, state yok |

---

## 5. SEO Meta Tag Yapisi

### 5.1 Metadata Factory

```tsx
// src/lib/metadata.ts
import { Metadata } from 'next'
import { SITE_CONFIG } from './constants'

interface PageMetadataParams {
  title: string
  description: string
  path: string
  ogImage?: string
}

export function generatePageMetadata({
  title,
  description,
  path,
  ogImage = '/images/og/default.jpg'
}: PageMetadataParams): Metadata {
  const url = `${SITE_CONFIG.baseUrl}${path}`

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_CONFIG.name,
      locale: 'tr_TR',
      type: 'website',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  }
}
```

### 5.2 Sayfa Bazli Metadata Ornegi

```tsx
// src/app/vip-kurye/page.tsx
import { generatePageMetadata } from '@/lib/metadata'

export const metadata = generatePageMetadata({
  title: 'VIP Kurye Hizmeti',
  description: 'Istanbul VIP motorlu kurye hizmeti. Ozel ve oncelikli gonderileriniz icin 7/24 hizmetinizdeyiz.',
  path: '/vip-kurye',
})
```

### 5.3 Her Sayfa Icin Zorunlu Meta Tag Listesi

- `<title>` - Sayfa basligi (50-60 karakter)
- `<meta name="description">` - Sayfa aciklamasi (150-160 karakter)
- `<link rel="canonical">` - Kanonik URL
- `<meta property="og:title">` - Open Graph basligi
- `<meta property="og:description">` - Open Graph aciklamasi
- `<meta property="og:image">` - Open Graph gorseli (1200x630)
- `<meta property="og:url">` - Open Graph URL
- `<meta property="og:locale">` - `tr_TR`
- `<meta name="twitter:card">` - `summary_large_image`
- `<meta name="robots">` - `index, follow`
- `<html lang="tr">` - Dil etiketi

---

## 6. Schema Markup Implementasyonu

### 6.1 LocalBusiness Schema

```tsx
// src/components/seo/LocalBusinessSchema.tsx
import { SITE_CONFIG } from '@/lib/constants'

export function LocalBusinessSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_CONFIG.baseUrl}/#organization`,
    name: 'VIP Motorlu Kurye',
    description: 'Istanbul ve cevre illerde profesyonel motorlu kurye hizmeti',
    url: SITE_CONFIG.baseUrl,
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: 'Istanbul',
      addressRegion: 'Istanbul',
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: 'TR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE_CONFIG.coordinates.lat,
      longitude: SITE_CONFIG.coordinates.lng,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday', 'Tuesday', 'Wednesday', 'Thursday',
        'Friday', 'Saturday', 'Sunday'
      ],
      opens: '00:00',
      closes: '23:59',
    },
    priceRange: '$$',
    image: `${SITE_CONFIG.baseUrl}/images/og/default.jpg`,
    sameAs: [
      SITE_CONFIG.social.instagram,
      SITE_CONFIG.social.facebook,
    ],
    areaServed: {
      '@type': 'City',
      name: 'Istanbul',
    },
    serviceType: 'Motorlu Kurye Hizmeti',
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
```

### 6.2 FAQ Schema

```tsx
// src/components/seo/FAQSchema.tsx
interface FAQItem {
  question: string
  answer: string
}

export function FAQSchema({ faqs }: { faqs: FAQItem[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
```

### 6.3 BreadcrumbList Schema (Hizmet Sayfalari Icin)

```tsx
// src/lib/schema.ts
export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}
```

### 6.4 Schema Kullanim Plani

| Sayfa | Schema Tipleri |
|-------|---------------|
| Ana Sayfa | LocalBusiness, FAQPage |
| Hizmet Sayfalari | LocalBusiness, FAQPage, BreadcrumbList, Service |
| Blog Listesi | BreadcrumbList |
| Blog Detay | Article, BreadcrumbList |

---

## 7. WhatsApp Entegrasyon Kodu

### 7.1 WhatsApp URL Olusturucu

```tsx
// src/lib/constants.ts
export const SITE_CONFIG = {
  name: 'VIP Motorlu Kurye',
  baseUrl: 'https://vipmotorlukurye.com',
  phone: '+90 5XX XXX XX XX',
  whatsappNumber: '905XXXXXXXXX', // ulke kodu dahil, bosluksuz
  email: 'info@vipmotorlukurye.com',
  address: {
    street: 'XXX Mah. XXX Cad. No:XX',
    postalCode: '34XXX',
  },
  coordinates: {
    lat: 41.0082,
    lng: 28.9784,
  },
  social: {
    instagram: 'https://instagram.com/vipmotorlukurye',
    facebook: 'https://facebook.com/vipmotorlukurye',
  },
} as const

// WhatsApp link olusturucu
export function getWhatsAppUrl(message?: string): string {
  const baseUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}`
  if (message) {
    return `${baseUrl}?text=${encodeURIComponent(message)}`
  }
  return baseUrl
}
```

### 7.2 Floating WhatsApp Butonu (FAB)

```tsx
// src/components/layout/WhatsAppFAB.tsx
'use client'

import { useState, useEffect } from 'react'
import { MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '@/lib/constants'

export default function WhatsAppFAB() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300)
    }
    // Sayfa yuklendiginde de goster
    setIsVisible(true)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <a
      href={getWhatsAppUrl('Merhaba, kurye hizmeti hakkinda bilgi almak istiyorum.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile iletisime gecin"
      className={`
        fixed bottom-6 right-6 z-50
        flex items-center gap-2
        bg-green-500 hover:bg-green-600
        text-white font-semibold
        px-4 py-3 rounded-full
        shadow-lg hover:shadow-xl
        transition-all duration-300
        ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}
      `}
    >
      <MessageCircle className="w-6 h-6" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}
```

### 7.3 Sayfa Bazli WhatsApp CTA Butonlari

```tsx
// src/components/shared/WhatsAppButton.tsx
import { MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '@/lib/constants'

interface WhatsAppButtonProps {
  message: string
  children: React.ReactNode
  variant?: 'primary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function WhatsAppButton({
  message,
  children,
  variant = 'primary',
  size = 'md',
  className = '',
}: WhatsAppButtonProps) {
  const baseStyles = 'inline-flex items-center gap-2 font-semibold rounded-lg transition-all'
  const variants = {
    primary: 'bg-green-500 hover:bg-green-600 text-white',
    outline: 'border-2 border-green-500 text-green-600 hover:bg-green-50',
  }
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  return (
    <a
      href={getWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      <MessageCircle className="w-5 h-5" />
      {children}
    </a>
  )
}
```

### 7.4 Hizmet Bazli WhatsApp Mesajlari

| Sayfa | Onayarli WhatsApp Mesaji |
|-------|--------------------------|
| Ana Sayfa | "Merhaba, kurye hizmeti hakkinda bilgi almak istiyorum." |
| VIP Kurye | "Merhaba, VIP kurye hizmeti icin fiyat bilgisi almak istiyorum." |
| Acil Kurye | "Merhaba, acil kurye gondermek istiyorum. Detaylari paylasabilir miyim?" |
| Gece Kurye | "Merhaba, gece kurye hizmetiniz hakkinda bilgi almak istiyorum." |
| Moto Kurye | "Merhaba, moto kurye hizmeti icin fiyat bilgisi almak istiyorum." |
| Sehirler Arasi | "Merhaba, sehirler arasi kurye gondermek istiyorum." |

---

## 8. Google Maps Embed

### 8.1 Google Maps Componenti

```tsx
// src/components/sections/GoogleMapSection.tsx
'use client'

import { useEffect, useRef, useState } from 'react'
import { SITE_CONFIG } from '@/lib/constants'

export function GoogleMapSection() {
  const [isVisible, setIsVisible] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const mapSrc = `https://www.google.com/maps/embed/v1/place?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&q=${SITE_CONFIG.coordinates.lat},${SITE_CONFIG.coordinates.lng}&zoom=15&language=tr`

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Konumumuz</h2>
        <div
          ref={containerRef}
          className="relative w-full h-[400px] rounded-xl overflow-hidden shadow-lg"
        >
          {isVisible ? (
            <iframe
              src={mapSrc}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="VIP Motorlu Kurye Konum"
            />
          ) : (
            <div className="w-full h-full bg-gray-200 animate-pulse flex items-center justify-center">
              <span className="text-gray-400">Harita yukleniyor...</span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
```

**Onemli**: Google Maps iframe'i `IntersectionObserver` ile lazy-load edilir. Kullanici harita bolumine yaklasinca (200px margin) iframe yuklenir. Bu, baslangic sayfa yuklenme suresini iyilestirir.

---

## 9. Performans Stratejisi (Lighthouse 90+ Hedefi)

### 9.1 Core Web Vitals Hedefleri

| Metrik | Hedef | Strateji |
|--------|-------|----------|
| LCP (Largest Contentful Paint) | < 2.5s | Hero gorselini oncelikli yukle, next/image ile optimize et |
| FID (First Input Delay) | < 100ms | Minimal client-side JS, Server Components |
| CLS (Cumulative Layout Shift) | < 0.1 | Gorsel boyutlari belirle, font swap stratejisi |
| INP (Interaction to Next Paint) | < 200ms | Event handler optimizasyonu |
| FCP (First Contentful Paint) | < 1.8s | SSG, kritik CSS inline |
| TTFB (Time to First Byte) | < 800ms | Vercel Edge Network, statik sayfa |

### 9.2 Gorsel Optimizasyonu

```tsx
// next/image ile otomatik optimizasyon
import Image from 'next/image'

// Hero gorseli - oncelikli yukleme
<Image
  src="/images/hero/kurye-hero.webp"
  alt="VIP Motorlu Kurye Hizmeti"
  width={1200}
  height={600}
  priority  // LCP icin kritik
  sizes="100vw"
  className="object-cover"
/>

// Diger gorseller - lazy loading (varsayilan)
<Image
  src="/images/services/vip-kurye.webp"
  alt="VIP Kurye"
  width={400}
  height={300}
  sizes="(max-width: 768px) 100vw, 33vw"
/>
```

**Gorsel Kurallari:**
- Tum gorseller WebP formatinda
- Hero gorseli: `priority` + `fetchpriority="high"`
- Diger gorseller: lazy loading (varsayilan)
- `sizes` attribute ile responsive gorsel boyutlari
- `next/image` otomatik srcset olusturur

### 9.3 Font Optimizasyonu

```tsx
// next/font ile otomatik self-hosting ve optimizasyon
import { Inter } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap', // FOUT yerine FOIT onleme
  preload: true,
})
```

### 9.4 JavaScript Bundle Optimizasyonu

- **Server Components**: Varsayilan olarak tum componentler server-side render edilir. Client JS gonderilmez.
- **Dinamik Import**: Agir componentler `next/dynamic` ile lazy-load edilir.
- **Tree Shaking**: Lucide React ikonlari tek tek import edilir.

```tsx
// Google Maps - kullanici gorene kadar yukleme
import dynamic from 'next/dynamic'

const GoogleMapSection = dynamic(
  () => import('@/components/sections/GoogleMapSection'),
  {
    loading: () => <div className="h-[400px] bg-gray-200 animate-pulse" />,
    ssr: false, // Client-only rendering
  }
)
```

### 9.5 next.config.ts Performans Ayarlari

```tsx
// next.config.ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Gorsel optimizasyonu
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
  },

  // Sıkistirma
  compress: true,

  // Headers - Cache stratejisi
  async headers() {
    return [
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/fonts/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },

  // Redirects
  async redirects() {
    return [
      {
        source: '/anasayfa',
        destination: '/',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
```

### 9.6 Performans Kontrol Listesi

- [x] Tum sayfalar SSG ile statik olusturulur
- [x] Hero gorseline `priority` eklenir
- [x] Gorseller WebP/AVIF formatinda sunulur
- [x] Font `display: swap` ile yuklenir
- [x] Google Maps IntersectionObserver ile lazy-load edilir
- [x] Gereksiz client-side JS yok (Server Components)
- [x] Tailwind CSS purge ile kullanilmayan stiller temizlenir
- [x] Cache-Control header'lari statik dosyalar icin ayarlanir
- [x] `next/image` ile otomatik srcset ve responsive gorseller
- [x] Minimum ucuncu parti script (sadece Google Maps embed)
- [x] Bundle analyzer ile bundle boyutu izlenir

### 9.7 Lighthouse Kategorileri Hedef Puanlari

| Kategori | Hedef Puan | Ana Strateji |
|----------|------------|-------------|
| Performance | 95+ | SSG, gorsel optimizasyonu, minimal JS |
| Accessibility | 100 | Semantik HTML, ARIA etiketleri, kontrast oranlari |
| Best Practices | 100 | HTTPS, guvenli linkler, gorsel en-boy oranlari |
| SEO | 100 | Meta taglar, structured data, sitemap, robots.txt |

---

## 10. Ek Teknik Detaylar

### 10.1 Sitemap Olusturma

```tsx
// src/app/sitemap.ts
import { MetadataRoute } from 'next'
import { SITE_CONFIG } from '@/lib/constants'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.baseUrl

  const staticPages = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 1.0 },
    { url: `${baseUrl}/vip-kurye`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${baseUrl}/acil-kurye`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${baseUrl}/gece-kurye`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${baseUrl}/moto-kurye`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${baseUrl}/sehirler-arasi-kurye`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${baseUrl}/blog`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.7 },
  ]

  // Blog yazilari icin dinamik sitemap entryleri buraya eklenecek

  return staticPages
}
```

### 10.2 Robots.txt

```tsx
// src/app/robots.ts
import { MetadataRoute } from 'next'
import { SITE_CONFIG } from '@/lib/constants'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/_next/'],
    },
    sitemap: `${SITE_CONFIG.baseUrl}/sitemap.xml`,
  }
}
```

### 10.3 Erisilebilirlik (a11y) Kurallari

- Tum gorsellerde anlamli `alt` metni
- Interaktif elemanlarda `aria-label`
- Klavye navigasyonu destegi (Tab, Enter, Escape)
- Renk kontrast orani minimum 4.5:1 (WCAG AA)
- Semantik HTML etiketleri: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`
- Focus visible stilleri
- Skip to content linki

### 10.4 Ortam Degiskenleri

```env
# .env.local
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key_here
NEXT_PUBLIC_SITE_URL=https://vipmotorlukurye.com
NEXT_PUBLIC_WHATSAPP_NUMBER=905XXXXXXXXX
```

---

## 11. Gelistirme Workflow

```bash
# Projeyi olustur
pnpm create next-app@latest vip-motorlu-kurye --typescript --tailwind --eslint --app --src-dir

# Gelistirme sunucusu
pnpm dev

# Production build
pnpm build

# Lighthouse testi
pnpm dlx lighthouse https://localhost:3000 --view

# Bundle analizi
ANALYZE=true pnpm build
```

---

*Bu dokuman, VIP Motorlu Kurye web sitesinin Next.js 15 (App Router) tabanli teknik mimari planini icerir. Proje gelistirme asamasinda gereksinim ve tasarim dokumanlarina gore guncellenecektir.*
