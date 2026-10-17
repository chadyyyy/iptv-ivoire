import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Breadcrumbs from '@/components/Breadcrumbs'
import { WHATSAPP_URL } from '@/lib/seo'

export const metadata: Metadata = {
  title: "À Propos d'IPTV Ivoire — Notre Histoire",
  description: "Découvrez IPTV Ivoire, le service IPTV de référence en Côte d'Ivoire. Notre mission : rendre la télévision premium accessible à tous en Afrique de l'Ouest.",
  alternates: { canonical: 'https://iptvivoire.com/a-propos' },
}

export default function AProposPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="section geo-pattern">
          <div className="container" style={{ maxWidth: '760px', textAlign: 'center' }}>
            <Breadcrumbs items={[{ name: 'Accueil', href: '/' }, { name: 'À propos', href: '/a-propos' }]} />
            <span className="section-label">À propos</span>
            <h1 className="section-title" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
              Le service IPTV de référence en <span className="gradient-text">Côte d&apos;Ivoire</span>
            </h1>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              IPTV Ivoire rend la télévision premium accessible à tous en Afrique de l&apos;Ouest, avec un service fiable, un support réactif et des moyens de paiement locaux.
            </p>
          </div>
        </section>

        {/* Entity Summary (AI citability) */}
        <section style={{ padding: '2rem 1.5rem 0' }}>
          <div className="container" style={{ maxWidth: '760px', margin: '0 auto' }}>
            <p className="entity-summary" style={{
              color: '#9CA3AF', fontSize: '0.92rem', lineHeight: 1.8,
              textAlign: 'center', fontFamily: 'Outfit, sans-serif',
              background: 'var(--color-surface-2)', border: '1px solid var(--color-border)',
              borderRadius: '12px', padding: '1.25rem 1.5rem',
            }}>
              IPTV Ivoire est un fournisseur de télévision par internet (IPTV) basé à Abidjan, en Côte d&apos;Ivoire. Le service propose 22 840 chaînes de télévision en direct en qualité HD et 4K, ainsi qu&apos;un catalogue de 124 580 films et séries à la demande. Les abonnements débutent à 5 900 FCFA pour deux mois, avec paiement par Orange Money, Wave, MTN MoMo et Moov Money. Le service est disponible en Côte d&apos;Ivoire, au Sénégal, au Mali et au Burkina Faso, avec un support WhatsApp francophone disponible 24h/24.
            </p>
          </div>
        </section>

        {/* Mission */}
        <section className="section">
          <div className="container" style={{ maxWidth: '760px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'start' }}>
              <div>
                <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, color: 'var(--color-text)', fontSize: '1.5rem', marginBottom: '1rem' }}>Notre mission</h2>
                <p style={{ color: '#9CA3AF', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '1rem' }}>
                  En Côte d&apos;Ivoire et en Afrique de l&apos;Ouest, l&apos;accès à la télévision premium reste cher et limité. Les abonnements câble traditionnels coûtent souvent plus de 30 000 FCFA par mois, hors de portée pour la majorité des foyers.
                </p>
                <p style={{ color: '#9CA3AF', fontSize: '0.95rem', lineHeight: 1.8 }}>
                  IPTV Ivoire est né de cette réalité. Notre mission est simple : offrir un accès à 22 840 chaînes HD/4K et 124 580 films à un prix juste, avec des moyens de paiement que tout le monde utilise — Orange Money, Wave, MTN MoMo.
                </p>
              </div>
              <div>
                <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, color: 'var(--color-text)', fontSize: '1.5rem', marginBottom: '1rem' }}>Nos engagements</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {[
                    { icon: '💰', text: 'Prix accessibles — dès 5 900 FCFA pour 2 mois' },
                    { icon: '📱', text: 'Paiement mobile — Orange Money, Wave, MTN MoMo, Moov Money' },
                    { icon: '⚡', text: 'Activation en moins de 5 minutes après paiement' },
                    { icon: '🇫🇷', text: 'Support 100% francophone, disponible 24h/24' },
                    { icon: '📺', text: 'Qualité HD/4K sur tous vos appareils, jusqu\'à 5 simultanément' },
                    { icon: '🎁', text: 'Essai gratuit 24h sans paiement ni engagement' },
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                      <span style={{ fontSize: '1.25rem', flexShrink: 0 }}>{item.icon}</span>
                      <span style={{ color: '#9CA3AF', fontSize: '0.9rem', lineHeight: 1.6 }}>{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="section" style={{ background: 'var(--color-surface-2)' }}>
          <div className="container" style={{ maxWidth: '760px' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <span className="section-label">En chiffres</span>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.4rem, 3.5vw, 2rem)' }}>IPTV Ivoire en quelques chiffres</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem', textAlign: 'center' }}>
              {[
                { value: '22 840+', label: 'Chaînes HD/4K' },
                { value: '124 580', label: 'Films & séries VOD' },
                { value: '< 5 min', label: "Délai d'activation" },
                { value: '24h/7j', label: 'Support WhatsApp' },
              ].map((stat, i) => (
                <div key={i} className="card" style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: '1.5rem', color: '#F97316', marginBottom: '0.25rem' }}>{stat.value}</div>
                  <div style={{ color: '#6B7280', fontSize: '0.82rem' }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Coverage */}
        <section className="section">
          <div className="container" style={{ maxWidth: '760px' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <span className="section-label">Couverture</span>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.4rem, 3.5vw, 2rem)' }}>Nous desservons toute l&apos;Afrique de l&apos;Ouest</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              {[
                { flag: '🇨🇮', country: "Côte d'Ivoire", cities: 'Abidjan, Bouaké, Yamoussoukro, Daloa, San-Pédro, Korhogo' },
                { flag: '🇸🇳', country: 'Sénégal', cities: 'Dakar, Thiès, Saint-Louis, Kaolack' },
                { flag: '🇲🇱', country: 'Mali', cities: 'Bamako, Sikasso, Mopti, Ségou' },
                { flag: '🇧🇫', country: 'Burkina Faso', cities: 'Ouagadougou, Bobo-Dioulasso, Koudougou' },
              ].map((zone, i) => (
                <div key={i} className="card">
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{zone.flag}</div>
                  <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, color: 'var(--color-text)', fontSize: '1rem', marginBottom: '0.5rem' }}>{zone.country}</h3>
                  <p style={{ color: '#9CA3AF', fontSize: '0.82rem', lineHeight: 1.6 }}>{zone.cities}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="section">
          <div className="container" style={{ maxWidth: '760px' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <span className="section-label">Notre équipe</span>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.4rem, 3.5vw, 2rem)' }}>Les visages derrière IPTV Ivoire</h2>
            </div>
            <div className="card" style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start', padding: '1.75rem' }}>
              <div style={{ width: 64, height: 64, minWidth: 64, background: 'linear-gradient(135deg, #F97316, #EA580C)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Outfit, sans-serif', fontWeight: 800, color: 'white', fontSize: '1.2rem' }}>KA</div>
              <div>
                <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, color: 'var(--color-text)', fontSize: '1.15rem', marginBottom: '0.2rem' }}>Kouadio Amani</div>
                <div style={{ color: '#F97316', fontSize: '0.85rem', fontFamily: 'Outfit, sans-serif', fontWeight: 600, marginBottom: '0.6rem' }}>Rédacteur Tech &amp; Télécoms</div>
                <p style={{ color: '#9CA3AF', fontSize: '0.9rem', lineHeight: 1.8, margin: 0 }}>
                  Journaliste spécialisé dans les télécommunications et les médias numériques en Afrique de l&apos;Ouest. Basé à Abidjan, Kouadio couvre l&apos;IPTV, la fibre optique et les solutions de streaming depuis 2019. Il rédige les guides, comparatifs et analyses techniques du blog IPTV Ivoire.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section" style={{ background: 'var(--color-surface-2)' }}>
          <div className="container" style={{ textAlign: 'center', maxWidth: '600px' }}>
            <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, color: 'var(--color-text)', fontSize: 'clamp(1.3rem, 3vw, 1.8rem)', marginBottom: '1rem' }}>
              Rejoignez IPTV Ivoire
            </h2>
            <p style={{ color: '#9CA3AF', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '2rem' }}>
              Abonnements dès 5 900 FCFA pour 2 mois. Essai gratuit 24h disponible.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" id="about-cta" className="btn-whatsapp" style={{ fontSize: '1rem', padding: '0.9rem 2rem' }}>
                📱 Nous contacter
              </a>
              <Link href="/abonnement-iptv-cote-divoire" className="btn-secondary" style={{ fontSize: '1rem', padding: '0.9rem 2rem' }}>
                Voir les tarifs
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
