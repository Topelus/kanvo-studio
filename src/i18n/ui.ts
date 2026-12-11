import { site } from '../site.config';

/** Chemins des pages. Ajouter une page : une entrée ici + un fichier dans src/pages. */
export const routes = {
  home: '/',
  realisations: '/realisations/',
  ecoles: '/ecoles/',
  sae: '/structures-accompagnement/',
  immo: '/immobilier/',
  offre: '/offre/',
  methode: '/methode/',
  contact: '/contact/',
  thanks: '/merci/',
  privacy: '/confidentialite/',
} as const;

export type RouteKey = keyof typeof routes;

/** Navigation principale (rail et onglets mobiles). `group` regroupe les secteurs. */
export const nav: { key: RouteKey; label: string; short?: string; group?: 'secteurs' }[] = [
  { key: 'home', label: 'Accueil' },
  { key: 'realisations', label: 'Réalisations' },
  { key: 'ecoles', label: 'Écoles et formations', short: 'Écoles', group: 'secteurs' },
  { key: 'sae', label: 'Incubateurs et SAE', short: 'Incubateurs', group: 'secteurs' },
  { key: 'immo', label: 'Immobilier diaspora', short: 'Immobilier', group: 'secteurs' },
  { key: 'offre', label: 'Offre et prix', short: 'Offre' },
  { key: 'methode', label: 'Méthode' },
  { key: 'contact', label: 'Contact' },
];

/** Lien WhatsApp avec message prérempli (encodé). */
export function whatsappLink(message?: string): string {
  const text = message ?? site.contact.whatsappMessage.fr;
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Montant en FCFA avec espaces insécables fines : 350 000 FCFA. */
export function fcfa(n: number): string {
  // Espace insécable (U+00A0) : l'espace fine (U+202F) manque dans Outfit et disparaît dans les gros prix.
  return `${n.toLocaleString('fr-FR').replace(/[\s\u202f]/g, '\u00a0')}\u00a0FCFA`;
}
