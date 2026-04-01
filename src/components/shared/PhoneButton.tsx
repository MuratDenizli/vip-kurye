import { Phone } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants'

interface PhoneButtonProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export function PhoneButton({ className = '', size = 'md' }: PhoneButtonProps) {
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  return (
    <a
      href={`tel:${SITE_CONFIG.phone.replace(/\s/g, '')}`}
      className={`inline-flex items-center gap-2 rounded-lg border-2 border-accent bg-transparent font-semibold text-white transition-all duration-200 hover:bg-accent hover:text-primary ${sizes[size]} ${className}`}
    >
      <Phone className="h-5 w-5" />
      Hemen Ara
    </a>
  )
}
