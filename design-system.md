# VIP Motorlu Kurye - Tasarim Sistemi ve Wireframe Dokumani

## Proje: Istanbul VIP Motorlu Kurye Web Sitesi
**Versiyon:** 1.0
**Tarih:** 2026-03-17
**Tasarim Yaklasimu:** Mobile-First, Minimal, Hiz & Guven Odakli
**Teknoloji:** Next.js 15 + Tailwind CSS 4 + Framer Motion

---

## 1. RENK PALETI

### Ana Renkler (Primary)

| Renk Adi              | HEX       | Tailwind Token       | Kullanim Alani                          |
|------------------------|-----------|----------------------|-----------------------------------------|
| Siyah (Primary)        | `#0D0D0D` | `primary`            | Navbar, footer, hero overlay, basliklar |
| Sari (Accent)          | `#FFD60A` | `accent`             | CTA butonlari, vurgular, ikonlar        |
| Koyu Sari (Hover)      | `#E6C009` | `accent-dark`        | Hover durumlari, aktif butonlar         |
| Acik Sari (Subtle)     | `#FFF8D6` | `accent-light`       | Badge arka plani, hafif vurgular        |
| Antrasit               | `#1A1A1A` | `primary-light`      | Kart arka planlari, section bg          |

### Notr Renkler (Neutrals)

| Renk Adi          | HEX       | Tailwind Token  | Kullanim Alani                         |
|--------------------|-----------|-----------------|----------------------------------------|
| Beyaz              | `#FFFFFF` | `white`         | Sayfa arka plani, kart arka planlari   |
| Krem Beyaz         | `#FAFAFA` | `gray-50`       | Alternatif section arka planlari       |
| Acik Gri           | `#F5F5F5` | `gray-100`      | Input arka planlari, ayiricilar        |
| Border Gri         | `#E5E5E5` | `gray-200`      | Kart borderlari, cizgiler              |
| Orta Gri           | `#9E9E9E` | `gray-400`      | Placeholder, meta bilgiler             |
| Govde Gri          | `#525252` | `gray-600`      | Paragraf metinleri                     |
| Koyu Gri           | `#262626` | `gray-800`      | Alt basliklar                          |

### Durum Renkleri (Semantic)

| Renk Adi       | HEX       | Kullanim Alani                         |
|-----------------|-----------|----------------------------------------|
| Basari (Yesil)  | `#22C55E` | Onay, basarili islem, aktif durum      |
| Uyari (Turuncu) | `#F59E0B` | Uyari bildirimleri                     |
| Hata (Kirmizi)  | `#EF4444` | Form hatalari, validasyon              |
| Bilgi (Mavi)    | `#3B82F6` | Bilgi mesajlari                        |
| WhatsApp         | `#25D366` | WhatsApp butonu                        |

### Renk Kullanim Orani

```
%60 → Beyaz / Acik tonlar (arka planlar, bos alan)
%30 → Siyah / Koyu tonlar (navbar, footer, basliklar, metinler)
%10 → Sari tonlar (CTA, vurgular, aksan detaylar)
```

**Kurallar:**
- Sari metin beyaz arka plan uzerinde KULLANILMAZ (kontrast yetersiz)
- Sari arka plan uzerinde her zaman siyah metin kullanilir
- Koyu arka plan uzerinde sari aksan detaylar guven hissi verir
- Kirmizi renk yalnizca hata durumlarinda kullanilir, tasarimda yer almaz

---

## 2. TIPOGRAFI

### Font Ailesi

| Kullanim      | Font           | Tailwind Class         | Agirlik                       |
|---------------|----------------|------------------------|-------------------------------|
| Tum Metinler  | **Inter**      | `font-sans`            | 400, 500, 600, 700, 800      |

> Inter secim sebebi: Turkce karakter destegi, web performansi, okunaklilik, profesyonel gorunum. Google Fonts veya self-hosted (`/public/fonts/`).

### Tipografi Olcekleri

#### Masaustu (Desktop ≥1024px)

| Element    | Boyut     | Satir Yuk.  | Agirlik | Tailwind Class                  |
|------------|-----------|-------------|---------|----------------------------------|
| H1 (Hero)  | `56px`   | `64px`      | 800     | `text-[56px] leading-[64px] font-extrabold` |
| H2         | `40px`   | `48px`      | 700     | `text-[40px] leading-[48px] font-bold`      |
| H3         | `30px`   | `38px`      | 700     | `text-[30px] leading-[38px] font-bold`      |
| H4         | `22px`   | `30px`      | 600     | `text-[22px] leading-[30px] font-semibold`  |
| Body Large | `18px`   | `28px`      | 400     | `text-lg leading-7`             |
| Body       | `16px`   | `24px`      | 400     | `text-base leading-6`           |
| Body Small | `14px`   | `20px`      | 400     | `text-sm leading-5`             |
| Caption    | `12px`   | `16px`      | 500     | `text-xs leading-4 font-medium` |
| Button LG  | `18px`   | `28px`      | 600     | `text-lg font-semibold`         |
| Button     | `16px`   | `24px`      | 600     | `text-base font-semibold`       |
| Button SM  | `14px`   | `20px`      | 600     | `text-sm font-semibold`         |

#### Mobil (<768px)

| Element    | Boyut     | Satir Yuk.  | Tailwind Class                           |
|------------|-----------|-------------|------------------------------------------|
| H1 (Hero)  | `36px`   | `44px`      | `text-4xl leading-[44px] font-extrabold` |
| H2         | `28px`   | `36px`      | `text-[28px] leading-9 font-bold`        |
| H3         | `22px`   | `28px`      | `text-[22px] leading-7 font-bold`        |
| H4         | `18px`   | `24px`      | `text-lg leading-6 font-semibold`        |
| Body Large | `16px`   | `24px`      | `text-base leading-6`                    |
| Body       | `15px`   | `22px`      | `text-[15px] leading-[22px]`             |

---

## 3. ARALIK VE IZGARA SISTEMI

### Spacing Olcegi (Tailwind 4px Base)

| Token   | Deger  | Tailwind | Kullanim                           |
|---------|--------|----------|------------------------------------|
| `xs`    | `4px`  | `1`      | Ikon-metin arasi                   |
| `sm`    | `8px`  | `2`      | Kart ici min padding               |
| `md`    | `16px` | `4`      | Standart padding, gap              |
| `lg`    | `24px` | `6`      | Section ici bosluk                 |
| `xl`    | `32px` | `8`      | Kolon arasi bosluk                 |
| `2xl`   | `48px` | `12`     | Section arasi bosluk               |
| `3xl`   | `64px` | `16`     | Buyuk section arasi                |
| `4xl`   | `96px` | `24`     | Hero section padding               |

### Grid Sistemi

| Ozellik        | Mobil (<768px) | Tablet (768-1023px) | Masaustu (≥1024px) |
|----------------|----------------|---------------------|---------------------|
| Kolon Sayisi   | 4              | 8                   | 12                  |
| Gutter         | `16px`         | `24px`              | `24px`              |
| Container Pad  | `16px`         | `32px`              | `0` (auto center)   |
| Max Genislik   | `100%`         | `100%`              | `1280px`            |

