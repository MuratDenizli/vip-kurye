import { generatePageMetadata } from '@/lib/metadata'
import { ServicePageTemplate } from '@/components/sections/ServicePageTemplate'
import { services } from '@/data/services'
import { motoKuryeFaqs } from '@/data/faq'

const service = services.find((s) => s.slug === 'moto-kurye')!

export const metadata = generatePageMetadata({
  title: 'Moto Kurye Hizmeti - Trafikte En Hizli Cozum',
  description:
    'Istanbul moto kurye hizmeti. Trafikte avantajli, hizli ve ekonomik belge ve paket teslimat. Profesyonel moto kurye ekibi ile 7/24 hizmet.',
  path: '/moto-kurye',
})

export default function MotoKuryePage() {
  return <ServicePageTemplate service={service} faqs={motoKuryeFaqs} />
}
