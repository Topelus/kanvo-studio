/**
 * Configuration du site Kanvo Studio : le seul fichier de données « entreprise ».
 * Les composants (rail, pied de page, SEO, WhatsApp, formulaire, données
 * structurées) le lisent automatiquement.
 */

export type Locale = 'fr';

export const site = {
  name: 'Kanvo Studio',
  /** Raison sociale : à compléter quand le statut juridique sera réglé. */
  legalName: 'Kanvo Studio',
  tagline: {
    fr: 'Création de sites web à Cotonou, Bénin',
  },
  description: {
    fr: "Kanvo Studio crée des sites web rapides pour les écoles, incubateurs et promoteurs immobiliers du Bénin : WhatsApp, Mobile Money, Google. Audit gratuit.",
  },

  /** URL publique définitive, sans barre finale. */
  url: 'https://kanvostudio.com',

  locales: ['fr'] as Locale[],
  defaultLocale: 'fr' as Locale,

  contact: {
    phone: '+2290157398522',
    phoneDisplay: '+229 01 57 39 85 22',
    whatsapp: '2290157398522',
    whatsappMessage: {
      fr: 'Bonjour Kanvo Studio, je voudrais un audit gratuit de ma présence en ligne.',
    },
    email: 'contact.kanvostudio@gmail.com',
    address: {
      city: 'Cotonou',
      region: 'Littoral',
      country: 'BJ',
    },
  },

  /** Prix indicatifs (schema.org). */
  priceRange: '15 000 – 350 000 FCFA',

  /** Formulaire : clé Web3Forms liée à contact.kanvostudio@gmail.com. Vide = formulaire inactif. */
  form: {
    web3formsKey: 'c1062ccb-64d0-4eb2-81f5-9c87987d1e9a', // clé publique Web3Forms (contact.kanvostudio@gmail.com), visible dans la page par conception
  },

  social: {
    facebook: '',
    instagram: '',
    linkedin: '',
  },

  ogImage: '/og-default.jpg',

  concept: {
    enabled: false,
    realName: '',
  },
} as const;

export type Site = typeof site;
