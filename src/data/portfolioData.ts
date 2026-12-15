export type ServiceCategory = 'all' | 'growth' | 'creative' | 'tech';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  deliverables: string[];
  accentHex: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  highlights: string[];
}

export interface MethodStep {
  index: string;
  title: string;
  subtitle: string;
  description: string;
}

export const PROFILE = {
  fullName: 'Yann Mbatchou',
  rolePrimary: 'Généraliste en Marketing Digital',
  roleSecondary: 'Formateur en Marketing Digital et IA',
  location: 'Cameroun · Interventions internationales',
  whatsappDisplay: '(+237) 687 57 03 62',
  whatsappUrl: 'https://wa.me/237687570362',
  linkedinDisplay: 'Yann Mbatchou',
  linkedinSearchUrl: 'https://www.linkedin.com/in/yann-mbatchou-88b6a9264',
  websiteDisplay: 'yannmbatchou.site',
  websiteUrl: 'https://yannmbatchou.site',
  email: 'yannmbatchou05@gmail.com',
  assets: {
    cardPdf: '/assets/aistudio/Card_yann_4601c194.pdf',
    motionVideo: '/assets/aistudio/VIDEO_MOTION_ORIGINALE_ff1aa91a.mp4',
    originalLogoImage: '/assets/aistudio/WhatsApp_Image_2026-11-14_at_13.38.49_70069685.jpeg',
  },
};

export const KEY_METRICS = [
  {
    value: '09',
    label: "Pôles d'expertise intégrés",
    detail: 'De la stratégie à la gestion de projets digitaux',
  },
  {
    value: '360°',
    label: 'Approche Marketing & IA',
    detail: 'Acquisition, contenu, marque et automation',
  },
  {
    value: 'Branding',
    label: 'Identité visuelle & Contenu',
    detail: 'Direction artistique, motion et social media',
  },
  {
    value: '100%',
    label: 'Systèmes orientés résultats',
    detail: 'Mesure, itération et autonomie client',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'strategie-digitale',
    index: '01',
    title: 'Stratégie digitale',
    shortLabel: 'Stratégie',
    category: 'growth',
    categoryLabel: 'Croissance & Acquisition',
    summary:
      'Audit complet de présence numérique, architecture de tunnels de conversion et feuille de route d’acquisition adaptée à votre marché.',
    deliverables: [
      'Audit digital & benchmark concurrentiel',
      'Positionnement et parcours client omnicanal',
      'Plan d’action trimestriel orienté KPI',
    ],
    accentHex: '#3B82F6',
  },
  {
    id: 'publicite-digitale',
    index: '02',
    title: 'Publicité digitale',
    shortLabel: 'Publicité',
    category: 'growth',
    categoryLabel: 'Croissance & Acquisition',
    summary:
      'Conception, ciblage et pilotage de campagnes payantes haute performance pour transformer votre budget média en leads qualifiés.',
    deliverables: [
      'Campagnes Meta Ads, Google Ads & LinkedIn Ads',
      'Tests A/B créatifs et segmentation d’audiences',
      'Suivi du ROAS et optimisation continue',
    ],
    accentHex: '#60A5FA',
  },
  {
    id: 'branding',
    index: '03',
    title: 'Branding',
    shortLabel: 'Branding',
    category: 'creative',
    categoryLabel: 'Identité & Contenu',
    summary:
      'Construction d’identités visuelles mémorables et cohérentes qui distinguent durablement votre marque sur tous les supports.',
    deliverables: [
      'Direction artistique et système de marque',
      'Chartes graphiques et déclinaisons sociales',
      'Cartes de visite, supports print et digitaux',
    ],
    accentHex: '#F5C518',
  },
  {
    id: 'creation-contenu',
    index: '04',
    title: 'Création de contenu',
    shortLabel: 'Contenu',
    category: 'creative',
    categoryLabel: 'Identité & Contenu',
    summary:
      'Production de vidéos motion design, visuels percutants et récits éditoriaux conçus pour capter l’attention dès la première seconde.',
    deliverables: [
      'Motion design et vidéos courtes haute rétention',
      'Copywriting persuasif et scripts vidéo',
      'Carrousels éducatifs et visuels de campagne',
    ],
    accentHex: '#FBBF24',
  },
  {
    id: 'automatisation-web',
    index: '05',
    title: 'Automatisation Web',
    shortLabel: 'Automatisation',
    category: 'tech',
    categoryLabel: 'Web, IA & Systèmes',
    summary:
      'Connexion de vos outils marketing, CRM et assistants IA pour éliminer les tâches répétitives et accélérer votre réactivité commerciale.',
    deliverables: [
      'Workflows automatisés de capture et suivi de leads',
      'Intégration d’assistants IA et séquences email/WhatsApp',
      'Tableaux de bord et synchronisation de données',
    ],
    accentHex: '#38BDF8',
  },
  {
    id: 'gestion-reseaux-sociaux',
    index: '06',
    title: 'Gestion des réseaux sociaux',
    shortLabel: 'Réseaux sociaux',
    category: 'growth',
    categoryLabel: 'Croissance & Acquisition',
    summary:
      'Pilotage stratégique de vos comptes sociaux avec une programmation rigoureuse, une ligne éditoriale claire et des rapports mensuels.',
    deliverables: [
      'Calendrier éditorial et planification multi-plateformes',
      'Optimisation des profils et formats natifs',
      'Analyse des performances et croissance organique',
    ],
    accentHex: '#818CF8',
  },
  {
    id: 'community-management',
    index: '07',
    title: 'Community management',
    shortLabel: 'Community',
    category: 'creative',
    categoryLabel: 'Identité & Contenu',
    summary:
      'Animation quotidienne, modération proactive et création de lien authentique pour transformer votre audience en communauté engagée.',
    deliverables: [
      'Animation des échanges, commentaires et messages',
      'Protocoles de réponse et gestion de crise',
      'Activation d’ambassadeurs et fidélisation',
    ],
    accentHex: '#93C5FD',
  },
  {
    id: 'conception-web-applications',
    index: '08',
    title: 'Conception de sites web et applications',
    shortLabel: 'Web & Apps',
    category: 'tech',
    categoryLabel: 'Web, IA & Systèmes',
    summary:
      'Design et développement de sites interactifs, pages de conversion et applications web modernes pensées pour la vitesse et l’impact.',
    deliverables: [
      'Sites vitrines immersifs et landing pages',
      'Applications web et interfaces sur mesure',
      'Performance mobile, SEO technique et analytics',
    ],
    accentHex: '#2563EB',
  },
  {
    id: 'gestion-projets-digitaux',
    index: '09',
    title: 'Gestion des projets digitaux',
    shortLabel: 'Projets digitaux',
    category: 'tech',
    categoryLabel: 'Pilotage, Web & IA',
    summary:
      'Coordination complète de vos initiatives numériques, de la feuille de route au déploiement, en alignant équipes créatives, techniques et objectifs business.',
    deliverables: [
      'Cadrage fonctionnel, cahier des charges et planning agile',
      'Coordination des prestataires design, contenu et développement',
      'Suivi des jalons, recette qualité et respect des délais',
    ],
    accentHex: '#1D4ED8',
  },
];