### Breakpoints (Tailwind)

| Prefix    | Min Genislik | Kullanim                     |
|-----------|--------------|-------------------------------|
| (default) | `0px`        | Mobile-first baz              |
| `sm`      | `640px`      | Buyuk telefon                 |
| `md`      | `768px`      | Tablet                        |
| `lg`      | `1024px`     | Masaustu                      |
| `xl`      | `1280px`     | Genis masaustu                |

---

## 4. KOMPONENT KILAVUZU

### 4.1 Navbar (Gezinme Cubugu)

#### Masaustu Layout
```
+------------------------------------------------------------------------+
| [VIP Kurye Logo]   Ana Sayfa | Hizmetler v | Hakkimizda | Blog | SSS  |
|                                              [== KURYE CAGIR ==]       |
+------------------------------------------------------------------------+
```

#### Mobil Layout
```
+----------------------------------+
| [Logo]              [Hamburger]  |
+----------------------------------+
```

**Tasarim Ozellikleri:**
- **Pozisyon:** `sticky top-0 z-50`
- **Arka plan:** `#0D0D0D` → scroll sonrasi `backdrop-blur-md bg-black/90`
- **Yukseklik:** Desktop `80px`, Mobil `64px`
- **Logo:** Sol hizali, max yukseklik `36px`, sari aksan detayli
- **Linkler:** `#FFFFFF`, font-weight 500, `16px`
- **Aktif Link:** `#FFD60A` renk + alt cizgi (`2px solid #FFD60A`)
- **Hover:** `#FFD60A` gecis, `transition-colors duration-200`
- **CTA Butonu:** Navbar icinde sari primary buton (sag taraf)
- **Golge:** Scroll > 10px sonrasi `shadow-lg` eklenir
- **Mobil Hamburger:** `#FFD60A`, `28px`

**Hizmetler Dropdown:**
```
+---------------------------+
| VIP Kurye Hizmeti         |
| Acil Kurye                |
| Moto Kurye                |
| Gece Kurye (7/24)         |
| Sehirler Arasi Kurye      |
+---------------------------+
```
- Arka plan: `#1A1A1A`, border: `1px solid #262626`
- Hover: `#262626` bg + `3px solid #FFD60A` sol border
- Padding: `12px 20px`
- Animasyon: `opacity + translateY(-8px)` gecis

**Mobil Menu (Tam Ekran Overlay):**
```
+----------------------------------+
|                        [X Kapat] |
|                                  |
|         Ana Sayfa                |
|         Hizmetler  >             |
|         Hakkimizda               |
|         Blog                     |
|         SSS                      |
|                                  |
|    [==== KURYE CAGIR ====]       |
|                                  |
|    [Tel Ikonu] 0212 XXX XX XX    |
|    [WA Ikonu] WhatsApp           |
+----------------------------------+
```
- Arka plan: `#0D0D0D`, tam ekran
- Linkler: `24px`, beyaz, ortali
- Gecis: Sol taraftan slide-in, `300ms ease-out`

---

### 4.2 Hero Section

```
+------------------------------------------------------------------------+
|  [Arka Plan: Kurye motosiklet gorseli + koyu gradient overlay]         |
|                                                                         |
|         ISTANBUL'UN EN HIZLI                                           |
|         VIP MOTORLU KURYE HIZMETI                                      |
|                                                                         |
|    Dakikalar icinde kapinizda. 7/24 guvenli ve                         |
|    sigortali teslimat.                                                  |
|                                                                         |
|    [======= HEMEN KURYE CAGIR =======]                                 |
|    [      WhatsApp ile Ulasin        ]                                 |
|                                                                         |
|    +-----------+  +-----------+  +-----------+  +-----------+          |
|    | 15.000+   |  | %98       |  | 7/24      |  | 10+       |          |
|    | Teslimat  |  | Zamaninda |  | Hizmet    |  | Yil       |          |
|    +-----------+  +-----------+  +-----------+  +-----------+          |
|                                                                         |
+------------------------------------------------------------------------+
```

**Tasarim Ozellikleri:**
- **Arka plan:** Koyu gradient overlay `bg-gradient-to-r from-black/80 via-black/60 to-black/40` uzerinde kurye gorseli
- **Yukseklik:** Desktop `min-h-[90vh]`, Mobil `min-h-[80vh]`
- **Baslik:** `#FFFFFF`, H1 boyut, "ISTANBUL'UN EN HIZLI" satirinda "EN HIZLI" kelimesi `#FFD60A`
- **Alt Baslik:** `#E5E5E5`, Body Large
- **Primary CTA:** Sari arka plan, siyah metin, buyuk boy (`py-4 px-8 text-lg`)
- **Secondary CTA:** Transparan, beyaz border, beyaz metin + WhatsApp ikonu
- **Metrikler:** Hero alt kismi, sari sayi + beyaz aciklama
- **Animasyon:** Framer Motion ile staggered fade-in + slide-up

---

### 4.3 CTA Butonlari

#### Primary CTA (Sari)

| Durum      | Arka Plan  | Metin      | Border       | Golge                                    |
|------------|------------|------------|--------------|------------------------------------------|
| Normal     | `#FFD60A`  | `#0D0D0D`  | yok          | `0 4px 14px rgba(255,214,10,0.25)`       |
| Hover      | `#E6C009`  | `#0D0D0D`  | yok          | `0 6px 20px rgba(255,214,10,0.35)`       |
| Active     | `#CCB008`  | `#0D0D0D`  | yok          | yok                                      |
| Disabled   | `#525252`  | `#9E9E9E`  | yok          | yok                                      |

```
Tailwind: bg-accent hover:bg-accent-dark text-primary font-semibold
          py-3.5 px-8 rounded-lg shadow-accent hover:shadow-accent-lg
          transition-all duration-200
```

**Boyutlar:**
| Boyut  | Padding        | Font     | Border Radius |
|--------|----------------|----------|---------------|
| Small  | `10px 20px`    | `14px`   | `6px`         |
| Medium | `14px 32px`    | `16px`   | `8px`         |
| Large  | `16px 40px`    | `18px`   | `10px`        |

#### Secondary CTA (Outline)

| Durum   | Arka Plan              | Metin      | Border                |
|---------|------------------------|------------|------------------------|
| Normal  | `transparent`          | `#FFD60A`  | `2px solid #FFD60A`    |
| Hover   | `rgba(255,214,10,0.1)` | `#FFD60A`  | `2px solid #FFD60A`    |

#### Ghost CTA (Text Link)

| Durum   | Metin      | Decoration  |
|---------|------------|-------------|
| Normal  | `#FFD60A`  | none        |
| Hover   | `#E6C009`  | underline   |

#### WhatsApp CTA (Ozel)

| Durum   | Arka Plan  | Metin      | Ikon          |
|---------|------------|------------|---------------|
| Normal  | `#25D366`  | `#FFFFFF`  | WhatsApp SVG  |
| Hover   | `#20BD5A`  | `#FFFFFF`  | WhatsApp SVG  |

---

