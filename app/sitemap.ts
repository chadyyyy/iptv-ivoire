import { MetadataRoute } from 'next'
import { getPostBySlug } from '@/lib/blog'

const blogSlugs = [
  'meilleur-abonnement-iptv-cote-divoire-2026',
  'meilleur-fournisseur-iptv-cote-divoire',
  'meilleur-iptv-afrique-2026',
  'iptv-abidjan-guide-complet',
  'iptv-vs-canal-plus-cote-divoire',
  'iptv-orange-money-wave-cote-divoire',
  'iptv-smart-tv-samsung-lg-cote-divoire',
  'iptv-francophone-afrique-occidentale',
  'iptv-smarters-pro-apk-cote-divoire',
  'comment-installer-iptv-smarters-pro',
  'iptv-smarters-pro-vs-tivimate-vs-gse',
  'iptv-4k-cote-divoire',
  'iptv-senegal-meilleur-abonnement-2026',
  'iptv-rdc-meilleur-abonnement-2026',
  'comment-installer-wesopro-iptv-pro',
  'iptv-pour-pc-windows-mac-cote-divoire',
  'comment-installer-hot-player-iptv',
  'iptv-gratuit-danger-solutions',
  'iptv-abidjan-prix-abonnement',
  'iptv-cote-divoire-coupe-du-monde-2026',
  'regarder-coupe-du-monde-2026-iptv',
  'cote-divoire-coupe-du-monde-2026-streaming',
  'guide-iptv-cote-divoire',
  'iptv-qui-coupe-solutions',
  'abonnements-iptv-cote-divoire-5-options',
]

const deviceSlugs = ['smart-tv', 'android', 'iphone', 'pc', 'iptv-smarters-pro']

const citySlugs = ['iptv-abidjan']

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://iptvivoire.com'
  const siteUpdated = new Date('2026-10-17')

  const staticRoutes = [
    { url: base, lastModified: siteUpdated, changeFrequency: 'weekly' as const, priority: 1.0 },
    { url: `${base}/abonnement-iptv-cote-divoire`, lastModified: siteUpdated, changeFrequency: 'weekly' as const, priority: 0.95 },
    { url: `${base}/essai-gratuit`, lastModified: siteUpdated, changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${base}/chaines`, lastModified: new Date('2026-09-01'), changeFrequency: 'weekly' as const, priority: 0.85 },
    { url: `${base}/paiement`, lastModified: new Date('2026-09-01'), changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${base}/faq`, lastModified: siteUpdated, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${base}/devenir-revendeur-iptv`, lastModified: new Date('2026-09-01'), changeFrequency: 'monthly' as const, priority: 0.75 },
    { url: `${base}/contact`, lastModified: siteUpdated, changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: `${base}/installation`, lastModified: new Date('2026-09-01'), changeFrequency: 'monthly' as const, priority: 0.85 },
    { url: `${base}/appareils`, lastModified: new Date('2026-09-01'), changeFrequency: 'monthly' as const, priority: 0.75 },
    { url: `${base}/prix-iptv-abidjan`, lastModified: siteUpdated, changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: `${base}/blog`, lastModified: siteUpdated, changeFrequency: 'daily' as const, priority: 0.9 },
    { url: `${base}/a-propos`, lastModified: siteUpdated, changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: `${base}/politique-de-confidentialite`, lastModified: siteUpdated, changeFrequency: 'yearly' as const, priority: 0.3 },
    { url: `${base}/conditions-generales`, lastModified: siteUpdated, changeFrequency: 'yearly' as const, priority: 0.3 },
  ]

  const blogRoutes = blogSlugs.map(slug => {
    const post = getPostBySlug(slug)
    return {
      url: `${base}/blog/${slug}`,
      lastModified: post ? new Date(post.updatedAt || post.publishedAt) : siteUpdated,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }
  })

  const deviceRoutes = deviceSlugs.map(slug => ({
    url: `${base}/installation/${slug}`,
    lastModified: new Date('2026-09-01'),
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }))

  const cityRoutes = citySlugs.map(slug => ({
    url: `${base}/${slug}`,
    lastModified: siteUpdated,
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }))

  return [...staticRoutes, ...blogRoutes, ...deviceRoutes, ...cityRoutes]
}
