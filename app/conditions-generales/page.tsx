import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: "Conditions Générales — IPTV Ivoire",
  description: "Conditions générales d'utilisation du service IPTV Ivoire. Abonnements, paiement, activation, support et responsabilités.",
  alternates: { canonical: 'https://iptvivoire.com/conditions-generales' },
  robots: { index: true, follow: true },
}

const sections = [
  {
    title: "1. Objet",
    content: `Les présentes conditions générales d'utilisation (CGU) régissent l'utilisation du service IPTV proposé par IPTV Ivoire via le site iptvivoire.com et les applications associées. En souscrivant à nos services, vous acceptez l'intégralité de ces conditions.`,
  },
  {
    title: "2. Description du service",
    content: `IPTV Ivoire propose un service de télévision par internet (IPTV) donnant accès à :

• Plus de 22 000 chaînes de télévision en qualité HD et 4K.
• Un catalogue de plus de 124 580 films et séries en vidéo à la demande (VOD).
• Un service de catch-up (replay) jusqu'à 7 jours.
• La possibilité de regarder sur jusqu'à 5 appareils simultanément.

Le service est accessible sur Smart TV, Android, iPhone/iPad, PC/Mac et tout appareil compatible avec les applications IPTV.`,
  },
  {
    title: "3. Abonnements et tarifs",
    content: `Les forfaits disponibles sont :

• **2 mois** : 5 900 FCFA
• **3 mois** : 7 900 FCFA (le plus populaire)
• **13 mois (annuel)** : 24 900 FCFA (meilleur rapport qualité-prix)

Les tarifs sont indiqués en Francs CFA (FCFA / XOF). IPTV Ivoire se réserve le droit de modifier ses tarifs. Toute modification sera communiquée avant son entrée en vigueur.`,
  },
  {
    title: "4. Paiement",
    content: `Les moyens de paiement acceptés sont :

• Orange Money
• Wave
• MTN Mobile Money (MoMo)
• Moov Money

Le paiement s'effectue via WhatsApp. Après réception et vérification du paiement, l'activation du service est réalisée dans un délai maximum de 5 minutes.

Aucune information de paiement sensible (code PIN, mot de passe) n'est demandée par notre équipe. Ne communiquez jamais ces informations.`,
  },
  {
    title: "5. Activation et essai gratuit",
    content: `L'activation du service se fait en quelques minutes après confirmation du paiement. Les identifiants de connexion sont transmis directement via WhatsApp.

Un essai gratuit de 24 heures est proposé sans obligation d'achat ni paiement. L'accès se désactive automatiquement à l'issue des 24 heures.`,
  },
  {
    title: "6. Durée et renouvellement",
    content: `L'abonnement est valable pour la durée choisie (2 mois, 3 mois ou 13 mois) à compter de la date d'activation. Il n'y a pas de renouvellement automatique.

À l'expiration de votre abonnement, le service est désactivé. Pour continuer, contactez-nous sur WhatsApp pour renouveler.`,
  },
  {
    title: "7. Utilisation acceptable",
    content: `Le service est destiné à un usage personnel et familial. Il est interdit de :

• Revendre ou redistribuer les identifiants de connexion à des tiers non autorisés.
• Utiliser le service à des fins commerciales sans accord écrit d'IPTV Ivoire.
• Tenter de contourner les mesures de sécurité du service.
• Utiliser le service d'une manière qui pourrait endommager ou surcharger nos serveurs.

IPTV Ivoire se réserve le droit de suspendre ou résilier tout compte en cas de violation de ces conditions.`,
  },
  {
    title: "8. Support technique",
    content: `Notre équipe de support est disponible 24h/24, 7j/7 via WhatsApp. Le support comprend :

• L'aide à l'installation et à la configuration sur tous les appareils supportés.
• Le diagnostic et la résolution des problèmes techniques (buffering, connexion, qualité d'image).
• L'accompagnement pour le renouvellement d'abonnement.

Le délai de réponse moyen est de moins de 5 minutes.`,
  },
  {
    title: "9. Responsabilité",
    content: `IPTV Ivoire s'efforce de maintenir un service de qualité disponible en permanence. Toutefois, nous ne pouvons garantir l'absence d'interruptions liées à :

• La maintenance technique planifiée.
• Des problèmes de réseau internet de votre fournisseur d'accès (Orange, MTN, Moov).
• Des événements de force majeure.

En cas d'interruption prolongée de service, IPTV Ivoire compensera les utilisateurs affectés par une extension de la durée de leur abonnement.`,
  },
  {
    title: "10. Modification des CGU",
    content: `IPTV Ivoire se réserve le droit de modifier les présentes CGU. Les modifications prennent effet dès leur publication sur cette page. L'utilisation continue du service après modification vaut acceptation des nouvelles conditions.`,
  },
  {
    title: "11. Droit applicable",
    content: `Les présentes CGU sont régies par le droit ivoirien. En cas de litige, les parties s'engagent à rechercher une solution amiable avant tout recours judiciaire. À défaut, les tribunaux d'Abidjan seront seuls compétents.`,
  },
]

export default function ConditionsGeneralesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="section geo-pattern">
          <div className="container" style={{ maxWidth: '760px' }}>
            <Breadcrumbs items={[{ name: 'Accueil', href: '/' }, { name: 'Conditions générales', href: '/conditions-generales' }]} />
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <span className="section-label">Légal</span>
              <h1 className="section-title" style={{ fontSize: 'clamp(1.6rem, 4vw, 2.5rem)' }}>
                Conditions Générales d&apos;Utilisation
              </h1>
              <p className="section-subtitle" style={{ margin: '0 auto' }}>
                Dernière mise à jour : octobre 2026
              </p>
            </div>

            <div className="card" style={{ marginBottom: '2rem' }}>
              <p style={{ color: '#9CA3AF', fontSize: '0.92rem', lineHeight: 1.8 }}>
                Bienvenue sur IPTV Ivoire. En utilisant notre service, vous acceptez les conditions générales ci-dessous. Veuillez les lire attentivement avant de souscrire à un abonnement.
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
                Des questions sur nos conditions ?
              </h2>
              <p style={{ color: '#9CA3AF', marginBottom: '1rem', fontSize: '0.9rem' }}>
                Notre équipe est à votre disposition pour toute clarification.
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