### 4.4 Metrik Kartlari (Guven Metrikleri)

```
+---------------------+
|       [Ikon]        |
|      15.000+        |
|   Basarili Teslimat |
+---------------------+
```

**Tasarim Ozellikleri:**
- **Arka plan:** `#FFFFFF` (acik section) veya `#1A1A1A` (koyu section)
- **Border:** `1px solid #E5E5E5` (acik) / `1px solid #262626` (koyu)
- **Border Radius:** `16px` (`rounded-2xl`)
- **Golge:** `shadow-md` → hover: `shadow-xl`
- **Padding:** `40px 24px` (`p-6 py-10`)
- **Ikon:** `#FFD60A`, `44px`, Lucide ikon seti
- **Sayi:** `#0D0D0D` / `#FFFFFF` (koyu bg), font-weight 800, `40px`
- **Aciklama:** `#525252` / `#9E9E9E` (koyu bg), font-weight 400, `16px`
- **Hover:** `translateY(-6px)` + golge artisi, `transition-all duration-300`
- **Animasyon:** Viewport'a girdiginde CountUp (Framer Motion ile)
- **Grid:** Desktop 4 kolon, tablet 2 kolon, mobil 2x2 grid

**Ornek Metrikler:**

| Sayi     | Aciklama              | Ikon                |
|----------|-----------------------|---------------------|
| 15.000+  | Basarili Teslimat     | Package/Kutu        |
| %98      | Zamaninda Teslimat    | Clock/Saat          |
| 7/24     | Kesintisiz Hizmet     | Shield/Kalkan       |
| 10+      | Yillik Deneyim        | Award/Rozet         |

---

### 4.5 Hizmet Kartlari

```
+-------------------------------+
|  [Hizmet Gorseli / Ikon]     |
|  ─────────────────────────    |
|  VIP Kurye Hizmeti            |
|                               |
|  Ozel ve degerli              |
|  gonderileriniz icin          |
|  premium kurye hizmeti.       |
|                               |
|  [Detayli Bilgi ->]           |
|  [WhatsApp ile Sor]           |
+-------------------------------+
```

**Tasarim Ozellikleri:**
- **Arka plan:** `#FFFFFF`
- **Border:** `1px solid #E5E5E5`
- **Border Radius:** `16px`
- **Golge:** `shadow-sm` → hover: `shadow-lg`
- **Ust Kisim:** Gorsel veya buyuk ikon (`64px`, sari tonlu)
- **Baslik:** H4, `#0D0D0D`, font-weight 700
- **Aciklama:** Body, `#525252`, max 3 satir
- **Primary Link:** Ghost CTA stili, `#FFD60A`, ok ikonu ile
- **WhatsApp Mini CTA:** Kucuk yesil buton
- **Hover:** `border-color: #FFD60A` + `translateY(-4px)` + ust kenar `3px solid #FFD60A`
- **Grid:** Desktop 3 kolon, tablet 2 kolon, mobil tek kolon
- **Padding:** `32px`

**Hizmetler:**
| Hizmet               | Ikon       | Slug                  |
|------------------------|------------|-----------------------|
| VIP Kurye             | Crown      | `/vip-kurye`          |
| Acil Kurye            | Zap        | `/acil-kurye`         |
| Moto Kurye            | Bike       | `/moto-kurye`         |
| Gece Kurye (7/24)     | Moon       | `/gece-kurye`         |
| Sehirler Arasi Kurye  | MapPin     | `/sehirler-arasi`     |

---

### 4.6 Musteri Yorumlari (Testimonials)

```
+------------------------------------------------------------------------+
|                                                                         |
|     MUSTERILERIMIZ NE DIYOR?                                           |
|                                                                         |
|  +--------------------+  +--------------------+  +--------------------+ |
|  |  ★★★★★            |  |  ★★★★★            |  |  ★★★★★            | |
|  |                    |  |                    |  |                    | |
|  | "Cok acil bir      |  | "VIP kurye         |  | "Gece 2'de bile   | |
|  |  evragim vardi,    |  |  hizmetini her     |  |  kurye           | |
|  |  30 dk icinde      |  |  zaman             |  |  gonderebildim." | |
|  |  teslim ettiler."  |  |  kullaniyoruz."    |  |                  | |
|  |                    |  |                    |  |                    | |
|  |  [Avatar] Ali K.   |  |  [Avatar] Selin M. |  |  [Avatar] Burak T.| |
|  |  Avukat, Besiktas  |  |  E-ticaret, Sisli  |  |  Isletme, Kadikoy | |
|  +--------------------+  +--------------------+  +--------------------+ |
|                                                                         |
|                    [<]  o  o  o  [>]                                    |
|                                                                         |
+------------------------------------------------------------------------+
```

**Tasarim Ozellikleri:**
- **Section Arka Plan:** `#0D0D0D` (koyu tema - guven hissi)
- **Section Baslik:** `#FFFFFF`, "DIYOR?" kisminda `#FFD60A`
- **Kart Arka Plan:** `#1A1A1A`
- **Border:** `1px solid #262626`
- **Border Radius:** `16px`
- **Padding:** `32px`
- **Yildizlar:** `#FFD60A`, `18px`, 5/5
- **Yorum Metni:** `#E5E5E5`, Body Large, italic (`font-style: italic`)
- **Tirnak Isareti:** `#FFD60A`, `48px`, ustunde dekoratif tirnak
- **Avatar:** `48px` daire, `border: 2px solid #FFD60A`
- **Isim:** `#FFFFFF`, font-weight 600
- **Unvan/Konum:** `#9E9E9E`, Body Small
- **Carousel:** Mobil 1 kart, tablet 2, desktop 3
- **Navigasyon:** Nokta indicator (aktif: `#FFD60A`, pasif: `#525252`) + ok butonlari
- **Otomatik gecis:** 5s aralik, hover'da durur
- **Animasyon:** Framer Motion `AnimatePresence` ile slide gecis

---

### 4.7 Partner Logo Alani

```
+------------------------------------------------------------------------+
|                                                                         |
|     GUVENDIKLERI MARKALAR BIZE GUVENYOR                                |
|                                                                         |
|   [Logo1]   [Logo2]   [Logo3]   [Logo4]   [Logo5]   [Logo6]   →       |
|                       (sonsuz kayan serit)                             |
|                                                                         |
+------------------------------------------------------------------------+
```

**Tasarim Ozellikleri:**
- **Section Arka Plan:** `#FAFAFA`
- **Logo gorunum:** `grayscale(100%) opacity-50` → hover: `grayscale(0) opacity-100`
- **Logo boyut:** Max yukseklik `40px`, max genislik `120px`
- **Aralik:** Logolar arasi `64px`
- **Animasyon:** CSS `@keyframes marquee` - surekli sola kayan serit
- **Sure:** `30s linear infinite`
- **Hover:** Serit durur (`animation-play-state: paused`)
- **Mobil:** Ayni marquee, daha kucuk logolar (`max-h-8`)

---

### 4.8 Google Maps Bolumu

