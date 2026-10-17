import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: "Politique de Confidentialité — IPTV Ivoire",
  description: "Politique de confidentialité d'IPTV Ivoire. Découvrez comment nous protégeons vos données personnelles et respectons votre vie privée.",
  alternates: { canonical: 'https://iptvivoire.com/politique-de-confidentialite' },
  robots: { index: true, follow: true },
}

const sections = [
  {
    title: "1. Collecte des données",
    content: `Lors de votre utilisation de nos services, nous pouvons collecter les informations suivantes :

• **Informations de contact** : numéro WhatsApp utilisé pour nous contacter.
• **Informations de paiement** : référence de transaction Orange Money, Wave, MTN MoMo ou Moov Money (nous ne stockons jamais vos codes PIN ou mots de passe de paiement mobile).
• **Informations techniques** : type d'appareil utilisé (Smart TV, Android, iPhone, PC), adresse IP de connexion.
• **Informations de navigation** : pages visitées sur iptvivoire.com, durée de visite, via des cookies analytiques.`,
  },
  {
    title: "2. Utilisation des données",
    content: `Nous utilisons vos données uniquement pour :

• Activer et gérer votre abonnement IPTV.
• Vous fournir un support technique via WhatsApp.
• Vous envoyer des notifications relatives à votre abonnement (renouvellement, expiration).
• Améliorer notre service et notre site web.

Nous ne vendons, ne louons et ne partageons jamais vos données personnelles avec des tiers à des fins commerciales.`,
  },
  {
    title: "3. Cookies",
    content: `Notre site utilise des cookies pour :

• **Cookies essentiels** : nécessaires au fonctionnement du site (session, préférences d'affichage).
• **Cookies analytiques** : mesure d'audience anonyme pour améliorer notre service.

Vous pouvez désactiver les cookies dans les paramètres de votre navigateur. La désactivation des cookies essentiels peut affecter le fonctionnement du site.`,
  },
  {
    title: "4. Sécurité des données",
    content: `Nous mettons en œuvre des mesures de sécurité appropriées pour protéger vos données :

• Les communications via WhatsApp bénéficient du chiffrement de bout en bout.
• Les données de paiement transitent par les plateformes sécurisées d'Orange Money, Wave, MTN MoMo et Moov Money.
• Nos serveurs utilisent le protocole HTTPS pour toutes les communications.
• L'accès aux données est limité aux membres autorisés de notre équipe.`,
  },
  {
    title: "5. Conservation des données",
    content: `Vos données sont conservées :

• **Données de compte** : pendant la durée de votre abonnement et 12 mois après expiration.
• **Données de paiement** : références de transaction conservées 24 mois pour le suivi comptable.
• **Données de navigation** : cookies analytiques conservés maximum 13 mois.

Vous pouvez demander la suppression de vos données à tout moment en nous contactant sur WhatsApp.`,
  },
  {
    title: "6. Vos droits",
    content: `Conformément à la législation ivoirienne sur la protection des données personnelles, vous disposez des droits suivants :

• **Droit d'accès** : obtenir une copie de vos données personnelles.
• **Droit de rectification** : corriger des données inexactes.
• **Droit de suppression** : demander l'effacement de vos données.
• **Droit d'opposition** : vous opposer au traitement de vos données.

Pour exercer ces droits, contactez-nous sur WhatsApp. Nous répondons à toute demande dans un délai de 72 heures.`,
  },
  {
    title: "7. Modifications",
    content: `Nous nous réservons le droit de modifier cette politique de confidentialité à tout moment. Les modifications prennent effet dès leur publication sur cette page. La date de dernière mise à jour est indiquée en haut de cette page.`,
  },
]

export default function PolitiqueConfidentialitePage() {
  return (
    <>
      <Header />
      <main>
        <section className="section geo-pattern">
          <div className="container" style={{ maxWidth: '760px' }}>
            <Breadcrumbs items={[{ name: 'Accueil', href: '/' }, { name: 'Politique de confidentialité', href: '/politique-de-confidentialite' }]} />
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <span className="section-label">Légal</span>
              <h1 className="section-title" style={{ fontSize: 'clamp(1.6rem, 4vw, 2.5rem)' }}>
                Politique de Confidentialité
              </h1>
              <p className="section-subtitle" style={{ margin: '0 auto' }}>
                Dernière mise à jour : octobre 2026
              </p>
            </div>

            <div className="card" style={{ marginBottom: '2rem' }}>
              <p style={{ color: '#9CA3AF', fontSize: '0.92rem', lineHeight: 1.8 }}>
                IPTV Ivoire (iptvivoire.com) s&apos;engage à protéger la vie privée de ses utilisateurs. Cette politique de confidentialité explique quelles données nous collectons, comment nous les utilisons et quels sont vos droits.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {sections.map((section, i) => (
                <div key={i} className="card">
                  <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, color: 'var(--color-text)', fontSize: '1.1rem', marginBottom: '1rem' }}>
                    {section.title}
                  </h2>
                  <div style={{ color: '#9CA3AF', fontSize: '0.9rem', lineHeight: 1.8, whiteSpace: 'pre-line' }}
                    dangerouslySetInnerHTML={{ __html: section.content.replace(/\*\*(.*?)\*\*/g, '<strong style="color: var(--color-text)">$1</strong>') }} />
                </div>
              ))}
            </div>

            <div className="card" style={{ marginTop: '2rem', textAlign: 'center', background: 'rgba(249,115,22,0.05)', border: '1px solid rgba(249,115,22,0.2)' }}>
              <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, color: 'var(--color-text)', marginBottom: '0.75rem', fontSize: '1.1rem' }}>
                Une question sur vos données ?
              </h2>
              <p style={{ color: '#9CA3AF', marginBottom: '1rem', fontSize: '0.9rem' }}>
                Contactez-nous sur WhatsApp pour exercer vos droits ou poser une question.
              </p>
              <Link href="/contact" className="btn-primary" style={{ fontSize: '0.9rem' }}>
                Nous contacter
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
