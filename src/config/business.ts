import type { BusinessConfig } from './types'

const INSTAGRAM = 'https://www.instagram.com/latelierzenith/'
/** Ouvre directement la conversation Instagram (« DM pour commander »). */
const INSTAGRAM_DM = 'https://ig.me/m/latelierzenith'
const FACEBOOK = 'https://www.facebook.com/share/1Cr31LRf6n/'
const WHATSAPP_CHANNEL = 'https://whatsapp.com/channel/0029Vb7ugol4o7qNw38yXB0a'

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  L’ATELIER ZÉNITH — boutique de vêtements femme, Témara
 *  All client data for this card lives here. See README.md › Personnalisation.
 *
 *  Sources : profil Instagram @latelierzenith (« ZENITH | Boutique vêtements
 *  femme », bio, stories « Horaires », « Tailles », « Looks », « Avis »),
 *  page Facebook « Latelier Zénith », chaîne WhatsApp « Zenith »
 *  (« بيع جميع الملابس النسائية ») et l’épingle Google Maps (Témara
 *  centre). Numéro communiqué par le client : +212 6 51 15 57 50.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const business: BusinessConfig = {
  company: {
    name: 'L’Atelier Zénith',
    activity: 'Boutique de vêtements femme',
    slogan: 'L’élégance au quotidien. Mode femme chic & moderne, livraison partout au Maroc.',
    eyebrow: 'Boutique vêtements femme',
  },

  logo: {
    // Logo officiel, détouré depuis la photo de l’enseigne (source-photos/logo-photo.png).
    // logo.png sert à la carte PDF et à l’image de partage.
    src: '/brand/logo.webp',
    width: 900,
    height: 788,
    alt: 'L’Atelier Zenith, mode & life style',
    wordmark: { overline: 'L’Atelier', primary: 'Zénith', secondary: 'MODE & LIFE STYLE' },
  },

  profile: {
    firstName: 'L’Atelier',
    lastName: 'Zénith',
    role: 'Boutique de vêtements femme',
    // Pas de photo : le logo officiel sert d’avatar.
  },

  contact: {
    phone: '+212651155750',
    phoneDisplay: '+212 6 51 15 57 50',
    // Les boutons WhatsApp ouvrent la chaîne « Zenith » (choix du client).
    whatsappUrl: WHATSAPP_CHANNEL,
    // Commandes aussi en DM Instagram (« DM pour commander »).
    orderUrl: INSTAGRAM_DM,
    orderLabel: 'Commander',
    address: {
      // Quartier confirmé par le client (rue non communiquée).
      street: 'Centre-ville',
      city: 'Témara',
      country: 'Maroc',
    },
    // Lien Google Maps fourni par le client.
    mapsUrl: 'https://maps.app.goo.gl/cmgG6N9SVzJrxqX7A',
  },

  // Noir & or, comme le logo de l’enseigne (or du logo : #9A8733).
  theme: {
    background: '#08080A',
    soft: '#17150F',
    primary: '#B8A24A',
    primaryDark: '#9A8733',
    rose: '#D4C27A',
    ink: '#F2ECDA',
    surface: '#111010',
    onPrimary: '#0A0A0A',
    muted: '#A49C86',
    line: '#2B2717',
    gold: '#9A8733',
    scheme: 'dark',
  },

  // Cartes tirées de la bio et des stories à la une d’Instagram. Pas de prix affichés.
  categories: {
    eyebrow: 'La boutique',
    title: 'L’élégance au quotidien.',
    subtitle: 'Manteaux, blazers, vestes, cardigans, jupes et robes : une mode femme chic et moderne.',
    items: [
      {
        id: 'commander',
        title: 'Commander en DM',
        description: 'Un article vous plaît ? Écrivez-nous sur Instagram : taille, couleur, disponibilité. Livraison partout au Maroc.',
        icon: 'bag',
        link: { url: INSTAGRAM_DM, label: 'Écrire sur Instagram' },
      },
      {
        id: 'looks',
        title: 'Looks',
        description: 'Nos tenues et inspirations, dans la story « Looks ».',
        icon: 'gallery',
        link: { url: INSTAGRAM, label: 'Voir sur Instagram' },
      },
      {
        id: 'tailles',
        title: 'Guide des tailles',
        description: 'Trouvez votre taille avec la story « Tailles ».',
        icon: 'ruler',
        link: { url: INSTAGRAM, label: 'Voir sur Instagram' },
      },
      {
        id: 'avis',
        title: 'Avis clientes',
        description: 'Les retours de nos clientes, dans la story « Avis ».',
        icon: 'reviews',
        link: { url: INSTAGRAM, label: 'Voir sur Instagram' },
      },
      {
        id: 'horaires',
        title: 'Horaires',
        description: 'Les horaires d’ouverture, dans la story « Horaires ».',
        icon: 'clock',
        link: { url: INSTAGRAM, label: 'Voir sur Instagram' },
      },
    ],
    cta: {
      eyebrow: 'Nouveautés',
      title: 'Ne manquez aucun arrivage',
      text: 'Rejoignez la chaîne WhatsApp Zenith pour voir les nouveautés en premier.',
      button: 'Rejoindre la chaîne',
      url: WHATSAPP_CHANNEL,
    },
  },

  // Façade de la boutique (photo envoyée par le client, source-photos/boutique-facade.jpg).
  office: {
    src: '/images/boutique.webp',
    alt: 'Façade de la boutique Zenith à Témara, vitrines éclairées',
    width: 1200,
    height: 900,
  },

  quote: {
    cta: 'Commander',
    whatsappMessage: 'Bonjour L’Atelier Zénith, je souhaite commander un article.',
  },

  share: {
    // Final production URL (custom domain or *.vercel.app).
    // Leave empty to always use the URL the page is opened from.
    canonicalUrl: '',
    title: 'L’Atelier Zénith — Boutique vêtements femme',
    text: 'Carte de visite digitale de L’Atelier Zénith, boutique de vêtements femme à Témara. Livraison partout au Maroc.',
  },

  social: [
    { label: 'Instagram', url: INSTAGRAM, icon: 'instagram', handle: '@latelierzenith' },
    { label: 'Facebook', url: FACEBOOK, icon: 'facebook', handle: 'Latelier Zénith' },
    { label: 'Chaîne', url: WHATSAPP_CHANNEL, icon: 'whatsapp', handle: 'Chaîne WhatsApp Zenith' },
  ],

  seo: {
    title: 'L’Atelier Zénith — Boutique vêtements femme',
    description:
      'L’Atelier Zénith, boutique de vêtements femme chic & moderne à Témara. Commande par message sur Instagram, livraison partout au Maroc.',
  },

  popcard: {
    showBranding: false,
    url: '',
  },
}

export default business
