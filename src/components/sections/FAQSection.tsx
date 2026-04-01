import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Accordion } from '@/components/ui/Accordion'
import { FAQSchema } from '@/components/seo/FAQSchema'
import type { FAQ } from '@/types'

interface FAQSectionProps {
  faqs: FAQ[]
  title?: string
  subtitle?: string
}

export function FAQSection({
  faqs,
  title = 'Sikca Sorulan Sorular',
  subtitle = 'Merak ettiginiz sorularin yanitlari',
}: FAQSectionProps) {
  return (
    <section className="py-16 md:py-20">
      <FAQSchema faqs={faqs} />
      <Container>
        <SectionHeading title={title} subtitle={subtitle} />
        <div className="mx-auto max-w-3xl">
          <Accordion items={faqs} />
        </div>
      </Container>
    </section>
  )
}
