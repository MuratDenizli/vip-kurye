import { HeroSection } from '@/components/sections/HeroSection'
import { ServicesGrid } from '@/components/sections/ServicesGrid'
import { WhyUsSection } from '@/components/sections/WhyUsSection'
import { StatsSection } from '@/components/sections/StatsSection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { FAQSection } from '@/components/sections/FAQSection'
import { CTASection } from '@/components/sections/CTASection'
import { GoogleMapSection } from '@/components/sections/GoogleMapSection'
import { generalFaqs } from '@/data/faq'
import { WHATSAPP_MESSAGES } from '@/lib/constants'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesGrid />
      <WhyUsSection />
      <StatsSection />
      <TestimonialsSection />
      <FAQSection faqs={generalFaqs} />
      <CTASection
        whatsappMessage={WHATSAPP_MESSAGES.default}
        title="Hemen Kurye Cagirin"
        subtitle="Istanbul'un her noktasina 7/24 hizli ve guvenilir kurye hizmeti. Tek tikla ulasin!"
      />
      <GoogleMapSection />
    </>
  )
}
