import Link from 'next/link'
import { Container } from '@/components/ui/Container'
import { WhatsAppButton } from '@/components/shared/WhatsAppButton'
import { WHATSAPP_MESSAGES } from '@/lib/constants'

export default function NotFound() {
  return (
    <section className="py-20">
      <Container>
        <div className="mx-auto max-w-lg text-center">
          <h1 className="mb-4 text-6xl font-extrabold text-accent">404</h1>
          <h2 className="mb-4 text-2xl font-bold text-primary">Sayfa Bulunamadi</h2>
          <p className="mb-8 text-neutral-700">
            Aradiginiz sayfa mevcut degil veya tasindi. Ana sayfaya donerek
            devam edebilir veya WhatsApp ile bize ulasabilirsiniz.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-primary transition-colors hover:bg-accent-hover"
            >
              Ana Sayfaya Don
            </Link>
            <WhatsAppButton message={WHATSAPP_MESSAGES.default}>
              WhatsApp ile Ulasin
            </WhatsAppButton>
          </div>
        </div>
      </Container>
    </section>
  )
}
