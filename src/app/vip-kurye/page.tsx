import { generatePageMetadata } from '@/lib/metadata'
import { ServicePageTemplate } from '@/components/sections/ServicePageTemplate'
import { services } from '@/data/services'
import { vipKuryeFaqs } from '@/data/faq'

const service = services.find((s) => s.slug === 'vip-kurye')!

export const metadata = generatePageMetadata({
  title: 'VIP Kurye Hizmeti - Oncelikli ve Sigortali Teslimat',
  description:
    'Istanbul VIP motorlu kurye hizmeti. Ozel paketleme, sigortali teslimat ve oncelikli tasimacilik. Degerli gonderileriniz icin 7/24 hizmetinizdeyiz.',
  path: '/vip-kurye',
})

export default function VipKuryePage() {
  return <ServicePageTemplate service={service} faqs={vipKuryeFaqs} />
}