```
+------------------------------------------------------------------------+
|                                                                         |
|  +--------------------------------+  +-------------------------------+  |
|  |                                |  |                               |  |
|  |       [Google Maps Embed]      |  |   HIZMET MERKEZIMIZ           |  |
|  |       Koyu tema harita         |  |                               |  |
|  |                                |  |   [Pin] Merkez Mah.           |  |
|  |                                |  |   Ataturk Cad. No:XX         |  |
|  |                                |  |   Beylikduzu / Istanbul       |  |
|  |                                |  |                               |  |
|  |                                |  |   [Tel] 0212 XXX XX XX       |  |
|  |                                |  |   [WA]  0532 XXX XX XX       |  |
|  |                                |  |   [Mail] info@vipkurye.com   |  |
|  |                                |  |                               |  |
|  |                                |  |   Calisma: 7/24 Kesintisiz   |  |
|  |                                |  |                               |  |
|  |                                |  |   [=== YOLA TARIFI AL ===]   |  |
|  +--------------------------------+  +-------------------------------+  |
|                                                                         |
+------------------------------------------------------------------------+
```

**Tasarim Ozellikleri:**
- **Layout:** Desktop `grid-cols-5` (harita 3fr + bilgi 2fr), mobil tek kolon
- **Harita Yukseklik:** Desktop `450px`, Mobil `300px`
- **Harita Stili:** Google Maps koyu tema (siyah-sari uyumlu snazzy maps stili)
- **Harita Border Radius:** `16px`
- **Bilgi Karti Arka Plan:** `#0D0D0D`
- **Bilgi Karti Border Radius:** `16px`
- **Bilgi Karti Padding:** `40px`
- **Baslik:** `#FFFFFF`, H3, font-weight 700
- **Ikon Rengi:** `#FFD60A`, `20px`
- **Bilgi Metni:** `#E5E5E5`, Body
- **CTA:** Secondary buton stili
- **Mobil Siralama:** Bilgi karti ust, harita alt

---

### 4.9 Sticky WhatsApp Butonu

```
Sayfa sag alt kosesi (her zaman gorunur):

                                          +------------+
                                          |            |
                                          |   [WA]     |  ← Pulse animasyonlu
                                          |            |
                                          +------------+

Hover durumu (tooltip acilir):
                              +-------------------------+
                              | WhatsApp ile Kurye Cagir |---+
                              +-------------------------+   |
                                          +------------+    |
                                          |   [WA]     |----+
                                          +------------+
```

**Tasarim Ozellikleri:**
- **Pozisyon:** `fixed bottom-6 right-6 z-[9999]`
- **Boyut:** `64px x 64px` daire (`rounded-full`)
- **Arka plan:** `#25D366`
- **Ikon:** Beyaz WhatsApp SVG, `32px`
- **Golge:** `0 4px 20px rgba(37, 211, 102, 0.4)`
- **Hover:** `scale-110` + golge artisi
- **Mobil:** `56px x 56px`, `bottom-4 right-4`
- **Tooltip:** Sol tarafta beyaz balon, `#0D0D0D` metin, `rounded-lg`, sag ok isareti
- **Link:** `https://wa.me/90XXXXXXXXXX?text=Merhaba,%20kurye%20hizmeti%20almak%20istiyorum`

**Pulse Animasyonu:**
```css
@keyframes whatsapp-pulse {
  0% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.5); }
  70% { box-shadow: 0 0 0 18px rgba(37, 211, 102, 0); }
  100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0); }
}
/* 3s aralikla calisan pulse, suresiz */
```

---

### 4.10 SSS (Accordion) Bileseni

```
+------------------------------------------------------------------------+
| [v] Kurye ne kadar surede gelir?                                       |
|     Bulundugunuz bolgeye gore 15-45 dakika icinde kuryemiz              |
|     kapiinizda olur.                                                    |
+------------------------------------------------------------------------+
| [>] Gece saatlerinde hizmet var mi?                                    |
+------------------------------------------------------------------------+
| [>] Gonderim sigortalı mi?                                            |
+------------------------------------------------------------------------+
| [>] Sehirler arasi kurye gondermek mumkun mu?                          |
+------------------------------------------------------------------------+
```

**Tasarim Ozellikleri:**
- **Kart Arka Plan:** `#FFFFFF`
- **Border:** `1px solid #E5E5E5`
- **Border Radius:** `12px`
- **Soru Metni:** `#0D0D0D`, `18px`, font-weight 600
- **Cevap Metni:** `#525252`, `16px`, font-weight 400
- **Ikon:** Chevron, `#FFD60A`, `20px`, acik durumda 180° donus
- **Acik Durum:** Sol border `3px solid #FFD60A`
- **Aralik:** Accordion ogeleri arasi `8px`
- **Animasyon:** `max-height` + `opacity` gecisi, `300ms ease-out`
- **Schema:** FAQPage JSON-LD markup

---

### 4.11 Footer

```
+------------------------------------------------------------------------+
|  [Siyah Arka Plan #0D0D0D]                                            |
|                                                                         |
|  [VIP Kurye Logo]        Hizli Erisim     Hizmetler     Iletisim       |
|                          Ana Sayfa        VIP Kurye     Adres          |
|  Istanbul'un en hizli    Hakkimizda       Acil Kurye    0212 XXX XX XX |
|  ve guvenilir motorlu    Hizmetler        Moto Kurye    0532 XXX XX XX |
|  kurye hizmeti.          Blog             Gece Kurye    info@vip...    |
|                          SSS              Sehirler Arasi               |
|                          Iletisim                                      |
|                                                                         |
|  [Facebook] [Instagram] [X] [LinkedIn]                                 |
|                                                                         |
|  ────────────────────────────────────────────────────────               |
|  (c) 2026 VIP Motorlu Kurye. Tum haklari saklidir.                     |
|  Gizlilik Politikasi | KVKK Aydinlatma Metni                           |
+------------------------------------------------------------------------+
```

**Tasarim Ozellikleri:**
- **Arka plan:** `#0D0D0D`
- **Ust Padding:** `80px`, Alt Padding: `24px`
- **Layout:** Desktop 4 kolon, tablet 2 kolon, mobil tek kolon (stack)
- **Logo:** Beyaz + sari aksan versiyonu
- **Basliklar:** `#FFFFFF`, H4 boyut, font-weight 600
- **Linkler:** `#9E9E9E` → hover: `#FFD60A`, `transition-colors duration-200`
- **Aciklama:** `#9E9E9E`, Body Small
- **Sosyal Medya Ikonlari:** `24px`, `#9E9E9E` → hover: `#FFD60A`
- **Ayirici Cizgi:** `1px solid #262626`
- **Copyright:** `#525252`, Caption boyut
- **Legal Linkler:** `#9E9E9E`, hover: `#FFD60A`

---

### 4.12 Blog Kart Bileseni

```
+-------------------------------+
|  [Blog Gorseli]               |
|    [Kurye Ipuclari]           |  ← Kategori badge
|                               |
|  Kurye Gonderirken Dikkat     |
|  Etmeniz Gereken 5 Sey        |
|                               |
|  17 Mart 2026  ·  4 dk okuma |
|                               |
|  [Devamini Oku →]             |
+-------------------------------+
```

