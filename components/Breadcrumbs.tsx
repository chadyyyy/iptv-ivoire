import Link from 'next/link'
import { getBreadcrumbSchema } from '@/lib/schema'

interface BreadcrumbItem {
  name: string
  href: string
}

export default function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const schemaItems = items.map(item => ({
    name: item.name,
    url: `https://iptvivoire.com${item.href}`,
  }))
  const schema = getBreadcrumbSchema(schemaItems)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav aria-label="Fil d'Ariane" style={{ marginBottom: '1.25rem' }}>
        <ol style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', listStyle: 'none', padding: 0, margin: 0, flexWrap: 'wrap' }}>
          {items.map((item, i) => (
            <li key={item.href} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              {i > 0 && <span style={{ color: '#6B7280', fontSize: '0.8rem' }}>›</span>}
              {i < items.length - 1 ? (
                <Link href={item.href} style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '0.8rem', fontFamily: 'Outfit, sans-serif' }}>
                  {item.name}
                </Link>
              ) : (
                <span style={{ color: '#F97316', fontSize: '0.8rem', fontFamily: 'Outfit, sans-serif', fontWeight: 600 }}>
                  {item.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  )
}
