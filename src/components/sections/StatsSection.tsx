'use client'

import { useEffect, useRef, useState } from 'react'
import { Container } from '@/components/ui/Container'
import { Package, Users, Clock, ThumbsUp } from 'lucide-react'

const stats = [
  { icon: Clock, value: 10, suffix: '+', label: 'Yil Deneyim' },
  { icon: Package, value: 50000, suffix: '+', label: 'Basarili Teslimat' },
  { icon: Users, value: 3000, suffix: '+', label: 'Mutlu Musteri' },
  { icon: ThumbsUp, value: 99, suffix: '%', label: 'Memnuniyet Orani' },
]

function formatNumber(n: number): string {
  if (n >= 1000) return `${Math.floor(n / 1000)}K`
  return String(n)
}

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const duration = 2000
          const steps = 60
          const increment = target / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= target) {
              setCount(target)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return (
    <div ref={ref} className="text-4xl font-extrabold text-accent md:text-5xl">
      {formatNumber(count)}{suffix}
    </div>
  )
}

export function StatsSection() {
  return (
    <section className="bg-primary py-16">
      <Container>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <stat.icon className="mx-auto mb-3 h-8 w-8 text-accent" />
              <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              <p className="mt-2 text-sm text-neutral-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
