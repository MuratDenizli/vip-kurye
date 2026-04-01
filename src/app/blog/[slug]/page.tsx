import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Calendar, Clock, ArrowLeft } from 'lucide-react'
import { generatePageMetadata } from '@/lib/metadata'
import { Container } from '@/components/ui/Container'
import { CTASection } from '@/components/sections/CTASection'
import { JsonLd } from '@/components/seo/JsonLd'
import { generateArticleSchema, generateBreadcrumbSchema } from '@/lib/schema'
import { blogPosts } from '@/data/blog-posts'
import { SITE_CONFIG, WHATSAPP_MESSAGES } from '@/lib/constants'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) return {}
  return generatePageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  })
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) notFound()

  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2)

  return (
    <>
      <JsonLd
        data={generateArticleSchema({
          title: post.title,
          description: post.excerpt,
          url: `${SITE_CONFIG.baseUrl}/blog/${post.slug}`,
          date: post.date,
          image: `${SITE_CONFIG.baseUrl}${post.image}`,
        })}
      />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: 'Ana Sayfa', url: SITE_CONFIG.baseUrl },
          { name: 'Blog', url: `${SITE_CONFIG.baseUrl}/blog` },
          { name: post.title, url: `${SITE_CONFIG.baseUrl}/blog/${post.slug}` },
        ])}
      />

      <section className="bg-primary py-12">
        <Container>
          <nav className="mb-4 text-sm text-neutral-400">
            <Link href="/" className="hover:text-accent">Ana Sayfa</Link>
            <span className="mx-2">/</span>
            <Link href="/blog" className="hover:text-accent">Blog</Link>
            <span className="mx-2">/</span>
            <span className="text-accent">{post.title}</span>
          </nav>
          <h1 className="text-2xl font-extrabold text-white md:text-3xl lg:text-4xl">
            {post.title}
          </h1>
          <div className="mt-4 flex items-center gap-4 text-sm text-neutral-400">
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
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <article className="prose prose-lg mx-auto max-w-3xl">
            {post.content.split('\n\n').map((paragraph, i) => {
              if (paragraph.startsWith('## ')) {
                return <h2 key={i} className="mb-4 mt-8 text-2xl font-bold text-primary">{paragraph.replace('## ', '')}</h2>
              }
              if (paragraph.startsWith('### ')) {
                return <h3 key={i} className="mb-3 mt-6 text-xl font-bold text-primary">{paragraph.replace('### ', '')}</h3>
              }
              if (paragraph.startsWith('- ')) {
                const items = paragraph.split('\n').filter(Boolean)
                return (
                  <ul key={i} className="mb-4 list-disc space-y-1 pl-6 text-neutral-700">
                    {items.map((item, j) => (
                      <li key={j}>{item.replace('- ', '')}</li>
                    ))}
                  </ul>
                )
              }
              return <p key={i} className="mb-4 leading-relaxed text-neutral-700">{paragraph}</p>
            })}
          </article>

          {/* Related posts */}
          {relatedPosts.length > 0 && (
            <div className="mx-auto mt-16 max-w-3xl">
              <h3 className="mb-6 text-xl font-bold text-primary">Ilgili Yazilar</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="rounded-lg border border-neutral-50 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <h4 className="font-semibold text-primary hover:text-accent">{related.title}</h4>
                    <p className="mt-2 text-sm text-neutral-400">{related.excerpt.slice(0, 100)}...</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mx-auto mt-8 max-w-3xl">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-accent hover:text-accent-hover transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Tum Yazilar
            </Link>
          </div>
        </Container>
      </section>

      <CTASection
        whatsappMessage={WHATSAPP_MESSAGES.default}
        title="Kurye Hizmeti mi Ariyorsunuz?"
        subtitle="Profesyonel kurye hizmetimiz ile gonderilerinizi hizla teslim edelim."
      />
    </>
  )
}