**Tasarim Ozellikleri:**
- **Arka plan:** `#FFFFFF`
- **Border:** `1px solid #E5E5E5`
- **Border Radius:** `16px`
- **Gorsel:** `aspect-video`, `object-cover`, ust `rounded-t-2xl`
- **Kategori Badge:** `#FFF8D6` bg, `#0D0D0D` metin, `py-1 px-3`, `rounded-full`, gorsel uzerinde sol ust `12px` margin
- **Baslik:** H4, `#0D0D0D`, font-weight 700, hover: `#FFD60A`
- **Meta:** `#9E9E9E`, Caption, tarih · okuma suresi
- **Link:** Ghost CTA, `#FFD60A`, ok ikonu ile
- **Hover:** Kart `translateY(-4px)` + `shadow-lg`
- **Padding:** Icerik alani `24px`

---

### 4.13 Iletisim / Teklif Formu

```
+------------------------------------------------------------------------+
|                                                                         |
|     HEMEN KURYE CAGIRIN                                                |
|     Formu doldurun, sizi hemen arayalim.                               |
|                                                                         |
|     +---------------------------+  +---------------------------+       |
|     | Ad Soyad                  |  | Telefon*                  |       |
|     +---------------------------+  +---------------------------+       |
|                                                                         |
|     +---------------------------+  +---------------------------+       |
|     | E-posta                   |  | Hizmet Turu         [v]  |       |
|     +---------------------------+  +---------------------------+       |
|                                                                         |
|     +---------------------------+  +---------------------------+       |
|     | Alis Adresi / Ilce        |  | Teslim Adresi / Ilce     |       |
|     +---------------------------+  +---------------------------+       |
|                                                                         |
|     +-------------------------------------------------------+         |
|     | Ek Not (opsiyonel)                                     |         |
|     |                                                         |         |
|     +-------------------------------------------------------+         |
|                                                                         |
|     [============= KURYE TALEBI GONDER =============]                  |
|                                                                         |
|     veya dogrudan arayin: 0212 XXX XX XX                               |
|                                                                         |
+------------------------------------------------------------------------+
```

**Input Alanlari:**
- **Border:** `1px solid #E5E5E5` (`border-gray-200`)
- **Border Radius:** `8px` (`rounded-lg`)
- **Padding:** `14px 16px` (`py-3.5 px-4`)
- **Arka plan:** `#FFFFFF`
- **Focus:** `ring-2 ring-accent border-accent` + `shadow-[0_0_0_3px_rgba(255,214,10,0.15)]`
- **Placeholder:** `#9E9E9E` (`placeholder-gray-400`)
- **Label:** `#0D0D0D`, `14px`, font-weight 500, label input ustunde
- **Hata:** `border-red-500`, altinda `text-red-500 text-sm` hata mesaji
- **Zorunlu Alan:** Label yaninda `*` isareti, `#EF4444`

---

### 4.14 Hizmet Bolgeleri Bileseni

```
+------------------------------------------------------------------------+
|                                                                         |
|     ISTANBUL'UN HER YERINE KURYE HIZMETI                               |
|                                                                         |
|  [Besiktas]  [Sisli]  [Kadikoy]  [Uskudar]  [Beylikduzu]             |
|  [Bakirkov]  [Fatih]  [Maltepe]  [Sariyer]  [Atasehir]               |
|  [Umraniye]  [Pendik] [Kartal]   [Tuzla]    [Beyoglu]                |
|  ... ve daha fazlasi                                                   |
|                                                                         |
+------------------------------------------------------------------------+
```

**Tasarim Ozellikleri:**
- Her ilce bir chip/badge: `#F5F5F5` bg, `#0D0D0D` metin, `rounded-full`, `py-2 px-4`
- Hover: `bg-accent text-primary`
- Tiklanabilir: Ilgili bolge sayfasina yonlendirir
- Flex wrap layout, `gap-3`

---

## 5. WIREFRAME'LER

### 5.1 Ana Sayfa Wireframe (Tam Akis)

