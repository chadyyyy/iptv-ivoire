import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Breadcrumbs from '@/components/Breadcrumbs'
import { WHATSAPP_URL } from '@/lib/seo'
import { getFAQSchema } from '@/lib/schema'

export const metadata: Metadata = {
  title: "Essai Gratuit IPTV 24h — Côte d'Ivoire",
  description: "Testez notre service IPTV gratuitement pendant 24h en Côte d'Ivoire. Aucun paiement requis. 22 840 chaînes HD. Activation immédiate via WhatsApp.",
  alternates: { canonical: 'https://iptvivoire.com/essai-gratuit' },
}

const trialFaqs = [
  { q: "L'essai gratuit est-il vraiment sans paiement ?", a: "Oui, 100% gratuit. Aucune carte bancaire, aucun paiement Orange Money ou Wave n'est demandé. Vous recevez vos codes d'accès gratuitement sur WhatsApp." },
  { q: "Combien de temps dure l'essai gratuit IPTV ?", a: "L'essai dure 24 heures complètes à partir de l'activation. Vous avez accès à l'intégralité du catalogue : 22 840 chaînes HD/4K et 124 580 films et séries VOD." },
  { q: "Quelles chaînes sont incluses dans l'essai gratuit ?", a: "Toutes les chaînes de notre catalogue complet : chaînes ivoiriennes (RTI 1, RTI 2, NCI, Life TV), africaines, françaises (TF1, M6, France 2, Canal+), sport (beIN Sports, RMC Sport), cinéma et internationales." },
  { q: "Sur quels appareils puis-je tester l'IPTV ?", a: "L'essai fonctionne sur tous les appareils : Smart TV Samsung et LG, Android TV Box, téléphone Android, iPhone, iPad, PC Windows et Mac. Jusqu'à 5 appareils simultanément." },
  { q: "Que se passe-t-il après les 24 heures d'essai ?", a: "L'accès se désactive automatiquement. Aucun prélèvement, aucune obligation. Si vous souhaitez continuer, choisissez un abonnement à partir de 5 900 FCFA pour 2 mois." },
  { q: "Quelle connexion internet faut-il pour l'essai ?", a: "Un minimum de 10 Mbps en 4G (Orange, MTN, Moov) pour la HD. 25 Mbps pour la 4K. En wifi, une connexion de 8 Mbps suffit pour regarder en HD." },
]

const testimonials = [
  { name: "Sékou T.", city: "Yopougon", text: "J'ai testé pendant 24h et la qualité m'a convaincu. Zéro coupure sur ma connexion Orange 4G. J'ai pris l'abonnement 3 mois direct !" },
  { name: "Aminata C.", city: "Marcory", text: "Je voulais vérifier que les chaînes Canal+ marchaient bien avant de payer. L'essai m'a rassurée, tout était parfait." },
  { name: "Jean-Marc B.", city: "Plateau", text: "Activation en 3 minutes. J'ai pu tester sur ma Smart TV et mon téléphone en même temps. Service sérieux." },
]

