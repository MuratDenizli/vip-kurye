import { MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '@/lib/constants'

interface WhatsAppButtonProps {
  message: string
  children: React.ReactNode
  variant?: 'primary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function WhatsAppButton({
  message,
  children,
  variant = 'primary',
  size = 'md',
  className = '',
}: WhatsAppButtonProps) {
  const baseStyles = 'inline-flex items-center gap-2 font-semibold rounded-lg transition-all duration-200'
  const variants = {
    primary: 'bg-whatsapp hover:bg-whatsapp-hover text-white shadow-md hover:shadow-lg',
    outline: 'border-2 border-whatsapp text-whatsapp hover:bg-green-50',
  }
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  return (
    <a
      href={getWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      <MessageCircle className="h-5 w-5" />
      {children}
    </a>
  )
}
