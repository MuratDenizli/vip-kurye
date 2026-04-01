export interface ContentSection {
  heading: string
  content: string
  items?: string[]
}

export interface Service {
  slug: string
  title: string
  shortTitle: string
  description: string
  shortDescription: string
  icon: string
  features: string[]
  whatsappMessage: string
  seoTitle: string
  seoDescription: string
  contentSections: ContentSection[]
  targetAreas?: string[]
}

export interface FAQ {
  question: string
  answer: string
}

export interface Testimonial {
  name: string
  company: string
  comment: string
  rating: number
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string
  date: string
  category: string
  readTime: number
  image: string
}

export interface Stat {
  label: string
  value: number
  suffix: string
}
