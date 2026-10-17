export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'IPTV Ivoire',
    url: 'https://iptvivoire.com',
    logo: 'https://iptvivoire.com/og/homepage.jpg',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      availableLanguage: 'French',
      contactOption: 'TollFree',
    },
    areaServed: [
      { '@type': 'Country', name: "Côte d'Ivoire" },
      { '@type': 'Country', name: 'Sénégal' },
      { '@type': 'Country', name: 'Mali' },
      { '@type': 'Country', name: 'Burkina Faso' },
    ],
    sameAs: [
      'https://web.facebook.com/iptvabidjan/'
    ],
  }
}

export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'IPTV Ivoire',
    description: "Service IPTV premium en Côte d'Ivoire — 22 840 chaînes, paiement Orange Money et Wave",
    url: 'https://iptvivoire.com',
    image: 'https://iptvivoire.com/og/homepage.jpg',
    priceRange: '5900-24900 FCFA',
    currenciesAccepted: 'XOF',
    paymentAccepted: 'Orange Money, Wave, MTN MoMo, Moov Money',
    areaServed: 'CI',
    telephone: '+33977195576',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Abidjan',
      addressRegion: "District Autonome d'Abidjan",
      addressCountry: 'CI',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 5.3600,
      longitude: -3.9945,
    },
    sameAs: [
      'https://web.facebook.com/iptvabidjan/'
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
  }
}

export function getProductSchema(plan: {
  name: string
  price: string
  description: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: plan.name,
    description: plan.description,
    image: 'https://iptvivoire.com/og/meilleur-abonnement-iptv-cote-divoire-2026.png',
    brand: { '@type': 'Brand', name: 'IPTV Ivoire' },
    offers: {
      '@type': 'Offer',
      price: plan.price,
      priceCurrency: 'XOF',
      availability: 'https://schema.org/InStock',
      url: 'https://iptvivoire.com/abonnement-iptv-cote-divoire',
      seller: { '@type': 'Organization', name: 'IPTV Ivoire' },
    },
  }
}


export function getFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export function getArticleSchema(post: {
  title: string
  description: string
  slug: string
  publishedAt: string
  updatedAt: string
  image?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    url: `https://iptvivoire.com/blog/${post.slug}`,
    image: post.image || 'https://iptvivoire.com/og/homepage.jpg',
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      '@type': 'Person',
      name: 'Kouadio Amani',
      jobTitle: 'Rédacteur Tech & Télécoms',
      url: 'https://iptvivoire.com/a-propos',
      worksFor: { '@type': 'Organization', name: 'IPTV Ivoire' },
    },
    publisher: {
      '@type': 'Organization',
      name: 'IPTV Ivoire',
      logo: { '@type': 'ImageObject', url: 'https://iptvivoire.com/og/homepage.jpg' },
    },
    inLanguage: 'fr-CI',
  }
}

export function getServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'IPTV Ivoire — Télévision par Internet',
    description: "Service IPTV premium en Côte d'Ivoire offrant 22 840 chaînes HD/4K, 124 580 films et séries VOD, catch-up 7 jours et support WhatsApp 24/7.",
    provider: {
      '@type': 'Organization',
      name: 'IPTV Ivoire',
      url: 'https://iptvivoire.com',
    },
    serviceType: 'Télévision par Internet (IPTV)',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '3420',
      bestRating: '5',
      worstRating: '1',
    },
    areaServed: [
      { '@type': 'Country', name: "Côte d'Ivoire" },
      { '@type': 'Country', name: 'Sénégal' },
      { '@type': 'Country', name: 'Mali' },
      { '@type': 'Country', name: 'Burkina Faso' },
    ],
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: 'https://iptvivoire.com/abonnement-iptv-cote-divoire',
      servicePhone: '+33977195576',
    },
    offers: [
      { '@type': 'Offer', name: '2 mois', price: '5900', priceCurrency: 'XOF', availability: 'https://schema.org/InStock' },
      { '@type': 'Offer', name: '3 mois', price: '7900', priceCurrency: 'XOF', availability: 'https://schema.org/InStock' },
      { '@type': 'Offer', name: '13 mois (annuel)', price: '24900', priceCurrency: 'XOF', availability: 'https://schema.org/InStock' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Abonnements IPTV Ivoire',
      itemListElement: [
        { '@type': 'OfferCatalog', name: 'Chaînes TV', description: '22 840 chaînes HD/4K' },
        { '@type': 'OfferCatalog', name: 'VOD', description: '124 580 films et séries' },
        { '@type': 'OfferCatalog', name: 'Catch-up', description: 'Replay jusqu\'à 7 jours' },
      ],
    },
  }
}

export function getSoftwareAppSchema(app: { name: string; os: string; url: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: app.name,
    operatingSystem: app.os,
    applicationCategory: 'MultimediaApplication',
    url: app.url,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'XOF',
    },
  }
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function getSpeakableSchema(url: string, selectors: string[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    url,
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: selectors,
    },
  }
}

export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'IPTV Ivoire',
    url: 'https://iptvivoire.com',
  }
}

