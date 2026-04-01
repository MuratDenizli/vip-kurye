import Link from 'next/link'
import { Phone, MessageCircle } from 'lucide-react'
import { SITE_CONFIG, getWhatsAppUrl, WHATSAPP_MESSAGES } from '@/lib/constants'
import { services } from '@/data/services'
import MobileMenu from './MobileMenu'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-primary shadow-lg">
      {/* Top bar */}
      <div className="border-b border-neutral-700 bg-neutral-900">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-sm sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <a
              href={`tel:${SITE_CONFIG.phone.replace(/\s/g, '')}`}
              className="flex items-center gap-1 text-neutral-400 transition-colors hover:text-accent"
            >
              <Phone className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{SITE_CONFIG.phone}</span>
            </a>
          </div>
          <span className="text-accent font-medium">7/24 Hizmet</span>
        </div>
      </div>

      {/* Main nav */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="text-xl font-extrabold text-white">
          <span className="text-accent">VIP</span> Motorlu Kurye
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 lg:flex">
          <Link href="/" className="text-sm font-medium text-white transition-colors hover:text-accent">
            Ana Sayfa
          </Link>
          <div className="group relative">
            <button className="text-sm font-medium text-white transition-colors hover:text-accent">
              Hizmetler
            </button>
            <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
              <div className="w-56 rounded-lg bg-white py-2 shadow-xl">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/${service.slug}`}
                    className="block px-4 py-2 text-sm text-neutral-700 transition-colors hover:bg-accent-light hover:text-primary"
                  >
                    {service.shortTitle}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Link href="/blog" className="text-sm font-medium text-white transition-colors hover:text-accent">
            Blog
          </Link>
          <a
            href={getWhatsAppUrl(WHATSAPP_MESSAGES.default)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-accent-hover"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </nav>

        <MobileMenu />
      </div>
    </header>
  )
}
