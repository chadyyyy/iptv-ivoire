import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { WHATSAPP_URL } from '@/lib/seo'
import { getArticleSchema, getBreadcrumbSchema } from '@/lib/schema'
import { getAllSlugs, getPostBySlug, getRelatedPosts } from '@/lib/blog'
import { AUTHOR } from '@/lib/author'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import Image from 'next/image'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return getAllSlugs().map(slug => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    robots: post.noindex ? { index: false, follow: true } : { index: true, follow: true },
    alternates: {
      canonical: `https://iptvivoire.com/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [AUTHOR.name],
      images: [{ url: post.image, width: 1200, height: 630 }],
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const relatedPosts = getRelatedPosts(slug)
  const schema = getArticleSchema({ ...post, image: post.image })
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Accueil', url: 'https://iptvivoire.com' },
    { name: 'Blog', url: 'https://iptvivoire.com/blog' },
    { name: post.title, url: `https://iptvivoire.com/blog/${post.slug}` },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Header />
      <main>
        <article>
          {/* Header */}
          <section className="section geo-pattern" style={{ paddingBottom: '2rem' }}>
            <div className="container" style={{ maxWidth: '760px' }}>
              {/* Visible Breadcrumb Nav — required by RankMath & Google */}
              <nav aria-label="Fil d'Ariane" style={{ marginBottom: '1.25rem' }}>
                <ol style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', listStyle: 'none', padding: 0, margin: 0, flexWrap: 'wrap' }}>
                  <li>
                    <Link href="/" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '0.8rem', fontFamily: 'Outfit, sans-serif' }}>
                      Accueil
                    </Link>
                  </li>
                  <li style={{ color: '#6B7280', fontSize: '0.8rem' }}>›</li>
                  <li>
                    <Link href="/blog" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '0.8rem', fontFamily: 'Outfit, sans-serif' }}>
                      Blog
                    </Link>
                  </li>
                  <li style={{ color: '#6B7280', fontSize: '0.8rem' }}>›</li>
                  <li>
                    <span style={{ color: '#F97316', fontSize: '0.8rem', fontFamily: 'Outfit, sans-serif', fontWeight: 600 }}>
                      {post.category}
                    </span>
                  </li>
                </ol>
              </nav>
              <span className="badge badge-primary" style={{ marginBottom: '1rem' }}>{post.category}</span>
              <h1 style={{
                fontFamily: 'Outfit, sans-serif', fontWeight: 900,
                fontSize: 'clamp(1.6rem, 4vw, 2.5rem)',
                color: 'var(--color-text)', lineHeight: 1.2, marginBottom: '1rem',
              }}>{post.title}</h1>
              <p style={{ color: '#9CA3AF', fontSize: '1rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>{post.description}</p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg, #F97316, #EA580C)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Outfit, sans-serif', fontWeight: 800, color: 'white', fontSize: '0.7rem' }}>{AUTHOR.initials}</div>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ color: 'var(--color-text)', fontSize: '0.85rem', fontFamily: 'Outfit, sans-serif', fontWeight: 700, lineHeight: 1.2 }}>{AUTHOR.name}</span>
                    <span style={{ color: '#6B7280', fontSize: '0.72rem', fontFamily: 'Outfit, sans-serif' }}>{AUTHOR.role}</span>
                  </div>
                </div>
                <span style={{ color: '#6B7280', fontSize: '0.82rem' }}>
                  Publié le {new Date(post.publishedAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
                {post.updatedAt !== post.publishedAt && (
                  <span style={{ color: '#6B7280', fontSize: '0.82rem' }}>
                    · Mis à jour le {new Date(post.updatedAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </span>
                )}
                <span style={{ color: '#6B7280', fontSize: '0.82rem' }}>⏱ {post.readingTime}</span>
              </div>
              
              <div style={{ marginTop: '2.5rem', borderRadius: '1rem', overflow: 'hidden', border: '1px solid var(--color-border)', position: 'relative', width: '100%', aspectRatio: '16/9' }}>
                <Image 
                  src={post.image} 
                  alt={post.title} 
                  fill 
                  style={{ objectFit: 'cover' }} 
                  priority 
                />
              </div>
            </div>
          </section>

          {/* Content */}
          <section className="section" style={{ paddingTop: '2.5rem' }}>
            <div className="container" style={{ maxWidth: '760px' }}>
              <div className="prose">
                <MDXRemote 
                  source={post.content} 
                  options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
                  components={{ h1: (props) => <h2 {...props} /> }}
                />
              </div>

              {/* Author bio card */}
              <div className="card" style={{ marginTop: '3rem', display: 'flex', gap: '1rem', alignItems: 'flex-start', padding: '1.5rem' }}>
                <div style={{ width: 52, height: 52, minWidth: 52, background: 'linear-gradient(135deg, #F97316, #EA580C)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Outfit, sans-serif', fontWeight: 800, color: 'white', fontSize: '1rem' }}>{AUTHOR.initials}</div>
                <div>
                  <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, color: 'var(--color-text)', fontSize: '1rem', marginBottom: '0.15rem' }}>{AUTHOR.name}</div>
                  <div style={{ color: '#F97316', fontSize: '0.8rem', fontFamily: 'Outfit, sans-serif', fontWeight: 600, marginBottom: '0.5rem' }}>{AUTHOR.role}</div>
                  <p style={{ color: '#9CA3AF', fontSize: '0.85rem', lineHeight: 1.7, margin: 0 }}>{AUTHOR.bio}</p>
                </div>
              </div>

              {/* CTA after article */}
              <div className="card" style={{ marginTop: '3rem', textAlign: 'center', background: 'rgba(249,115,22,0.05)', border: '1px solid rgba(249,115,22,0.2)' }}>
                <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, color: 'var(--color-text)', fontSize: '1.3rem', marginBottom: '0.75rem' }}>
                  Prêt à activer votre IPTV ?
                </h2>
                <p style={{ color: '#9CA3AF', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
                  Paiement Orange Money &amp; Wave · Activation en 5 minutes
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" id={`blog-${slug}-cta`} className="btn-whatsapp">
                    📱 Activer via WhatsApp
                  </a>
                  <Link href="/abonnement-iptv-cote-divoire" className="btn-secondary">Voir les tarifs</Link>
                </div>
              </div>

              {/* Related articles — dynamic based on keyword overlap */}
              {relatedPosts.length > 0 && (
                <section style={{ marginTop: '2.5rem' }}>
                  <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, color: 'var(--color-text)', fontSize: '1.15rem', marginBottom: '1.25rem' }}>
                    Articles similaires
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                    {relatedPosts.map(rp => (
                      <Link key={rp.slug} href={`/blog/${rp.slug}`} style={{ textDecoration: 'none' }}>
                        <div className="card" style={{ height: '100%', cursor: 'pointer', transition: 'border-color 0.2s' }}>
                          <span className="badge badge-primary" style={{ marginBottom: '0.6rem', fontSize: '0.7rem' }}>{rp.category}</span>
                          <h4 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, color: 'var(--color-text)', fontSize: '0.9rem', lineHeight: 1.4, marginBottom: '0.5rem' }}>
                            {rp.title}
                          </h4>
                          <p style={{ color: '#6B7280', fontSize: '0.78rem', lineHeight: 1.5 }}>
                            {rp.description.length > 100 ? rp.description.slice(0, 100) + '…' : rp.description}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {/* Internal links to key pages */}
              <nav aria-label="Pages utiles" style={{ marginTop: '1.5rem', padding: '1.25rem', background: 'var(--color-surface-2)', borderRadius: '12px', border: '1px solid var(--color-border)' }}>
                <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, color: 'var(--color-text)', fontSize: '0.95rem', marginBottom: '0.75rem' }}>
                  À lire aussi
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1.25rem' }}>
                  <li><Link href="/abonnement-iptv-cote-divoire" style={{ color: '#F97316', textDecoration: 'none', fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '0.85rem' }}>→ Nos abonnements</Link></li>
                  <li><Link href="/essai-gratuit" style={{ color: '#F97316', textDecoration: 'none', fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '0.85rem' }}>→ Essai gratuit 24h</Link></li>
                  <li><Link href="/installation" style={{ color: '#F97316', textDecoration: 'none', fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '0.85rem' }}>→ Guides d&apos;installation</Link></li>
                  <li><Link href="/paiement" style={{ color: '#F97316', textDecoration: 'none', fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '0.85rem' }}>→ Paiement Mobile Money</Link></li>
                </ul>
              </nav>

              {/* Tags */}
              {post.keywords.length > 0 && (
                <div style={{ marginTop: '2rem' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {post.keywords.map(kw => (
                      <span key={kw} style={{
                        background: 'var(--color-surface-2)', border: '1px solid var(--color-border)',
                        padding: '0.25rem 0.6rem', borderRadius: '0.4rem',
                        color: '#6B7280', fontSize: '0.75rem',
                        fontFamily: 'Outfit, sans-serif',
                      }}>{kw}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </>
  )
}
