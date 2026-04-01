import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ServiceCard } from '@/components/shared/ServiceCard'
import { services } from '@/data/services'

export function ServicesGrid() {
  return (
    <section className="bg-neutral-50 py-16 md:py-20">
      <Container>
        <SectionHeading
          title="Hizmetlerimiz"
          subtitle="Ihtiyaciniza uygun kurye hizmetini secin"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </Container>
    </section>
  )
}