```
+========================================================================+
|                           NAVBAR (Sticky)                              |
| [Logo]    Ana Sayfa | Hizmetler v | Hakkimizda | Blog | SSS           |
|                                               [== KURYE CAGIR ==]     |
+========================================================================+

+========================================================================+
|                          HERO SECTION                                  |
|  [Arka plan: Motosikletli kurye gorseli + koyu gradient]              |
|                                                                        |
|           ISTANBUL'UN EN HIZLI                                         |
|           VIP MOTORLU KURYE HIZMETI                                    |
|                                                                        |
|     Dakikalar icinde kapinizda. 7/24 guvenli                           |
|     ve sigortali teslimat.                                             |
|                                                                        |
|     [======= HEMEN KURYE CAGIR =======]                               |
|     [      WhatsApp ile Ulasin        ]                                |
|                                                                        |
|   +----------+ +----------+ +----------+ +----------+                 |
|   | 15.000+  | | %98      | | 7/24     | | 10+      |                |
|   | Teslimat | | Zamaninda| | Hizmet   | | Yil      |                 |
|   +----------+ +----------+ +----------+ +----------+                 |
|                                                                        |
+========================================================================+

+========================================================================+
|                        HIZMETLERIMIZ                                   |
|           "Ihtiyaciniza Uygun Kurye Hizmeti"                           |
|                                                                        |
|  +----------------+  +----------------+  +----------------+           |
|  | [Crown]        |  | [Zap]          |  | [Bike]         |          |
|  | VIP Kurye      |  | Acil Kurye     |  | Moto Kurye     |          |
|  | Premium kurye  |  | Acil evrak ve  |  | Gunluk kurye   |          |
|  | hizmeti...     |  | paket...       |  | ihtiyaclari... |          |
|  | [Detay ->]     |  | [Detay ->]     |  | [Detay ->]     |          |
|  | [WA ile Sor]   |  | [WA ile Sor]   |  | [WA ile Sor]   |          |
|  +----------------+  +----------------+  +----------------+           |
|                                                                        |
|  +----------------+  +----------------+                                |
|  | [Moon]         |  | [MapPin]       |                               |
|  | Gece Kurye     |  | Sehirler Arasi |                               |
|  | 7/24 gece      |  | Sehirler arasi |                               |
|  | hizmeti...     |  | gonderim...    |                               |
|  | [Detay ->]     |  | [Detay ->]     |                               |
|  | [WA ile Sor]   |  | [WA ile Sor]   |                               |
|  +----------------+  +----------------+                                |
|                                                                        |
+========================================================================+

+========================================================================+
|                        NEDEN VIP KURYE?                                |
|  [Koyu arka plan #0D0D0D]                                             |
|                                                                        |
|  [Shield]  Sigortali Teslimat   [Clock] Dakikalar Icinde              |
|            Tum gonderileriniz           Hizli teslimat                 |
|            sigortalidir.                garantisi.                     |
|                                                                        |
|  [Users]   Profesyonel Ekip     [Award] Musteri Memnuniyeti          |
|            Deneyimli ve                 %98 memnuniyet                 |
|            egitimli kuryeler.           oranina sahibiz.              |
|                                                                        |
|  [Lock]    Guvenli Tasima        [Truck] Genis Filo                   |
|            Ozel ambalaj ve              Her turlu gonderi              |
|            tasima standartlari.         icin uygun arac.              |
|                                                                        |
+========================================================================+

+========================================================================+
|                      MUSTERI YORUMLARI                                 |
|  [Koyu arka plan devam]                                               |
|                                                                        |
|  +--------------+  +--------------+  +--------------+                 |
|  | ★★★★★       |  | ★★★★★       |  | ★★★★★       |                 |
|  | "Yorum..."   |  | "Yorum..."   |  | "Yorum..."   |                |
|  | [Av] Ali K.  |  | [Av] Selin M.|  | [Av] Burak T.|                |
|  | Avukat       |  | E-ticaret    |  | Isletme      |                |
|  +--------------+  +--------------+  +--------------+                 |
|                                                                        |
|              [<]  o  o  o  [>]                                        |
|                                                                        |
+========================================================================+

+========================================================================+
|                     HIZMET BOLGELERI                                    |
|         "Istanbul'un Her Yerine Kurye Hizmeti"                         |
|                                                                        |
|  [Besiktas] [Sisli] [Kadikoy] [Uskudar] [Beylikduzu]                 |
|  [Bakirkoy] [Fatih] [Maltepe] [Sariyer] [Atasehir]                   |
|  [Umraniye] [Pendik] [Kartal] [Tuzla]   [Beyoglu]                    |
|                                                                        |
+========================================================================+

+========================================================================+
|                     PARTNER LOGOLARI                                   |
|                                                                        |
|   [Logo1]  [Logo2]  [Logo3]  [Logo4]  [Logo5]  [Logo6]  →            |
|                    (kayan serit)                                       |
|                                                                        |
+========================================================================+

+========================================================================+
|                  SSS (SIK SORULAN SORULAR)                             |
|                                                                        |
|  [v] Kurye ne kadar surede gelir?                                     |
|      15-45 dakika icinde...                                            |
|  [>] Gece saatlerinde hizmet var mi?                                  |
|  [>] Gonderim sigortali mi?                                           |
|  [>] Ucretlendirme nasil yapiliyor?                                   |
|  [>] Sehirler arasi gonderi mumkun mu?                                |
|                                                                        |
+========================================================================+

+========================================================================+
|                  ILETISIM + HARITA                                      |
|                                                                        |
|  +----------------------------+  +----------------------------+       |
|  |  HEMEN KURYE CAGIRIN      |  |                            |       |
|  |                            |  |     [Google Maps]          |       |
|  |  [Ad Soyad] [Telefon*]    |  |     Koyu tema harita       |       |
|  |  [E-posta]  [Hizmet v]    |  |                            |       |
|  |  [Alis Adr] [Teslim Adr]  |  |                            |       |
|  |  [Ek Not...............]   |  |     Adres, Tel, WA        |       |
|  |                            |  |     Calisma: 7/24          |       |
|  |  [=== GONDER ===]         |  |     [Yol Tarifi Al]        |       |
|  |  veya arayin: 0212...     |  |                            |       |
|  +----------------------------+  +----------------------------+       |
|                                                                        |
+========================================================================+

+========================================================================+
|                          FOOTER                                        |
|  [Logo]   Hizli Erisim  |  Hizmetler      |  Iletisim                |
|           linkler        |  hizmet linkleri |  adres, tel, mail       |
|  [Facebook] [Instagram] [X] [LinkedIn]                                |
|  ─────────────────────────────────────────                             |
|  (c) 2026 VIP Motorlu Kurye | Gizlilik | KVKK                        |
+========================================================================+

                                                       +---------+
                                                       |  [WA]   | ← Sticky
                                                       +---------+   WhatsApp
```

---

### 5.2 Hizmet Detay Sayfasi Wireframe

```
+========================================================================+
|                           NAVBAR                                       |
+========================================================================+

+========================================================================+
|                    SAYFA HERO (Kompakt)                                 |
|  [Koyu arka plan]                                                      |
|                                                                        |
|  Breadcrumb: Ana Sayfa > Hizmetler > VIP Kurye                        |
|                                                                        |
|           VIP KURYE HIZMETI                                            |
|  Ozel ve degerli gonderileriniz icin premium kurye.                    |
|                                                                        |
|  [=== HEMEN KURYE CAGIR ===]  [WhatsApp ile Ulasin]                  |
|                                                                        |
+========================================================================+

+========================================================================+
|                    HIZMET DETAY                                        |
|                                                                        |
|  +----------------------------+  +----------------------------+       |
|  |                            |  |                            |       |
|  |    [Hizmet Gorseli]        |  |  VIP Kurye Nedir?          |       |
|  |    Profesyonel kurye       |  |                            |       |
|  |    fotografi               |  |  Detayli aciklama          |       |
|  |                            |  |  paragraflari...           |       |
|  |                            |  |                            |       |
|  |                            |  |  ✓ Ozel ambalajlama        |       |
|  |                            |  |  ✓ Sigortali tasima        |       |
|  |                            |  |  ✓ Anlak takip             |       |
|  |                            |  |  ✓ Oncelikli teslimat      |       |
|  |                            |  |                            |       |
|  |                            |  |  [=== TEKLIF ALIN ===]     |       |
|  +----------------------------+  +----------------------------+       |
|                                                                        |
+========================================================================+

+========================================================================+
|                    NASIL CALISIR?                                       |
|                                                                        |
|   1. Talep            2. Eslestirme      3. Teslim Alma               |
|   [Phone ikon]        [Users ikon]       [Package ikon]               |
|   WhatsApp veya       En yakin VIP       Kuryemiz                     |
|   formla bize         kuryemiz size      gonderinizi                  |
|   ulasin.             atanir.            teslim alir.                 |
|                                                                        |
|   4. Guvenli Tasima   5. Teslimat                                     |
|   [Shield ikon]       [CheckCircle ikon]                              |
|   Ozel ambalajla      Aliciya guvenli                                 |
|   tasinir.            teslim edilir.                                  |
|                                                                        |
+========================================================================+

+========================================================================+
|                    FIYATLANDIRMA / PAKETLER                            |
|                                                                        |
|  +----------------+  +------------------+  +----------------+         |
|  | STANDART       |  | ONCELIKLI ★      |  | PREMIUM        |        |
|  | Ayni gun       |  | 2 saat icinde    |  | 45 dk icinde   |        |
|  | teslimat       |  | teslimat         |  | teslimat       |        |
|  |                |  |                  |  |                |         |
|  | [Teklif Al]    |  | [Teklif Al]      |  | [Teklif Al]    |        |
|  +----------------+  +------------------+  +----------------+         |
|                                                                        |
+========================================================================+

+========================================================================+
|                    ILGILI HIZMETLER                                     |
|                                                                        |
|  +--------------+  +--------------+  +--------------+                 |
|  | Acil Kurye   |  | Moto Kurye   |  | Gece Kurye   |                |
|  +--------------+  +--------------+  +--------------+                 |
|                                                                        |
+========================================================================+

+========================================================================+
|                    CTA BANNER (Tam Genislik)                           |
|  [Sari arka plan]                                                      |
|                                                                        |
|  Gonderinizi hemen yola cikaralim!                                     |
|  [=== KURYE CAGIR ===]   [0212 XXX XX XX]                             |
|                                                                        |
+========================================================================+

+========================================================================+
|                          FOOTER                                        |
+========================================================================+
```

