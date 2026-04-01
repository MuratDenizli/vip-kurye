import { generatePageMetadata } from '@/lib/metadata'
import { ServicePageTemplate } from '@/components/sections/ServicePageTemplate'
import { services } from '@/data/services'
import { geceKuryeFaqs } from '@/data/faq'

const service = services.find((s) => s.slug === 'gece-kurye')!

export const metadata = generatePageMetadata({
  title: 'Gece Kurye Hizmeti - 7/24 Kesintisiz Kurye',
  description:
    'Istanbul gece kurye hizmeti. Mesai saatleri disinda da guvenilir kurye hizmeti. Hastane, eczane ve acil belge teslimat. 7/24 hizmetinizdeyiz.',
  path: '/gece-kurye',
})

export default function GeceKuryePage() {
  return <ServicePageTemplate service={service} faqs={geceKuryeFaqs} />
}
