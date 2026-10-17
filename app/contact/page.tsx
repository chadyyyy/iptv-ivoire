import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Breadcrumbs from '@/components/Breadcrumbs'
import { WHATSAPP_URL } from '@/lib/seo'
import { getFAQSchema } from '@/lib/schema'

export const metadata: Metadata = {
  title: "Contact IPTV Ivoire — Support WhatsApp 24/7",
  description: "Contactez IPTV Ivoire via WhatsApp pour activer votre abonnement, obtenir de l'aide ou poser vos questions. Réponse en moins de 5 minutes.",
  alternates: { canonical: 'https://iptvivoire.com/contact' },
}

const contactFaqs = [
  { q: "Comment contacter le support IPTV Ivoire ?", a: "Le moyen le plus rapide est WhatsApp. Envoyez un message au +33 9 77 19 55 76 et recevez une réponse en moins de 5 minutes. Notre équipe est disponible 24h/24, 7j/7, y compris les jours fériés." },
  { q: "Quel est le délai de réponse sur WhatsApp ?", a: "Notre délai moyen de réponse est de 2 à 5 minutes. En cas de forte affluence (matchs de football, promotions), le délai peut atteindre 10 minutes maximum." },
  { q: "Puis-je appeler au lieu d'écrire sur WhatsApp ?", a: "Nous privilégions les messages WhatsApp pour un support plus efficace. Cela nous permet de vous envoyer des liens, captures d'écran et tutoriels directement dans la conversation." },
  { q: "Quels problèmes le support peut-il résoudre ?", a: "Notre équipe gère l'activation d'abonnement, la configuration sur tous les appareils (Smart TV, Android, iPhone, PC), les problèmes de buffering, le renouvellement, et toute question technique liée à votre service IPTV." },
  { q: "Le support est-il disponible en Français ?", a: "Oui, notre équipe est 100% francophone. Nous assistons les clients en Côte d'Ivoire, au Sénégal, au Mali, au Burkina Faso et dans toute l'Afrique de l'Ouest." },
]

const testimonials = [
  { name: "Kouamé A.", city: "Abidjan", text: "J'ai eu un souci de configuration sur ma Smart TV Samsung. Le support m'a répondu en 3 minutes et tout fonctionnait en 10 minutes." },
  { name: "Fatou D.", city: "Cocody", text: "Activation faite en 5 minutes après mon paiement Orange Money. L'équipe est très réactive et patiente." },
  { name: "Ibrahim K.", city: "Bouaké", text: "J'ai contacté le support à 2h du matin pour un problème de buffering. Réponse immédiate et problème résolu." },
]