---

### 5.3 Blog Sayfasi Wireframe

```
+========================================================================+
|                           NAVBAR                                       |
+========================================================================+

+========================================================================+
|                      BLOG HERO (Kompakt)                               |
|  [Koyu arka plan]                                                      |
|                                                                        |
|              BLOG & REHBERLER                                          |
|  Kurye hizmetleri, lojistik ipuclari ve                                |
|  sektorel haberler.                                                    |
|                                                                        |
+========================================================================+

+========================================================================+
|                    KATEGORI FILTRELERI                                  |
|                                                                        |
|  [Tumu] [Kurye Ipuclari] [Lojistik] [Is Dunyasi] [Haberler]          |
|                                                                        |
+========================================================================+

+========================================================================+
|                    ONE CIKAN YAZI (Featured)                            |
|                                                                        |
|  +----------------------------+  +----------------------------+       |
|  |                            |  |  [Kurye Ipuclari]          |       |
|  |    [Buyuk Gorsel]          |  |                            |       |
|  |                            |  |  Istanbul'da Kurye         |       |
|  |                            |  |  Secerken Dikkat           |       |
|  |                            |  |  Etmeniz Gerekenler        |       |
|  |                            |  |                            |       |
|  |                            |  |  Ozet paragraf burada...   |       |
|  |                            |  |                            |       |
|  |                            |  |  17 Mart 2026 · 6 dk       |       |
|  |                            |  |  [Devamini Oku →]          |       |
|  +----------------------------+  +----------------------------+       |
|                                                                        |
+========================================================================+

+========================================================================+
|                    BLOG YAZILARI GRID                                   |
|                                                                        |
|  +--------------+  +--------------+  +--------------+                 |
|  | [Gorsel]     |  | [Gorsel]     |  | [Gorsel]     |                |
|  | [Kategori]   |  | [Kategori]   |  | [Kategori]   |                |
|  | Baslik       |  | Baslik       |  | Baslik       |                |
|  | Tarih · Sure |  | Tarih · Sure |  | Tarih · Sure |                |
|  | [Oku →]      |  | [Oku →]      |  | [Oku →]      |                |
|  +--------------+  +--------------+  +--------------+                 |
|                                                                        |
|  +--------------+  +--------------+  +--------------+                 |
|  | [Gorsel]     |  | [Gorsel]     |  | [Gorsel]     |                |
|  | [Kategori]   |  | [Kategori]   |  | [Kategori]   |                |
|  | Baslik       |  | Baslik       |  | Baslik       |                |
|  | Tarih · Sure |  | Tarih · Sure |  | Tarih · Sure |                |
|  | [Oku →]      |  | [Oku →]      |  | [Oku →]      |                |
|  +--------------+  +--------------+  +--------------+                 |
|                                                                        |
|           [<  1  2  3  ...  10  >]  Sayfalama                         |
|                                                                        |
+========================================================================+

+========================================================================+
|                    BULTEN KAYDI CTA                                     |
|  [Koyu arka plan]                                                      |
|                                                                        |
|  Kurye dunyasindan haberdar olun!                                      |
|  [E-posta adresiniz...] [ABONE OL]                                    |
|                                                                        |
+========================================================================+

+========================================================================+
|                          FOOTER                                        |
+========================================================================+
```

---

## 6. MOBIL WIREFRAME NOTLARI

### Genel Responsive Kurallar

| Kural                        | Aciklama                                       |
|------------------------------|------------------------------------------------|
| Tek Kolon                    | Tum section'lar mobilde tek kolon               |
| Tam Genislik Butonlar        | CTA butonlari `w-full`                          |
| Kucuk Padding                | Container padding `16px` (p-4)                  |
| Kucuk Font                   | Mobil tipografi olcegi uygulanir                 |
| Touch Hedefi                 | Min `44px x 44px` tum tiklanabilir alanlar      |
| Yatay Scroll                 | Hizmet kartlari horizontal scroll yapabilir     |
| Stack Siralama               | Mobilde gorsel ust, metin alt                   |
| Metrik Grid                  | 2x2 grid olarak dizilir                         |
| Smooth Scroll                | Ici linkler `scroll-behavior: smooth`           |

### Mobil Navbar
```
+----------------------------------+
| [Logo]              [Hamburger]  |
+----------------------------------+

Acik Hali (Tam Ekran):
+----------------------------------+
|                        [X]       |
|                                  |
|         Ana Sayfa                |
|         Hizmetler  >             |
|           VIP Kurye              |
|           Acil Kurye             |
|           Moto Kurye             |
|           Gece Kurye             |
|           Sehirler Arasi         |
|         Hakkimizda               |
|         Blog                     |
|         SSS                      |
|                                  |
|    [===== KURYE CAGIR =====]     |
|                                  |
|    [Tel]  0212 XXX XX XX         |
|    [WA]   WhatsApp ile Yazin     |
+----------------------------------+
```

---

## 7. ANIMASYON VE MIKRO-ETKILESIM (Framer Motion)

### Animasyon Kurallar
- **Kutuphane:** Framer Motion 12.x
- **Performans:** Yalnizca `transform` ve `opacity` animate edilir
- **Erisebilirlik:** `prefers-reduced-motion: reduce` → tum animasyonlar devre disi
- **Mobil:** Animasyonlar hafifletilir (daha kisa sure, daha az efekt)

### Animasyon Tablosu

| Element                | Animasyon                    | Tetikleyici        | Sure   | Delay    |
|------------------------|------------------------------|---------------------|--------|----------|
| Hero baslik            | `fadeIn + slideUp(30px)`     | Sayfa yuklenme      | 600ms  | 0ms      |
| Hero alt baslik        | `fadeIn + slideUp(20px)`     | Sayfa yuklenme      | 600ms  | 150ms    |
| Hero CTA butonlari     | `fadeIn + slideUp(20px)`     | Sayfa yuklenme      | 600ms  | 300ms    |
| Hero metrikleri        | `fadeIn + slideUp`           | Sayfa yuklenme      | 600ms  | 450ms    |
| Metrik sayilari        | CountUp (0 → hedef)         | `whileInView`       | 2000ms | 0ms      |
| Hizmet kartlari        | `fadeIn` (staggered)         | `whileInView`       | 400ms  | i*100ms  |
| Neden biz ogeleri      | `fadeIn + slideLeft/Right`   | `whileInView`       | 500ms  | i*100ms  |
| Testimonial gecis      | `slideX + fadeIn`            | Otomatik / tikla    | 500ms  | -        |
| Partner logolari       | CSS marquee (surekli)        | Otomatik            | 30s    | -        |
| SSS accordion          | `height: 0→auto + fadeIn`    | Tikla               | 300ms  | -        |
| WhatsApp butonu        | CSS pulse                    | Surekli             | 2s     | 3s cycle |
| Navbar golge           | `boxShadow` gecisi           | Scroll > 10px       | 300ms  | -        |
| Kart hover             | `translateY(-6px) + shadow`  | Hover               | 200ms  | -        |
| CTA buton hover        | `scale(1.02) + shadow`       | Hover               | 200ms  | -        |
| Sayfa gecisleri        | `fadeIn`                     | Route degisimi      | 300ms  | -        |

