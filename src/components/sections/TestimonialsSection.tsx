import { Star } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { testimonials } from '@/data/testimonials'

export function TestimonialsSection() {
  return (
    <section className="bg-neutral-50 py-16 md:py-20">
      <Container>
        <SectionHeading
          title="Musteri Yorumlari"
          subtitle="Musterilerimiz ne diyor?"
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} hover={false}>
              <div className="mb-3 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < testimonial.rating
                        ? 'fill-accent text-accent'
                        : 'text-neutral-400'
                    }`}
                  />
                ))}
              </div>
              <p className="mb-4 text-neutral-700">&ldquo;{testimonial.comment}&rdquo;</p>
              <div>
                <p className="font-semibold text-primary">{testimonial.name}</p>
                <p className="text-sm text-neutral-400">{testimonial.company}</p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  )
}
