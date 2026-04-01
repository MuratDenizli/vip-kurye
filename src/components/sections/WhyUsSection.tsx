import { Shield, Clock, Award, Headphones, Truck, MapPin } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

const reasons = [
  {
    icon: Clock,
    title: 'Hizli Teslimat',
    description: 'Istanbul ici 1 saat, acil gonderilerde 30 dakika teslimat garantisi.',
  },
  {
    icon: Shield,
    title: 'Sigortali Tasima',
    description: 'Tum gonderileriniz sigorta kapsaminda guvenle tasinir.',
  },
  {
    icon: Headphones,
    title: '7/24 Destek',
    description: 'Gece gunduz, hafta sonu ve tatillerde kesintisiz hizmet.',
  },
  {
    icon: Award,
    title: 'Profesyonel Ekip',
    description: 'Deneyimli ve egitimli kurye kadromuz ile guvenilir hizmet.',
  },
  {
    icon: Truck,
    title: 'Genis Filo',
    description: 'Motosiklet ve arac filomuz ile her turlu gonderiye cozum.',
  },
  {
    icon: MapPin,
    title: 'Canli Takip',
    description: 'GPS ile gonderinizin konumunu anlik olarak takip edin.',
  },
]

export function WhyUsSection() {
  return (
    <section className="py-16 md:py-20">
      <Container>
        <SectionHeading
          title="Neden VIP Motorlu Kurye?"
          subtitle="Binlerce musteri ve isletmenin tercihi"
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <div key={reason.title} className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent-light">
                <reason.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-primary">{reason.title}</h3>
              <p className="text-neutral-700">{reason.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
