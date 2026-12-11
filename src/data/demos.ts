/**
 * Les 3 démos de Kanvo Studio (entreprises fictives).
 * Chiffres repris des README des démos (04_demos/demo-xxx/README.md), mesures du 2026-12-09 et du 2026-12-10.
 */
import laguneMobile from '../assets/demos/lagune-mobile.png';
import laguneOrdi from '../assets/demos/lagune-ordinateur.png';
import roniersMobile from '../assets/demos/roniers-mobile.png';
import roniersOrdi from '../assets/demos/roniers-ordinateur.png';
import ayiMobile from '../assets/demos/ayi-mobile.png';
import ayiOrdi from '../assets/demos/ayi-ordinateur.png';
import type { RouteKey } from '../i18n/ui';

export type Demo = {
  ref: string;
  name: string;
  /** Secteur, au singulier, pour l'étiquette. */
  sector: string;
  sectorRoute: RouteKey;
  archetype: string;
  /** Une phrase : ce qu'est l'entreprise fictive. */
  pitch: string;
  url: string;
  /** Couleur de l'échantillon (identité de la démo) et couleur du texte posé dessus. */
  color: string;
  ink: string;
  mobile: ImageMetadata;
  desktop: ImageMetadata;
  mobileAlt: string;
  desktopAlt: string;
  specs: { label: string; value: string }[];
  demonstrates: string[];
};

export const demos: Demo[] = [
  {
    ref: 'K-01',
    name: 'Lagune Ventures',
    sector: 'Incubateur',
    sectorRoute: 'sae',
    archetype: 'L’affiche',
    pitch: 'Un incubateur-accélérateur de Cotonou qui recrute des startups, les montre aux investisseurs et rend des comptes à ses bailleurs.',
    url: 'https://topelus.github.io/demo-lagune-ventures/',
    color: '#C8321A',
    ink: '#FFFFFF',
    mobile: laguneMobile,
    desktop: laguneOrdi,
    mobileAlt: 'Accueil de la démo Lagune Ventures sur téléphone : titre « De l’idée à l’investissement » sur fond vermillon et compte à rebours des candidatures',
    desktopAlt: 'Accueil de la démo Lagune Ventures sur ordinateur : grande affiche typographique vermillon',
    specs: [
      { label: 'Contenu', value: '7 rubriques, FR et EN' },
      { label: 'Lighthouse mobile', value: '98 à 100' },
      { label: 'Accueil', value: '140 Ko' },
    ],
    demonstrates: [
      'Un appel à candidatures en ligne, avec compte à rebours et formulaire structuré : fini les dossiers par e-mail.',
      'Une version anglaise et une page Partenaires avec les indicateurs d’impact, pour les bailleurs.',
      'Le portefeuille des startups, filtrable par secteur, pour les investisseurs.',
      'WhatsApp partout, avec un message prérempli selon la page (atelier, événement, aide à la candidature).',
      'Les ateliers payants réglés par Mobile Money.',
    ],
  },
  {
    ref: 'K-02',
    name: 'Groupe Scolaire Les Rôniers',
    sector: 'École privée',
    sectorRoute: 'ecoles',
    archetype: 'Le journal',
    pitch: 'Un groupe scolaire privé laïc d’Abomey-Calavi, de la maternelle à la terminale, qui veut rassurer les parents et remplir ses classes.',
    url: 'https://topelus.github.io/demo-les-roniers/',
    color: '#1E4D3B',
    ink: '#FFFFFF',
    mobile: roniersMobile,
    desktop: roniersOrdi,
    mobileAlt: 'Accueil de la démo Les Rôniers sur téléphone : titre « De la maternelle au bac », photo d’élèves en classe et barre WhatsApp en bas',
    desktopAlt: 'Accueil de la démo Les Rôniers sur ordinateur : une de journal avec trois photos légendées',
    specs: [
      { label: 'Contenu', value: '7 rubriques et 4 articles, FR et EN' },
      { label: 'Lighthouse mobile', value: '99 à 100' },
      { label: 'Images', value: '76 Ko au plus' },
    ],
    demonstrates: [
      'Les résultats aux examens en vitrine, le premier critère des parents.',
      'La pré-inscription en ligne, avec les frais de dossier payables par Mobile Money ou par carte.',
      'Un espace pour les parents de la diaspora : entretien en visio, paiement par carte, version anglaise.',
      'Les frais de scolarité affichés clairement en FCFA, et moins d’appels répétitifs au secrétariat.',
      'Des actualités que l’école publie elle-même.',
    ],
  },
  {
    ref: 'K-03',
    name: 'Ayi Habitat',
    sector: 'Immobilier diaspora',
    sectorRoute: 'immo',
    archetype: 'L’immersion',
    pitch: 'Un promoteur et une agence de Cotonou qui vendent surtout à la diaspora, et qui répondent à la peur de l’arnaque foncière par la preuve.',
    url: 'https://topelus.github.io/demo-ayi-habitat/',
    color: '#15100D',
    ink: '#F4F1EB',
    mobile: ayiMobile,
    desktop: ayiOrdi,
    mobileAlt: 'Accueil de la démo Ayi Habitat sur téléphone : vue aérienne d’un quartier et titre « Le titre d’abord, la maison ensuite »',
    desktopAlt: 'Accueil de la démo Ayi Habitat sur ordinateur : vidéo aérienne plein écran d’un quartier',
    specs: [
      { label: 'Contenu', value: '6 rubriques et 8 fiches de biens, FR et EN' },
      { label: 'Lighthouse mobile', value: '97 à 100' },
      { label: 'Vidéo du héros', value: '1,3 Mo, pas chargée en 3G' },
    ],
    demonstrates: [
      'Un dossier foncier par bien : pièces, dates et statut, la preuve que la diaspora cherche.',
      'Un catalogue filtrable par ville, type et budget, en FCFA ou en euros.',
      'La prise de rendez-vous en visio selon le fuseau horaire du visiteur, confirmée sur WhatsApp.',
      'Un guide « acheter depuis l’étranger » : étapes, lexique foncier, paiement.',
      'Une vidéo plein écran qui reste légère : sur téléphone, seule l’image s’affiche.',
    ],
  },
];
