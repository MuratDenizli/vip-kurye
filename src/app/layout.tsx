import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import WhatsAppFAB from '@/components/layout/WhatsAppFAB'
import { LocalBusinessSchema } from '@/components/seo/LocalBusinessSchema'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://vipmotorlukurye.com'),
  title: {
    default: 'VIP Motorlu Kurye | Istanbul Hizli Kurye Hizmeti',
    template: '%s | VIP Motorlu Kurye',
  },
  description:
    'Istanbul ve cevre illerde 7/24 VIP motorlu kurye hizmeti. Acil kurye, gece kurye, moto kurye ve sehirler arasi kurye. Hizli, guvenilir, sigortali teslimat.',
  openGraph: {
    siteName: 'VIP Motorlu Kurye',
    locale: 'tr_TR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr" className={inter.className}>
      <body>
        <LocalBusinessSchema />
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:text-primary">
          Icerige Atla
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <WhatsAppFAB />
      </body>
    </html>
  )
}