export const DEFAULT_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-formateur-ia',
    role: 'Formateur en Marketing Digital et Intelligence Artificielle',
    organization: 'Ateliers, Bootcamps & Accompagnement Professionnel',
    period: 'Activité actuelle',
    location: 'Cameroun · Présentiel & En ligne',
    type: 'Formation & Transmission',
    summary:
      "Conception de programmes pratiques pour aider entrepreneurs, équipes marketing et créateurs à maîtriser les leviers du marketing digital et l'intégration opérationnelle de l'IA.",
    highlights: [
      "Ateliers appliqués sur l'IA générative pour la création de contenu et la productivité marketing",
      'Accompagnement à la structuration de stratégies digitales orientées acquisition',
      'Pédagogie pragmatique axée sur des cas réels et des outils immédiatement déployables',
    ],
  },
  {
    id: 'exp-generaliste-marketing',
    role: 'Généraliste en Marketing Digital & Stratège Indépendant',
    organization: 'Conseil & Pilotage Multi-Canaux',
    period: 'Activité actuelle',
    location: 'Cameroun · Clients Francophones',
    type: 'Conseil & Exécution 360°',
    summary:
      'Pilotage complet de la présence digitale pour des marques et entreprises : de la stratégie d’acquisition et la publicité payante jusqu’à la gestion des communautés.',
    highlights: [
      'Élaboration de stratégies digitales complètes et campagnes de publicité ciblées',
      'Gestion des réseaux sociaux et community management à forte réactivité',
      'Alignment du branding et des messages commerciaux sur chaque point de contact',
    ],
  },
  {
    id: 'exp-branding-motion',
    role: 'Directeur Artistique Digital, Branding & Création de Contenu',
    organization: 'Production Créative & Identités de Marque',
    period: 'Parcours continu',
    location: 'Studio & Freelance',
    type: 'Branding & Motion',
    summary:
      'Création d’identités visuelles distinctives, de supports de communication institutionnels et de vidéos motion design optimisées pour les réseaux sociaux.',
    highlights: [
      'Conception de logos, chartes graphiques et cartes de visite professionnelles',
      'Réalisation de vidéos motion design dynamiques pour présentation de services',
      'Structuration de bibliothèques de contenus sociaux cohérents et mémorables',
    ],
  },
  {
    id: 'exp-web-automation',
    role: 'Concepteur de Sites Web, Applications & Automatisation Web',
    organization: 'Solutions Digitales & Workflows',
    period: 'Parcours continu',
    location: 'Web & Cloud',
    type: 'Tech & Automatisation',
    summary:
      'Développement d’écosystèmes web performants couplés à des systèmes d’automatisation intelligents reliant sites, messagerie WhatsApp et pipelines commerciaux.',
    highlights: [
      'Conception de sites vitrines interactifs et applications web orientées conversion',
      'Gestion de projets digitaux de bout en bout : cadrage, coordination et livraison',
      'Mise en place d’automatisations web et intégration fluide WhatsApp / CRM',
    ],
  },
];

export const METHOD_STEPS: MethodStep[] = [
  {
    index: '01',
    title: 'Diagnostic & Architecture',
    subtitle: 'Clarté stratégique',
    description:
      'Analyse de votre positionnement, de votre audience et de vos canaux existants afin de tracer une feuille de route priorisée sans dispersion.',
  },
  {
    index: '02',
    title: 'Identité & Contenu Magnétique',
    subtitle: 'Design & Narration',
    description:
      'Déploiement d’un branding fort et de formats visuels ou motion design capables de retenir l’attention dans les flux sociaux saturés.',
  },
  {
    index: '03',
    title: 'Acquisition & Automatisation IA',
    subtitle: 'Vitesse & Conversion',
    description:
      'Activation des campagnes publicitaires, conception du support web et connexion de workflows automatisés pour convertir en continu.',
  },
];
