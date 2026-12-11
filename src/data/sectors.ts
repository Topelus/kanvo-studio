/**
 * Contenu des 3 pages secteurs. Chaque page sert aussi de lien ciblé dans les messages de prospection
 * (03_marketing/modeles/). Les fonctions et prix viennent de 01_marque/offre.md.
 */
import photoEcole from '../assets/photos/secteur-ecole.jpg';
import photoIncub from '../assets/photos/secteur-incubateur.jpg';
import photoImmo from '../assets/photos/secteur-immo.jpg';
import type { RouteKey } from '../i18n/ui';

export type Sector = {
  key: RouteKey;
  demoRef: string;
  seoTitle: string;
  seoDescription: string;
  photo: ImageMetadata;
  kicker: string;
  title: string;
  lead: string;
  /** Phrase d'introduction ; « [] » marque l'emplacement de la pastille tissée. */
  statement: string;
  needsTitle: string;
  needs: { title: string; text: string }[];
  build: { text: string; option?: string }[];
  whatsapp: string;
  faq: { q: string; a: string }[];
};

export const sectors: Record<'ecoles' | 'sae' | 'immo', Sector> = {
  ecoles: {
    key: 'ecoles',
    demoRef: 'K-02',
    seoTitle: 'Site web pour école privée et centre de formation au Bénin',
    seoDescription: 'Kanvo Studio crée le site des écoles privées et centres de formation du Bénin : résultats, frais en FCFA, pré-inscription en ligne, WhatsApp. Audit gratuit.',
    photo: photoEcole,
    kicker: 'Écoles et centres de formation',
    title: 'Le site que les parents consultent avant de vous appeler',
    lead: 'Avant de visiter une école, les parents comparent sur leur téléphone. Votre site leur montre vos résultats, vos frais et vos cycles, et leur permet de pré-inscrire leur enfant ou de vous écrire sur WhatsApp.',
    statement: 'Les parents choisissent [] sur leur téléphone, souvent avant même d’appeler le secrétariat.',
    needsTitle: 'Ce que les parents cherchent',
    needs: [
      { title: 'Les résultats', text: 'Taux de réussite au CEP, au BEPC et au BAC : c’est le premier critère, et il doit se voir tout de suite.' },
      { title: 'Les frais', text: 'Scolarité, inscription, cantine, transport : en FCFA, par cycle, sans devoir appeler pour les connaître.' },
      { title: 'La vie de l’école', text: 'Cycles, encadrement, activités, sécurité : de quoi se faire une idée avant la visite.' },
      { title: 'Comment inscrire', text: 'Les pièces à fournir, les dates, et un moyen simple de commencer : formulaire ou WhatsApp.' },
    ],
    build: [
      { text: 'Une page par cycle (maternelle, primaire, collège, lycée) ou par formation' },
      { text: 'Les résultats aux examens mis en avant dès l’accueil' },
      { text: 'Les frais de scolarité affichés clairement en FCFA' },
      { text: 'La pré-inscription en ligne, reçue par e-mail, avec confirmation sur WhatsApp' },
      { text: 'Le paiement des frais de dossier par Mobile Money ou par carte', option: 'Option paiement' },
      { text: 'Des actualités que l’école publie elle-même', option: 'Option blog' },
      { text: 'Une version anglaise pour les parents de la diaspora', option: 'Option anglais' },
      { text: 'Une fiche Google complète, pour les recherches « école privée » de votre ville' },
    ],
    whatsapp: 'Bonjour Kanvo Studio, je représente une école et je voudrais un audit gratuit de notre présence en ligne.',
    faq: [
      { q: 'Pouvons-nous publier nous-mêmes les actualités et les résultats ?', a: 'Oui, avec l’option actualités (60 000 FCFA). Vous recevez une formation de 1 h et un guide PDF. Sans cette option, la maintenance Essentiel ou Sérénité couvre les petites mises à jour.' },
      { q: 'Où arrivent les pré-inscriptions ?', a: 'Par e-mail, à l’adresse de votre choix, avec un résumé clair. Le parent peut aussi poursuivre sur WhatsApp.' },
      { q: 'Et pour un centre de formation professionnelle ?', a: 'Le principe est le même. L’option catalogue (100 000 FCFA) présente jusqu’à 30 formations avec des filtres : durée, prix, prochaine session.' },
    ],
  },
  sae: {
    key: 'sae',
    demoRef: 'K-01',
    seoTitle: 'Site web pour incubateur, CCI et structure d’accompagnement au Bénin',
    seoDescription: 'Kanvo Studio crée le site des incubateurs, accélérateurs et structures d’accompagnement du Bénin : candidatures en ligne, portefeuille, impact, version anglaise.',
    photo: photoIncub,
    kicker: 'Incubateurs, CCI et structures d’accompagnement',
    title: 'Un site à la hauteur de vos programmes',
    lead: 'Candidats, bailleurs et partenaires vous jugent d’abord sur votre site. Il doit montrer vos programmes, vos entreprises et votre impact, et recevoir les candidatures sans dossiers perdus dans les e-mails.',
    statement: 'Vos candidats, vos bailleurs et vos partenaires [] ne cherchent pas la même chose. Votre site répond aux trois.',
    needsTitle: 'Ce que vos visiteurs cherchent',
    needs: [
      { title: 'Les candidats', text: 'L’appel en cours, les critères, la date limite et un formulaire qui fonctionne sur téléphone.' },
      { title: 'Les bailleurs', text: 'Vos chiffres d’impact, vos rapports, vos partenaires, et une version anglaise.' },
      { title: 'Les investisseurs', text: 'Le portefeuille des entreprises accompagnées, par secteur, avec leurs besoins.' },
      { title: 'Les entreprises', text: 'Vos ateliers et événements, l’inscription et, si besoin, le paiement par Mobile Money.' },
    ],
    build: [
      { text: 'Un appel à candidatures avec compte à rebours et formulaire structuré' },
      { text: 'Le portefeuille de vos entreprises, filtrable par secteur', option: 'Option catalogue' },
      { text: 'Une page impact et partenaires, pensée pour les bailleurs' },
      { text: 'Une version anglaise complète', option: 'Option anglais' },
      { text: 'L’agenda des ateliers, avec inscription et paiement Mobile Money', option: 'Option paiement' },
      { text: 'WhatsApp sur chaque page, avec un message prérempli selon la page' },
      { text: 'Des actualités que votre équipe publie elle-même', option: 'Option blog' },
    ],
    whatsapp: 'Bonjour Kanvo Studio, je représente une structure d’accompagnement et je voudrais un audit gratuit de notre présence en ligne.',
    faq: [
      { q: 'Pouvez-vous reprendre notre site actuel ?', a: 'Oui. L’audit gratuit dit ce qui peut être gardé (contenus, domaine) et ce qui doit être refait. Le domaine reste à votre nom.' },
      { q: 'Nos bailleurs demandent une version anglaise. Est-ce possible ?', a: 'Oui : l’option anglais (80 000 FCFA) couvre jusqu’à 5 pages, avec un sélecteur de langue. Le site Lagune Ventures, dans nos réalisations, est entièrement bilingue.' },
      { q: 'Comment fonctionne le partenariat pour nos entreprises ?', a: 'Vos entreprises bénéficient d’une remise sur le Pack Présence et nous animons un atelier gratuit pour vos cohortes. Les conditions exactes se discutent en rendez-vous, selon le nombre d’entreprises concernées.' },
    ],
  },
  immo: {
    key: 'immo',
    demoRef: 'K-03',
    seoTitle: 'Site web pour promoteur et agence immobilière au Bénin (diaspora)',
    seoDescription: 'Kanvo Studio crée le site des promoteurs et agences immobilières du Bénin qui vendent à la diaspora : biens, dossier foncier, prix en FCFA et en euros, visite en visio.',
    photo: photoImmo,
    kicker: 'Promoteurs et agences immobilières',
    title: 'Vendez à la diaspora avec des preuves, pas des promesses',
    lead: 'Un acheteur installé à Paris, Montréal ou Lyon ne visite pas avant de s’engager : il juge sur votre site. Montrez les biens, les papiers et les prix, et proposez une visite en visio.',
    statement: 'La peur de l’arnaque foncière [] freine la diaspora. Un site clair, avec des documents, la rassure.',
    needsTitle: 'Ce que les acheteurs de la diaspora cherchent',
    needs: [
      { title: 'Des preuves', text: 'Le statut foncier de chaque bien, les pièces disponibles, les dates : ce que vos documents permettent d’affirmer.' },
      { title: 'Des prix clairs', text: 'En FCFA et en euros, avec ce qui est compris : frais, notaire, délais.' },
      { title: 'Une visite à distance', text: 'Un rendez-vous en visio à une heure qui convient à leur fuseau horaire.' },
      { title: 'Un interlocuteur joignable', text: 'WhatsApp, un e-mail, des réponses rapides et un suivi de chantier en photos.' },
    ],
    build: [
      { text: 'Un catalogue de biens filtrable par ville, type et budget', option: 'Option catalogue' },
      { text: 'Une fiche par bien avec son dossier foncier, d’après vos documents' },
      { text: 'Les prix en FCFA et en euros' },
      { text: 'La prise de rendez-vous en visio, confirmée sur WhatsApp' },
      { text: 'Une version anglaise', option: 'Option anglais' },
      { text: 'Un guide « acheter depuis l’étranger » : étapes, lexique, paiement' },
      { text: 'Un suivi de chantier en photos, que vous publiez vous-même', option: 'Option blog' },
    ],
    whatsapp: 'Bonjour Kanvo Studio, je travaille dans l’immobilier et je voudrais un audit gratuit de notre présence en ligne.',
    faq: [
      { q: 'Qui rédige les informations foncières des fiches ?', a: 'Vous. Nous mettons en forme ce que vos documents établissent (titre foncier, attestation, permis) et nous n’affirmons rien à votre place.' },
      { q: 'Pouvons-nous ajouter des biens nous-mêmes ?', a: 'Oui, avec l’option catalogue (jusqu’à 30 fiches) et une formation de 1 h. Au-delà de 30 biens, nous faisons un devis.' },
      { q: 'Les acheteurs peuvent-ils payer depuis l’étranger ?', a: 'Pour les frais de réservation ou de dossier, oui : un lien de paiement par carte ou Mobile Money (FedaPay ou Kkiapay), avec l’option paiement.' },
    ],
  },
};
