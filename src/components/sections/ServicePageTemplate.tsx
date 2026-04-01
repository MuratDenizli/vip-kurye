import { Check } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { WhatsAppButton } from '@/components/shared/WhatsAppButton'
import { PhoneButton } from '@/components/shared/PhoneButton'
import { FAQSection } from '@/components/sections/FAQSection'
import { CTASection } from '@/components/sections/CTASection'
import { JsonLd } from '@/components/seo/JsonLd'
import { generateServiceSchema, generateBreadcrumbSchema } from '@/lib/schema'
import { SITE_CONFIG } from '@/lib/constants'
import type { Service, FAQ } from '@/types'

interface ServicePageTemplateProps {
  service: Service
  faqs: FAQ[]
}

export function ServicePageTemplate({ service, faqs }: ServicePageTemplateProps) {
  return (
    <>
      <JsonLd
        data={generateServiceSchema({
          name: service.title,
          description: service.description,
          url: `${SITE_CONFIG.baseUrl}/${service.slug}`,
        })}
      />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: 'Ana Sayfa', url: SITE_CONFIG.baseUrl },
          { name: service.shortTitle, url: `${SITE_CONFIG.baseUrl}/${service.slug}` },
        ])}
      />

      {/* Hero */}
      <section className="bg-primary py-16 md:py-20">
        <Container>
          <nav className="mb-6 text-sm text-neutral-400">
            <a href="/" className="hover:text-accent">Ana Sayfa</a>
            <span className="mx-2">/</span>
            <span className="text-accent">{service.shortTitle}</span>
          </nav>
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-3xl font-extrabold text-white md:text-4xl lg:text-5xl">
              {service.title}
            </h1>
            <p className="mb-8 text-lg text-neutral-400">{service.description}</p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <WhatsAppButton message={service.whatsappMessage} size="lg">
                Hemen Teklif Alin
              </WhatsAppButton>
              <PhoneButton size="lg" />
            </div>
          </div>
        </Container>
      </section>

      {/* Features */}
      <section className="py-16">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-8 text-center text-2xl font-bold text-primary md:text-3xl">
              Hizmet Ozellikleri
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {service.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3 rounded-lg bg-neutral-50 p-4"
                >
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <span className="font-medium text-neutral-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Content Sections */}
      {service.contentSections.map((section, index) => (
        <section
          key={index}
          className={`py-12 ${index % 2 === 0 ? 'bg-neutral-50' : 'bg-white'}`}
        >
          <Container>
            <div className="mx-auto max-w-3xl">
              <h2 className="mb-6 text-2xl font-bold text-primary md:text-3xl">
                {section.heading}
              </h2>
              <p className="mb-6 leading-relaxed text-neutral-700">{section.content}</p>
              {section.items && (
                <ul className="space-y-3">
                  {section.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent">
                        <Check className="h-3 w-3 text-primary" />
                      </div>
                      <span className="text-neutral-700">{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Container>
        </section>
      ))}

      {/* Service Areas */}
      {service.targetAreas && service.targetAreas.length > 0 && (
        <section className="py-12">
          <Container>
            <div className="mx-auto max-w-3xl">
              <h2 className="mb-6 text-2xl font-bold text-primary md:text-3xl">
                Hizmet Bolgelerimiz
              </h2>
              <p className="mb-4 text-neutral-700">
                {service.shortTitle} hizmetimiz Istanbul&apos;un 39 ilcesinin tamaminda aktiftir.
                Ozellikle asagidaki bolgelerde yogun hizmet vermekteyiz:
              </p>
              <div className="flex flex-wrap gap-2">
                {service.targetAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full bg-accent-light px-4 py-2 text-sm font-medium text-primary"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* Mid-page CTA */}
      <section className="bg-accent py-12">
        <Container>
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-primary">
                {service.shortTitle} hizmeti icin hemen iletisime gecin
              </h3>
              <p className="mt-1 text-primary/80">
                WhatsApp ile aninda fiyat teklifi alin
              </p>
            </div>
            <WhatsAppButton message={service.whatsappMessage} size="lg">
              WhatsApp ile Ulasin
            </WhatsAppButton>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <FAQSection faqs={faqs} />

      {/* CTA */}
      <CTASection
        whatsappMessage={service.whatsappMessage}
        title={`${service.shortTitle} Hizmeti Alin`}
        subtitle="Hemen WhatsApp ile iletisime gecin, en kisa surede size donelim."
        ctaText="WhatsApp ile Ulasin"
      />
    </>
  )
}
