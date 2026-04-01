'use client'

import { useEffect, useRef, useState } from 'react'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function GoogleMapSection() {
  const [isVisible, setIsVisible] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' }
    )
    if (containerRef.current) observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="bg-neutral-50 py-16">
      <Container>
        <SectionHeading title="Konumumuz" subtitle="Bizi ziyaret edin" />
        <div
          ref={containerRef}
          className="relative h-[400px] w-full overflow-hidden rounded-xl shadow-lg"
        >
          {isVisible ? (
            <iframe
              src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3008.5!2d28.9877!3d41.0602!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDAzJzM2LjciTiAyOMKwNTknMTUuNyJF!5e0!3m2!1str!2str!4v1`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="VIP Motorlu Kurye Konum"
            />
          ) : (
            <div className="flex h-full w-full animate-pulse items-center justify-center bg-neutral-50">
              <span className="text-neutral-400">Harita yukleniyor...</span>
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}
