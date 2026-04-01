import { WhatsAppButton } from '@/components/shared/WhatsAppButton'
import { PhoneButton } from '@/components/shared/PhoneButton'
import { WHATSAPP_MESSAGES } from '@/lib/constants'
import { Container } from '@/components/ui/Container'

export function HeroSection() {
  return (
    <section className="relative bg-primary py-20 md:py-28">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-neutral-900" />
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mb-4 inline-block rounded-full bg-accent-light px-4 py-1 text-sm font-semibold text-primary">
            7/24 Hizmet
          </span>
          <h1 className="mb-6 text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-6xl">
            Istanbul&apos;un En Hizli{' '}
            <span className="text-accent">Motorlu Kurye</span> Hizmeti
          </h1>
          <p className="mb-8 text-lg text-neutral-400 md:text-xl">
            VIP Motorlu Kurye ile gonderilerinizi guvenle ve en hizli sekilde
            teslim ediyoruz. Istanbul ici 1 saat, acil gonderilerde 30 dakika
            teslimat garantisi.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <WhatsAppButton message={WHATSAPP_MESSAGES.default} size="lg">
              Hemen Kurye Cagir
            </WhatsAppButton>
            <PhoneButton size="lg" />
          </div>
          <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { value: '10+', label: 'Yil Deneyim' },
              { value: '50K+', label: 'Teslimat' },
              { value: '7/24', label: 'Hizmet' },
              { value: '%99', label: 'Memnuniyet' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-extrabold text-accent">{stat.value}</div>
                <div className="mt-1 text-sm text-neutral-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
