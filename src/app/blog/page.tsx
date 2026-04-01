import Link from 'next/link'
import { Calendar, Clock } from 'lucide-react'
import { generatePageMetadata } from '@/lib/metadata'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { blogPosts } from '@/data/blog-posts'
import { JsonLd } from '@/components/seo/JsonLd'
import { generateBreadcrumbSchema } from '@/lib/schema'
import { SITE_CONFIG } from '@/lib/constants'

export const metadata = generatePageMetadata({
  title: 'Blog - Kurye Sektoru Haberleri ve Rehberler',
  description:
    'Kurye sektoru hakkinda bilgilendirici yazilar, rehberler ve ipuclari. Istanbul kurye hizmeti, acil kurye, moto kurye ve daha fazlasi.',
  path: '/blog',
})

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: 'Ana Sayfa', url: SITE_CONFIG.baseUrl },
          { name: 'Blog', url: `${SITE_CONFIG.baseUrl}/blog` },
        ])}
      />

      <section className="bg-primary py-12">
        <Container>
          <h1 className="text-center text-3xl font-extrabold text-white md:text-4xl">Blog</h1>
          <p className="mt-4 text-center text-neutral-400">
            Kurye sektoru hakkinda bilgilendirici yazilar ve rehberler
          </p>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {blogPosts.map((post) => (
              <Card key={post.slug}>
                <div className="mb-3 flex items-center gap-4 text-sm text-neutral-400">
                  <span className="rounded-full bg-accent-light px-3 py-1 text-xs font-semibold text-primary">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {new Date(post.date).toLocaleDateString('tr-TR')}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime} dk okuma
                  </span>
                </div>
                <h2 className="mb-3 text-xl font-bold text-primary">
                  <Link href={`/blog/${post.slug}`} className="hover:text-accent transition-colors">
                    {post.title}
                  </Link>
                </h2>
                <p className="mb-4 text-neutral-700">{post.excerpt}</p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center font-semibold text-accent hover:text-accent-hover transition-colors"
                >
                  Devamini Oku &rarr;
                </Link>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