export default function ContactPage() {
  const schema = getFAQSchema(contactFaqs.map(f => ({ question: f.q, answer: f.a })))

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header />
      <main>
        {/* Hero */}
        <section className="section geo-pattern" style={{ display: 'flex', alignItems: 'center' }}>
          <div className="container" style={{ textAlign: 'center' }}>
            <Breadcrumbs items={[{ name: 'Accueil', href: '/' }, { name: 'Contact', href: '/contact' }]} />
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📱</div>
            <span className="section-label">Contact</span>
            <h1 className="section-title" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
              Contactez-nous sur <span style={{ color: '#25D366' }}>WhatsApp</span>
            </h1>
            <p className="section-subtitle" style={{ margin: '0 auto 2.5rem' }}>
              Notre équipe est disponible 24h/24, 7j/7. Réponse garantie en moins de 5 minutes en Français.
            </p>

            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" id="contact-whatsapp-cta" className="btn-whatsapp pulse-glow" style={{ fontSize: '1.2rem', padding: '1.1rem 3rem' }}>
              📱 Ouvrir WhatsApp
            </a>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', maxWidth: '600px', margin: '3rem auto 0' }}>
              {[
                { icon: '⚡', title: 'Réponse rapide', desc: 'Moins de 5 minutes' },
                { icon: '🇫🇷', title: 'En Français', desc: 'Support dans votre langue' },
                { icon: '🕐', title: 'Disponible 24/7', desc: "Tous les jours de l'année" },
                { icon: '✅', title: 'Activation rapide', desc: "Dès réception du paiement" },
              ].map(item => (
                <div key={item.title} className="card" style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{item.icon}</div>
                  <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, color: 'var(--color-text)', marginBottom: '0.25rem' }}>{item.title}</div>
                  <div style={{ color: '#6B7280', fontSize: '0.82rem' }}>{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="section">
          <div className="container" style={{ maxWidth: '760px' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <span className="section-label">Nos services</span>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.4rem, 3.5vw, 2rem)' }}>Comment pouvons-nous vous aider ?</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              {[
                { icon: '📺', title: 'Nouvel abonnement', desc: 'Choisissez votre forfait et payez via Orange Money, Wave ou MTN MoMo. Activation en 5 minutes.' },
                { icon: '🔧', title: 'Installation & configuration', desc: "Aide pas à pas pour Smart TV, Android, iPhone, PC. On vous guide sur WhatsApp avec captures d'écran." },
                { icon: '🔄', title: 'Renouvellement', desc: 'Renouvelez votre abonnement facilement. Envoyez "renouvellement" sur WhatsApp et c\'est fait.' },
                { icon: '🎁', title: 'Essai gratuit 24h', desc: 'Testez notre service sans paiement. Demandez votre essai et recevez vos codes en quelques minutes.' },
                { icon: '⚙️', title: 'Problèmes techniques', desc: 'Buffering, écran noir, erreur de connexion ? Notre équipe diagnostique et résout le problème rapidement.' },
                { icon: '💬', title: 'Questions générales', desc: 'Nombre de chaînes, compatibilité appareil, couverture réseau… posez toutes vos questions.' },
              ].map(item => (
                <div key={item.title} className="card">
                  <div style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>{item.icon}</div>
                  <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, color: 'var(--color-text)', fontSize: '0.95rem', marginBottom: '0.5rem' }}>{item.title}</h3>
                  <p style={{ color: '#9CA3AF', fontSize: '0.85rem', lineHeight: 1.6 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="section" style={{ background: 'var(--color-surface-2)' }}>
          <div className="container" style={{ maxWidth: '760px' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <span className="section-label">Avis clients</span>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.4rem, 3.5vw, 2rem)' }}>Ce que disent nos clients du support</h2>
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
        <section className="section">
          <div className="container" style={{ maxWidth: '760px' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <span className="section-label">FAQ</span>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.4rem, 3.5vw, 2rem)' }}>Questions sur le support</h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {contactFaqs.map((faq, i) => (
                <details key={i} className="faq-item">
                  <summary>{faq.q}</summary>
                  <div className="faq-answer">{faq.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="section" style={{ background: 'var(--color-surface-2)' }}>
          <div className="container" style={{ textAlign: 'center', maxWidth: '600px' }}>
            <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, color: 'var(--color-text)', fontSize: 'clamp(1.3rem, 3vw, 1.8rem)', marginBottom: '1rem' }}>
              Prêt à nous contacter ?
            </h2>
            <p style={{ color: '#9CA3AF', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '2rem' }}>
              Que ce soit pour un nouvel abonnement, un renouvellement ou une question technique, notre équipe vous répond en moins de 5 minutes.
            </p>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" id="contact-bottom-cta" className="btn-whatsapp pulse-glow" style={{ fontSize: '1.1rem', padding: '1rem 2.5rem' }}>
              📱 Écrire sur WhatsApp
            </a>
            <p style={{ marginTop: '1.5rem', color: '#6B7280', fontSize: '0.85rem' }}>
              Ou consultez notre <Link href="/faq" style={{ color: '#F97316', fontWeight: 600 }}>FAQ</Link> · <Link href="/essai-gratuit" style={{ color: '#F97316', fontWeight: 600 }}>Essai gratuit 24h</Link> · <Link href="/abonnement-iptv-cote-divoire" style={{ color: '#F97316', fontWeight: 600 }}>Nos tarifs</Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
