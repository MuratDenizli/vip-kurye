import { Container } from '@/components/ui/Container'
import { WhatsAppButton } from '@/components/shared/WhatsAppButton'
import { PhoneButton } from '@/components/shared/PhoneButton'

interface CTASectionProps {
  title?: string
  subtitle?: string
  whatsappMessage: string
  ctaText?: string
}

export function CTASection({
  title = 'Hemen Kurye Cagirin',
  subtitle = 'Gonderileriniz icin en hizli ve guvenilir cozum. 7/24 hizmetinizdeyiz.',
  whatsappMessage,
  ctaText = 'WhatsApp ile Ulasin',
}: CTASectionProps) {
  return (
    <section className="bg-primary py-16">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">{title}</h2>
          <p className="mb-8 text-lg text-neutral-400">{subtitle}</p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <WhatsAppButton message={whatsappMessage} size="lg">
              {ctaText}
            </WhatsAppButton>
            <PhoneButton size="lg" />
          </div>
        </div>
      </Container>
    </section>
  )
}
