'use client'

import { useState, useEffect } from 'react'
import { MessageCircle } from 'lucide-react'
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from '@/lib/constants'

export default function WhatsAppFAB() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const handleScroll = () => {
      setIsVisible(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <a
      href={getWhatsAppUrl(WHATSAPP_MESSAGES.default)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile iletisime gecin"
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-whatsapp px-5 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:bg-whatsapp-hover hover:shadow-xl ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'
      }`}
    >
      <MessageCircle className="h-6 w-6" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}
