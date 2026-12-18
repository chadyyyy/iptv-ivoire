// Step-by-step device guides shown as sections on /installation.

export const deviceGuides: Record<string, {
  name: string; emoji: string; description: string
  steps: { title: string; details: string }[]
}> = {
  'smart-tv': {
    name: 'Smart TV (Samsung & LG)',
    emoji: '📺',
    description: "Guide d'installation IPTV sur Smart TV Samsung et LG en Côte d'Ivoire.",
    steps: [
      { title: "Téléchargez l'application", details: "Sur Samsung : ouvrez Smart Hub → Applications → cherchez « IPTV Smarters » et installez. Sur LG : Content Store → cherchez « IPTV Smarters Pro »." },
      { title: "Ouvrez l'application", details: "Lancez IPTV Smarters Pro depuis le menu applications de votre TV." },
      { title: "Sélectionnez 'Login with Xtream Codes API'", details: "Choisissez cette option dans l'écran de connexion." },
      { title: "Entrez vos identifiants", details: "Saisissez l'URL du serveur, le nom d'utilisateur et le mot de passe que vous avez reçus sur WhatsApp après votre abonnement." },
      { title: "Chargement des chaînes", details: "L'application charge automatiquement les 22 840 chaînes. Cela prend 1 à 2 minutes selon votre connexion." },
      { title: "Profitez !", details: "Naviguez dans les catégories : Chaînes Ivoiriennes, Sport, Cinéma, etc. Bonne télévision !" },
    ],
  },
  'android': {
    name: 'Android / TV Box',
    emoji: '🤖',
    description: "Guide d'installation IPTV sur Android TV Box, téléphone ou tablette Android.",
    steps: [
      { title: "Ouvrez le Play Store", details: "Sur votre appareil Android, ouvrez le Google Play Store." },
      { title: "Installez IPTV Smarters Pro", details: "Recherchez « IPTV Smarters Pro » et installez l'application (gratuite)." },
      { title: "Lancez l'application", details: "Ouvrez IPTV Smarters Pro et acceptez les conditions d'utilisation." },
      { title: "Connectez-vous avec vos identifiants", details: "Sélectionnez « Login with Xtream Codes API » et entrez l'URL, le nom d'utilisateur et le mot de passe reçus sur WhatsApp." },
      { title: "Chargement de la liste", details: "Les chaînes se chargent automatiquement. Attendez 1-2 minutes." },
      { title: "Regardez !", details: "Profitez des 22 840 chaînes HD et 4K, et de la VOD avec 124 580 films." },
    ],
  },
  'iphone': {
    name: 'iPhone / iPad (iOS)',
    emoji: '🍎',
    description: "Guide d'installation IPTV sur iPhone et iPad en Côte d'Ivoire.",
    steps: [
      { title: "Ouvrez l'App Store", details: "Sur votre iPhone ou iPad, ouvrez l'App Store d'Apple." },
      { title: "Téléchargez IPTV Smarters Pro", details: "Recherchez « IPTV Smarters Pro » et téléchargez l'application (gratuite)." },
      { title: "Accordez les permissions", details: "Autorisez l'accès au réseau local si demandé." },
      { title: "Connectez-vous", details: "Sélectionnez « Login with Xtream Codes » et entrez vos identifiants reçus par WhatsApp." },
      { title: "Chargez vos chaînes", details: "La liste des chaînes se charge en 1-2 minutes." },
      { title: "Profitez en HD !", details: "Regardez vos chaînes préférées en HD sur votre iPhone ou iPad partout en Côte d'Ivoire." },
    ],
  },
  'pc': {
    name: 'PC / Mac',
    emoji: '💻',
    description: "Guide d'installation IPTV sur PC Windows ou Mac en Côte d'Ivoire.",
    steps: [
      { title: "Téléchargez VLC ou IPTV Smarters", details: "Sur PC Windows : téléchargez IPTV Smarters sur le Microsoft Store. Sur Mac : utilisez IINA ou VLC." },
      { title: "Alternative : Navigateur web", details: "Vous pouvez aussi utiliser notre lecteur web directement depuis votre navigateur (Chrome, Firefox, Safari)." },
      { title: "Importez la liste M3U", details: "Entrez l'URL M3U que nous vous envoyons via WhatsApp dans le lecteur de votre choix." },
      { title: "Ou utilisez Xtream Codes", details: "Dans IPTV Smarters pour Windows, sélectionnez « Login with Xtream Codes » et entrez vos identifiants." },
      { title: "Chargez et profitez", details: "La liste des 22 840 chaînes se charge automatiquement. Regardez en plein écran !" },
    ],
  },
  'iptv-smarters-pro': {
    name: 'IPTV Smarters Pro',
    emoji: '▶️',
    description: "Guide de configuration IPTV Smarters Pro — le meilleur lecteur IPTV en Côte d'Ivoire.",
    steps: [
      { title: "Téléchargez IPTV Smarters Pro", details: "Disponible sur Play Store (Android), App Store (iOS) et Microsoft Store (Windows). Recherchez « IPTV Smarters Pro »." },
      { title: "Ouvrez l'application", details: "Lancez l'application et acceptez les conditions." },
      { title: "Choisissez votre méthode de connexion", details: "Sélectionnez « Login with Xtream Codes API » — c'est la méthode recommandée." },
      { title: "Entrez l'URL du serveur", details: "Collez l'URL que nous vous envoyons via WhatsApp (ex: http://serveur.iptvivoire.com:8080)." },
      { title: "Entrez vos identifiants", details: "Copiez-collez le nom d'utilisateur et le mot de passe reçus sur WhatsApp." },
      { title: "Cliquez sur Connexion", details: "Les chaînes se chargent en 1-2 minutes selon votre connexion internet." },
      { title: "Naviguez dans les catégories", details: "Retrouvez vos chaînes par catégorie : Ivoiriennes, Africaines, Sport, Cinéma, Françaises, etc." },
      { title: "Astuce buffering", details: "Si vous rencontrez des saccades, activez le cache dans les paramètres : Préférences → Buffer → 5000ms." },
    ],
  },
}
