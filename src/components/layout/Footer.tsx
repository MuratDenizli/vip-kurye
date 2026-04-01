import Link from 'next/link'
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react'
import { SITE_CONFIG, getWhatsAppUrl, WHATSAPP_MESSAGES } from '@/lib/constants'
import { services } from '@/data/services'

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company info */}
          <div>
            <h3 className="mb-4 text-xl font-extrabold text-white">
              <span className="text-accent">VIP</span> Motorlu Kurye
            </h3>
            <p className="mb-4 text-sm text-neutral-400">
              Istanbul ve cevre illerde 7/24 profesyonel motorlu kurye hizmeti.
              Hizli, guvenilir ve sigortali teslimat.
            </p>
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.default)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-whatsapp px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp ile Ulasin
            </a>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 text-lg font-bold text-white">Hizmetlerimiz</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/${service.slug}`}
                    className="text-sm text-neutral-400 transition-colors hover:text-accent"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="mb-4 text-lg font-bold text-white">Hizli Linkler</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-neutral-400 transition-colors hover:text-accent">
                  Ana Sayfa
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-sm text-neutral-400 transition-colors hover:text-accent">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-lg font-bold text-white">Iletisim</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span className="text-sm text-neutral-400">
                  {SITE_CONFIG.address.street}, {SITE_CONFIG.address.district}/{SITE_CONFIG.address.city}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-accent"
                >
                  <Phone className="h-4 w-4 shrink-0 text-accent" />
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-accent"
                >
                  <Mail className="h-4 w-4 shrink-0 text-accent" />
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-neutral-400">
                <Clock className="h-4 w-4 shrink-0 text-accent" />
                7/24 Acik
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-neutral-700 pt-8 text-center text-sm text-neutral-400">
          <p>&copy; {new Date().getFullYear()} VIP Motorlu Kurye. Tum haklari saklidir.</p>
        </div>
      </div>
    </footer>
  )
}
