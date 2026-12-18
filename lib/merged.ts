// Pages merged into stronger ones (SEO consolidation, December 2026).
// Single source of truth: used by next.config.ts (308 redirects), the blog
// listing and the sitemap. The original files are kept in the repo, so any
// merge can be undone by removing its line here.

const WORLD_CUP_TARGET = '/blog/guide-iptv-cote-divoire'
const BEST_TARGET = '/blog/meilleur-abonnement-iptv-cote-divoire-2026'

export const MERGE_REDIRECTS: { source: string; destination: string }[] = [
  // Abidjan cluster
  { source: '/prix-iptv-abidjan', destination: '/abonnement-iptv-cote-divoire' },
  { source: '/blog/iptv-abidjan-guide-complet', destination: '/iptv-abidjan' },
  { source: '/blog/iptv-abidjan-prix-abonnement', destination: '/iptv-abidjan' },

  // "Meilleur" comparisons: keep the one that still earns clicks
  { source: '/blog/meilleur-fournisseur-iptv-cote-divoire', destination: BEST_TARGET },
  { source: '/blog/meilleur-iptv-afrique-2026', destination: BEST_TARGET },

  // World Cup 2026 posts (event over)
  { source: '/blog/iptv-cote-divoire-coupe-du-monde-2026', destination: WORLD_CUP_TARGET },
  { source: '/blog/regarder-coupe-du-monde-2026-iptv', destination: WORLD_CUP_TARGET },
  { source: '/blog/cote-divoire-coupe-du-monde-2026-streaming', destination: WORLD_CUP_TARGET },
  { source: '/blog/iptv-cote-divoire-coupe-du-monde-2026-streaming', destination: WORLD_CUP_TARGET },
  { source: '/blog/france-vs-irak-coupe-du-monde-2026-streaming', destination: WORLD_CUP_TARGET },
  { source: '/blog/maroc-vs-haiti-coupe-du-monde-2026-streaming', destination: WORLD_CUP_TARGET },
  { source: '/blog/programme-coupe-du-monde-2026-calendrier-matchs', destination: WORLD_CUP_TARGET },
  { source: '/blog/rdc-vs-colombie-coupe-du-monde-2026-streaming', destination: WORLD_CUP_TARGET },

  // Device guides, now sections of /installation
  { source: '/installation/smart-tv', destination: '/installation#smart-tv' },
  { source: '/installation/android', destination: '/installation#android' },
  { source: '/installation/iphone', destination: '/installation#iphone' },
  { source: '/installation/pc', destination: '/installation#pc' },
  { source: '/installation/iptv-smarters-pro', destination: '/installation#iptv-smarters-pro' },

  // City doorway pages (were noindex): the homepage covers the whole country
  ...['bouake', 'yamoussoukro', 'san-pedro', 'korhogo', 'daloa', 'man', 'gagnoa', 'divo', 'grand-bassam', 'anyama', 'abengourou']
    .map(city => ({ source: `/iptv-${city}`, destination: '/' })),
]

export const MERGED_BLOG_SLUGS = new Set(
  MERGE_REDIRECTS.filter(r => r.source.startsWith('/blog/')).map(r => r.source.slice('/blog/'.length)),
)
