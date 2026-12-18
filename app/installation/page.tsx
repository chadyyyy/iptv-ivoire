import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Breadcrumbs from '@/components/Breadcrumbs'
import { getSoftwareAppSchema } from '@/lib/schema'
import { deviceGuides } from '@/lib/install-guides'
import { WHATSAPP_URL } from '@/lib/seo'

export const metadata: Metadata = {
  title: "Installation IPTV : Smart TV, Android, PC",
  description: "Guides d'installation IPTV pour Smart TV Samsung/LG, Android TV Box, iPhone, Android, PC et Amazon Fire TV en Côte d'Ivoire.",
  alternates: { canonical: 'https://iptvivoire.com/installation' },
}

const devices = [
  { slug: 'smart-tv', emoji: '📺', name: 'Smart TV', desc: 'Samsung, LG, Hisense, TCL', time: '5 min' },
  { slug: 'android', emoji: '🤖', name: 'Android / TV Box', desc: 'Téléphone, tablette, box Android', time: '3 min' },
  { slug: 'iphone', emoji: '🍎', name: 'iPhone / iPad', desc: 'iOS 14 et versions récentes', time: '5 min' },
  { slug: 'pc', emoji: '💻', name: 'PC / Mac', desc: 'Windows, macOS, navigateur web', time: '2 min' },
  { slug: 'iptv-smarters-pro', emoji: '▶️', name: 'IPTV Smarters Pro', desc: "Meilleur lecteur IPTV universel", time: '5 min' },
]

const appSchemas = [
  getSoftwareAppSchema({ name: 'IPTV Smarters Pro', os: 'Android, iOS, Windows, Smart TV', url: 'https://iptvivoire.com/installation#iptv-smarters-pro' }),
  getSoftwareAppSchema({ name: 'Hot Player', os: 'Smart TV (Samsung, LG)', url: 'https://iptvivoire.com/blog/comment-installer-hot-player-iptv' }),
  getSoftwareAppSchema({ name: 'WESOPRO IPTV PRO', os: 'Android, Smart TV, iOS', url: 'https://iptvivoire.com/blog/comment-installer-wesopro-iptv-pro' }),
]

export default function InstallationPage() {
  return (
    <>
      {appSchemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <Header />
      <main>
        <section className="section geo-pattern">
          <Breadcrumbs items={[{ name: 'Accueil', href: '/' }, { name: 'Installation', href: '/installation' }]} />
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <span className="section-label">Installation</span>
              <h1 className="section-title" style={{ fontSize: 'clamp(1.75rem, 4.5vw, 3rem)' }}>
                Guides d&apos;Installation <span className="gradient-text">IPTV</span>
              </h1>
              <p className="section-subtitle" style={{ margin: '0 auto' }}>
                Configuration en moins de 5 minutes sur tous vos appareils. Guides illustrés étape par étape.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
              {devices.map(d => (
                <a key={d.slug} href={`#${d.slug}`} style={{ textDecoration: 'none' }}>
                  <div className="card" style={{ cursor: 'pointer', height: '100%' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{d.emoji}</div>
                    <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, color: 'var(--color-text)', fontSize: '1.15rem', marginBottom: '0.4rem' }}>{d.name}</div>
                    <p style={{ color: '#6B7280', fontSize: '0.85rem', marginBottom: '0.75rem' }}>{d.desc}</p>
                    <span style={{ color: '#4ADE80', fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '0.8rem' }}>⏱ {d.time}</span>
                    <div style={{ marginTop: '1rem', color: '#F97316', fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '0.85rem' }}>
                      Voir le guide →
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {devices.map(d => {
          const guide = deviceGuides[d.slug]
          return (
            <section key={d.slug} id={d.slug} className="section" style={{ paddingTop: '2.5rem', scrollMarginTop: '80px' }}>
              <div className="container" style={{ maxWidth: '760px' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{guide.emoji}</div>
                <h2 className="section-title" style={{ fontSize: 'clamp(1.4rem, 3.5vw, 2rem)' }}>
                  IPTV sur <span className="gradient-text">{guide.name}</span>
                </h2>
                <p className="section-subtitle" style={{ marginBottom: '1.5rem' }}>{guide.description}</p>
                <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {guide.steps.map((step, i) => (
                    <li key={i} className="card" style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                      <div style={{
                        width: 44, height: 44, flexShrink: 0,
                        background: 'linear-gradient(135deg, rgba(249,115,22,0.2), rgba(249,115,22,0.05))',
                        border: '2px solid rgba(249,115,22,0.3)',
                        borderRadius: '50%',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontFamily: 'Outfit, sans-serif', fontWeight: 900, color: '#F97316', fontSize: '1rem',
                      }}>{i + 1}</div>
                      <div>
                        <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, color: 'var(--color-text)', fontSize: '1rem', marginBottom: '0.4rem' }}>{step.title}</h3>
                        <p style={{ color: '#9CA3AF', fontSize: '0.9rem', lineHeight: 1.7 }}>{step.details}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          )
        })}

        <section className="section" style={{ paddingTop: '1rem' }}>
          <div className="container" style={{ maxWidth: '760px' }}>
            <div className="card" style={{ textAlign: 'center', background: 'rgba(249,115,22,0.05)', border: '1px solid rgba(249,115,22,0.2)' }}>
              <p style={{ color: '#9CA3AF', marginBottom: '1rem', fontSize: '0.95rem' }}>
                Besoin d&apos;aide pour l&apos;installation ? Notre équipe est disponible 24h/24 sur WhatsApp.
              </p>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" id="install-cta" className="btn-whatsapp">
                📱 Aide sur WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
