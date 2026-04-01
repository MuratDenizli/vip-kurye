import { generatePageMetadata } from '@/lib/metadata'
import { ServicePageTemplate } from '@/components/sections/ServicePageTemplate'
import { services } from '@/data/services'
import { sehirlerArasiFaqs } from '@/data/faq'

const service = services.find((s) => s.slug === 'sehirler-arasi-kurye')!

export const metadata = generatePageMetadata({
  title: 'Sehirler Arasi Kurye - Turkiye Geneli Kurye Hizmeti',
  description:
    'Istanbul sehirler arasi kurye hizmeti. Ankara, Izmir, Bursa ve tum Turkiye geneline guvenli ve sigortali kurye teslimat. Ayni gun teslim secenegi.',
  path: '/sehirler-arasi-kurye',
})

export default function SehirlerArasiKuryePage() {
  return <ServicePageTemplate service={service} faqs={sehirlerArasiFaqs} />
}