### Framer Motion Ornek Kullanim

```tsx
// whileInView ile gorunume girdiginde tetikleme
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-50px" }}
  transition={{ duration: 0.6, ease: "easeOut" }}
>
```

---

## 8. ERISEBILIRLIK (A11Y)

| Kural                          | Detay                                                    |
|--------------------------------|----------------------------------------------------------|
| Renk Kontrasti                 | WCAG 2.1 AA (min 4.5:1 metin, 3:1 buyuk metin)          |
| Sari Metin Yasagi              | Beyaz bg uzerinde sari metin kullanilmaz                 |
| Focus Halkasi                  | `ring-2 ring-accent ring-offset-2` tum interaktif elemanlarda |
| Alt Metin                      | Tum gorsellerde anlamli `alt` attribute                  |
| Klavye Navigasyonu             | Tab ile tum interaktif elemanlara erisim                 |
| ARIA Rolleri                   | Carousel, accordion, modal, hamburger menu icin uygun roller |
| Skip Link                      | "Ana icerge atla" gizli link (Tab ile gorunur)           |
| Semantic HTML                  | `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`  |
| Min Font                       | `14px` (Caption), tercihen `16px+`                       |
| Touch Hedefi                   | Min `44px x 44px`                                        |
| Reduced Motion                 | `prefers-reduced-motion` medya sorgusuna uyum            |
| Schema Markup                  | LocalBusiness, FAQPage, BreadcrumbList JSON-LD           |

---

## 9. TAILWIND CSS TASARIM TOKENLARI

```ts
// tailwind.config.ts icinde kullanilacak ozel token'lar
const config = {
  theme: {
    extend: {
      colors: {
        primary: '#0D0D0D',
        'primary-light': '#1A1A1A',
        accent: '#FFD60A',
        'accent-dark': '#E6C009',
        'accent-light': '#FFF8D6',
        whatsapp: '#25D366',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      maxWidth: {
        container: '1280px',
      },
      boxShadow: {
        'accent-sm': '0 2px 8px rgba(255,214,10,0.2)',
        'accent-md': '0 4px 14px rgba(255,214,10,0.25)',
        'accent-lg': '0 6px 20px rgba(255,214,10,0.35)',
        'whatsapp': '0 4px 20px rgba(37,211,102,0.4)',
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'whatsapp-pulse': 'whatsapp-pulse 2s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'whatsapp-pulse': {
          '0%': { boxShadow: '0 0 0 0 rgba(37,211,102,0.5)' },
          '70%': { boxShadow: '0 0 0 18px rgba(37,211,102,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(37,211,102,0)' },
        },
      },
    },
  },
}
```

### CSS Degiskenleri (globals.css)

```css
:root {
  --color-primary: #0D0D0D;
  --color-primary-light: #1A1A1A;
  --color-accent: #FFD60A;
  --color-accent-dark: #E6C009;
  --color-accent-light: #FFF8D6;
  --color-white: #FFFFFF;
  --color-whatsapp: #25D366;

  --font-sans: 'Inter', system-ui, -apple-system, sans-serif;

  --navbar-h-desktop: 80px;
  --navbar-h-mobile: 64px;
  --container-max: 1280px;

  --transition-fast: 200ms ease-out;
  --transition-normal: 300ms ease-out;
}
```

---

## 10. SAYFA YAPISI VE URL HARITASI

| Sayfa               | URL Yolu                     | Temel Bilesenler                                                    |
|---------------------|------------------------------|----------------------------------------------------------------------|
| Ana Sayfa           | `/`                          | Hero, Metrikler, Hizmetler, Neden Biz, Yorumlar, Bolgeler, Partnerlar, SSS, Iletisim+Harita, Footer |
| VIP Kurye           | `/vip-kurye`                 | Hizmet Hero, Detay, Nasil Calisir, Fiyat, Ilgili, CTA              |
| Acil Kurye          | `/acil-kurye`                | Ayni hizmet sablonu                                                 |
| Moto Kurye          | `/moto-kurye`                | Ayni hizmet sablonu                                                 |
| Gece Kurye          | `/gece-kurye`                | Ayni hizmet sablonu                                                 |
| Sehirler Arasi      | `/sehirler-arasi-kurye`      | Ayni hizmet sablonu                                                 |
| Hakkimizda          | `/hakkimizda`                | Hikaye, Degerler, Ekip, Metrikler                                   |
| Blog Listesi        | `/blog`                      | Filtreler, Featured, Grid, Sayfalama, Bulten CTA                   |
| Blog Detay          | `/blog/[slug]`               | Icerik, Yazar, Ilgili Yazilar, Paylasim                            |
| SSS                 | `/sss`                       | Accordion, CTA                                                      |
| Iletisim            | `/iletisim`                  | Form, Harita, Bilgiler                                               |
| Bolge Sayfasi       | `/istanbul/[ilce]`           | Bolge hero, hizmetler, SEO icerik                                   |

---

## 11. GORSEL STIL REHBERI

### Fotograf Stili
- **Tema:** Profesyonel, dinamik, guven veren
- **Konular:** Motosikletli kuryeler, hizli teslimat anlari, paket teslim eden kuryeler
- **Isik:** Dogal veya studyo, sicak tonlar
- **Renk Tonu:** Siyah-sari uyumlu, kontrasti yuksek
- **Aspect Ratio:** Kartlarda `16:9`, Hero `21:9`, Detay `4:3`
- **Gorsel Kaynak:** Stok fotograf (satin alinmis lisans) veya ozel cekim

### Ikon Stili
- **Set:** Lucide React (tree-shakeable)
- **Stil:** Outline / Line
- **Stroke Width:** `1.5px`
- **Boyutlar:** `16px` (kucuk), `20px` (orta), `24px` (standart), `40-48px` (buyuk/metrik)
- **Renk:** Aksan alanlarda `#FFD60A`, notr alanlarda `#525252`

### Logo Kullanim
- **Ana Logo:** Siyah arka plan uzerinde beyaz + sari aksan
- **Alternatif:** Beyaz arka plan uzerinde siyah + sari aksan
- **Min Boyut:** Genislik `120px`
- **Koruma Alani:** Logo etrafinda minimum logo yuksekliginin %50'si kadar bos alan

---

*Bu tasarim sistemi, VIP Motorlu Kurye web sitesinin tutarli, profesyonel ve donusum odakli bir gorunume sahip olmasi icin frontend gelistirme surecinde referans olarak kullanilacaktir. Tailwind CSS token'lari ve Framer Motion animasyon tanimlari dogrudan koda aktarilabilir formattadir.*
