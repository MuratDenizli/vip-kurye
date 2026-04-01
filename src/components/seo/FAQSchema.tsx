import { generateFAQSchema } from '@/lib/schema'
import { JsonLd } from './JsonLd'

interface FAQSchemaProps {
  faqs: { question: string; answer: string }[]
}

export function FAQSchema({ faqs }: FAQSchemaProps) {
  return <JsonLd data={generateFAQSchema(faqs)} />
}
