import { generatePageMetadata } from '@/lib/metadata'
import { ServicePageTemplate } from '@/components/sections/ServicePageTemplate'
import { services } from '@/data/services'
import { acilKuryeFaqs } from '@/data/faq'

const service = services.find((s) => s.slug === 'acil-kurye')!

export const metadata = generatePageMetadata({
  title: 'Acil Kurye Hizmeti - En Hizli Teslimat Garantisi',
  description:
    'Istanbul acil kurye hizmeti. Ilce ici 30 dakika, il ici 1 saat teslimat garantisi. 7/24 acil kurye hizmeti icin hemen arayin.',
  path: '/acil-kurye',
})

export default function AcilKuryePage() {
  return <ServicePageTemplate service={service} faqs={acilKuryeFaqs} />
}