export default function EssaiGratuitPage() {
  const schema = getFAQSchema(trialFaqs.map(f => ({ question: f.q, answer: f.a })))

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header />
      <main>
        {/* Hero */}
        <section className="section geo-pattern" style={{ display: 'flex', alignItems: 'center' }}>
          <div className="container" style={{ textAlign: 'center' }}>
            <Breadcrumbs items={[{ name: 'Accueil', href: '/' }, { name: 'Essai Gratuit', href: '/essai-gratuit' }]} />
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎁</div>
            <span className="section-label">Offre Spéciale</span>
            <h1 className="section-title" style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)', marginBottom: '1.25rem' }}>
              Essai Gratuit <span className="gradient-text">24 heures</span>
            </h1>
            <p className="section-subtitle" style={{ margin: '0 auto 2rem' }}>
              Testez notre service IPTV sans engagement ni paiement. Accès complet à 22 840 chaînes HD/4K pendant 24h. Demandez votre essai gratuit via WhatsApp.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
              {['✅ Sans paiement', '⚡ Activation immédiate', '📺 22 840 chaînes', '🚫 Sans engagement'].map(b => (
                <span key={b} className="badge badge-green">{b}</span>
              ))}
            </div>

            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" id="trial-whatsapp-cta" className="btn-whatsapp pulse-glow" style={{ fontSize: '1.1rem', padding: '1rem 2.5rem' }}>
              📱 Demander mon Essai Gratuit
            </a>

            <p style={{ marginTop: '1rem', color: '#6B7280', fontSize: '0.85rem' }}>
              Réponse en moins de 5 minutes · Support en Français · 24h/7j
            </p>
          </div>
        </section>

        {/* How it works */}
        <section className="section">
          <div className="container" style={{ maxWidth: '760px' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <span className="section-label">4 étapes</span>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.4rem, 3.5vw, 2rem)' }}>Comment obtenir votre essai gratuit ?</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              {[
                { step: '1', icon: '📱', title: 'Contactez-nous', desc: 'Cliquez sur le bouton WhatsApp ci-dessus et envoyez-nous un message.' },
                { step: '2', icon: '💬', title: 'Indiquez votre appareil', desc: 'Précisez si vous utilisez une Smart TV, Android, iPhone ou PC.' },
                { step: '3', icon: '🔑', title: 'Recevez vos codes', desc: "Vos identifiants d'accès sont envoyés en quelques minutes sur WhatsApp." },
                { step: '4', icon: '📺', title: 'Profitez 24h !', desc: 'Accès complet à 22 840 chaînes HD/4K et 124 580 films VOD.' },
              ].map(item => (
                <div key={item.step} className="card" style={{ textAlign: 'center', position: 'relative' }}>
                  <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', width: 28, height: 28, background: 'linear-gradient(135deg, #F97316, #EA580C)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Outfit, sans-serif', fontWeight: 900, color: 'white', fontSize: '0.8rem' }}>{item.step}</div>
                  <div style={{ fontSize: '2rem', marginTop: '0.5rem', marginBottom: '0.75rem' }}>{item.icon}</div>
                  <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, color: 'var(--color-text)', fontSize: '0.95rem', marginBottom: '0.5rem' }}>{item.title}</h3>
                  <p style={{ color: '#9CA3AF', fontSize: '0.85rem', lineHeight: 1.6 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What's included */}
        <section className="section" style={{ background: 'var(--color-surface-2)' }}>
          <div className="container" style={{ maxWidth: '760px' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <span className="section-label">Contenu</span>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.4rem, 3.5vw, 2rem)' }}>Ce qui est inclus dans votre essai</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              {[
                { icon: '📺', title: '22 840 chaînes', desc: 'Chaînes ivoiriennes, africaines, françaises, sport, cinéma et internationales en HD et 4K.' },
                { icon: '🎬', title: '124 580 films & séries', desc: 'Catalogue VOD complet avec les dernières sorties cinéma et séries du moment.' },
                { icon: '⚽', title: 'Sport en direct', desc: 'beIN Sports, Canal+ Sport, RMC Sport, ESPN. Tous les matchs en direct.' },
                { icon: '🇨🇮', title: 'Chaînes ivoiriennes', desc: 'RTI 1, RTI 2, La 3, NCI, Life TV et +50 chaînes africaines.' },
                { icon: '📱', title: '5 appareils simultanés', desc: 'Regardez sur Smart TV, téléphone, tablette et PC en même temps.' },
                { icon: '🔄', title: 'Catch-up & replay', desc: "Rattrapez les programmes manqués grâce au replay intégré jusqu'à 7 jours." },
              ].map(item => (
                <div key={item.title} className="card" style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>{item.icon}</div>
                  <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, color: 'var(--color-text)', fontSize: '0.95rem', marginBottom: '0.5rem' }}>{item.title}</h3>
                  <p style={{ color: '#9CA3AF', fontSize: '0.85rem', lineHeight: 1.6 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="section">
          <div className="container" style={{ maxWidth: '760px' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <span className="section-label">Avis clients</span>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.4rem, 3.5vw, 2rem)' }}>Ils ont testé l&apos;essai gratuit</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              {testimonials.map((t, i) => (
                <div key={i} className="card" style={{ position: 'relative' }}>
                  <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '0.75rem' }}>
                    {[1,2,3,4,5].map(s => (
                      <span key={s} style={{ color: '#F59E0B', fontSize: '1rem' }}>★</span>
                    ))}
                  </div>
                  <p style={{ color: '#9CA3AF', fontSize: '0.88rem', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '1rem' }}>
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg, #F97316, #EA580C)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Outfit, sans-serif', fontWeight: 800, color: 'white', fontSize: '0.7rem' }}>{t.name.charAt(0)}</div>
                    <div>
                      <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, color: 'var(--color-text)', fontSize: '0.85rem' }}>{t.name}</div>
                      <div style={{ color: '#6B7280', fontSize: '0.75rem' }}>{t.city}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section" style={{ background: 'var(--color-surface-2)' }}>
          <div className="container" style={{ maxWidth: '760px' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <span className="section-label">FAQ</span>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.4rem, 3.5vw, 2rem)' }}>Questions sur l&apos;essai gratuit</h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {trialFaqs.map((faq, i) => (
                <details key={i} className="faq-item">
                  <summary>{faq.q}</summary>
                  <div className="faq-answer">{faq.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing teaser + CTA */}
        <section className="section">
          <div className="container" style={{ textAlign: 'center', maxWidth: '600px' }}>
            <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, color: 'var(--color-text)', fontSize: 'clamp(1.3rem, 3vw, 1.8rem)', marginBottom: '1rem' }}>
              Convaincu après l&apos;essai ?
            </h2>
            <p style={{ color: '#9CA3AF', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              Nos abonnements démarrent à seulement <strong style={{ color: 'var(--color-text)' }}>5 900 FCFA</strong> pour 2 mois. Paiement Orange Money, Wave ou MTN MoMo.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
              <Link href="/abonnement-iptv-cote-divoire" className="btn-primary" style={{ fontSize: '1rem', padding: '0.9rem 2rem' }}>
                Voir les tarifs
              </Link>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" id="trial-bottom-cta" className="btn-whatsapp" style={{ fontSize: '1rem', padding: '0.9rem 2rem' }}>
                📱 Demander mon essai
              </a>
            </div>
            <p style={{ color: '#6B7280', fontSize: '0.85rem' }}>
              <Link href="/contact" style={{ color: '#F97316', fontWeight: 600 }}>Contact</Link> · <Link href="/faq" style={{ color: '#F97316', fontWeight: 600 }}>FAQ</Link> · <Link href="/installation#smart-tv" style={{ color: '#F97316', fontWeight: 600 }}>Guide installation</Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
