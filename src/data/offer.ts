/**
 * Offre Kanvo Studio, d'après 01_marque/offre.md (validée le 2026-12-09).
 * Prix nets en FCFA (statut fiscal à confirmer, voir offre.md §6).
 */
export const offers = [
  { ref: 'K-PRE', name: 'Pack Présence', price: 350000, perMonth: false, summary: 'Site professionnel de 5 pages, mobile d’abord, WhatsApp, SEO de base, Google Business Profile, domaine et hébergement pour 1 an.' },
  { ref: 'K-ESS', name: 'Maintenance Essentiel', price: 15000, perMonth: true, summary: 'Hébergement, HTTPS, domaine, sauvegardes, mises à jour, 30 min de modifications par mois.' },
  { ref: 'K-SER', name: 'Maintenance Sérénité', price: 30000, perMonth: true, summary: 'Tout l’Essentiel, 2 h de modifications par mois, fiche Google mise à jour, rapport mensuel.' },
  { ref: 'K-SEO', name: 'SEO local, mise en place', price: 100000, perMonth: false, summary: 'Audit de départ, fiche Google optimisée, 10 annuaires, pages locales, stratégie d’avis.' },
  { ref: 'K-SUI', name: 'SEO local, suivi', price: 50000, perMonth: true, summary: '4 publications Google par mois, 1 article, réponses aux avis, rapport mensuel.' },
];

export const founder = {
  discount: 35,
  places: 3,
  pack: 227500,
  seo: 65000,
};

export const packIncluded = [
  'Jusqu’à 5 pages (par exemple : accueil, à propos, services, réalisations, contact)',
  'Design sur mesure à partir de votre logo et de vos couleurs, pensé pour le téléphone',
  'Objectif : l’accueil s’ouvre en moins de 3 secondes en 3G',
  'Bouton WhatsApp, appel direct et lien Google Maps',
  'Formulaire de contact reçu par e-mail, avec protection anti-spam',
  'SEO de base : titres, descriptions, aperçu de partage, plan du site, données structurées, Google Search Console',
  'Création ou reprise de votre fiche Google Business Profile',
  'Domaine .com ou .bj pour 1 an, à votre nom',
  'Hébergement et HTTPS pour 1 an',
  'Adresse e-mail pro de redirection (contact@votre-domaine)',
  '2 tours de corrections : un sur la maquette, un sur le site',
  'Formation de 1 h (à Cotonou ou en visio) et guide PDF',
  'Garantie de 30 jours après la mise en ligne',
];

export const packExcluded = [
  'La rédaction complète des textes (vous fournissez vos contenus, nous les mettons en forme)',
  'Les photos et vidéos professionnelles, le logo',
  'Le paiement en ligne, la boutique, l’espace membre, le multilingue (en option)',
  'La publicité payante et la gestion des réseaux sociaux',
  'Les frais des opérateurs Mobile Money ou des agrégateurs',
];

export const options = [
  { name: 'Page supplémentaire', price: '25 000 FCFA' },
  { name: 'Version anglaise (jusqu’à 5 pages, sélecteur de langue)', price: '80 000 FCFA' },
  { name: 'Rédaction des textes par Kanvo', price: '15 000 FCFA par page' },
  { name: 'Paiement en ligne Mobile Money et carte (FedaPay ou Kkiapay)', price: '75 000 FCFA' },
  { name: 'Actualités ou blog modifiable par vous', price: '60 000 FCFA' },
  { name: 'Catalogue jusqu’à 30 fiches, avec filtres (biens, formations, programmes)', price: '100 000 FCFA' },
  { name: 'Photos, vidéo, logo (partenaires locaux)', price: 'Sur devis' },
];
