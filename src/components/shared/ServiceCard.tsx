import Link from 'next/link'
import { Crown, Zap, Moon, Bike, MapPin, type LucideIcon } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { WhatsAppButton } from './WhatsAppButton'
import type { Service } from '@/types'

const iconMap: Record<string, LucideIcon> = {
  Crown,
  Zap,
  Moon,
  Bike,
  MapPin,
}

interface ServiceCardProps {
  service: Service
}

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = iconMap[service.icon] || Crown

  return (
    <Card className="flex flex-col">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-accent-light">
        <Icon className="h-7 w-7 text-primary" />
      </div>
      <h3 className="mb-2 text-xl font-bold text-primary">{service.shortTitle}</h3>
      <p className="mb-4 flex-1 text-neutral-700">{service.shortDescription}</p>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Link
          href={`/${service.slug}`}
          className="inline-flex items-center justify-center rounded-lg border-2 border-accent px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-accent-light"
        >
          Detayli Bilgi
        </Link>
        <WhatsAppButton message={service.whatsappMessage} size="sm">
          WhatsApp
        </WhatsAppButton>
      </div>
    </Card>
  )
}
