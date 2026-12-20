import { ExperienceItem, MethodStep, ServiceItem } from '../data/portfolioData';

export type Language = 'fr' | 'en' | 'zh';
export type ThemeMode = 'light' | 'dark';

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface TranslationBundle {
  langLabel: string;
  langName: string;
  nav: {
    services: string;
    experiences: string;
    showreel: string;
    method: string;
    blog: string;
    contact: string;
    workTogether: string;
    openMenu: string;
    closeMenu: string;
    lightMode: string;
    darkMode: string;
    switchToLight: string;
    switchToDark: string;
    languageLabel: string;
  };
  hero: {
    kicker: string;
    rolePrimary: string;
    roleSecondary: string;
    description: string;
    ctaServices: string;
    ctaLinkedIn: string;
    ctaOngoingProjects: string;
    ctaBlog: string;
    whatsappGreeting: string;
    name3DAria: string;
  };
  metrics: MetricItem[];
  servicesSection: {
    eyebrow: string;
    heading: string;
    tabs: {
      all: string;
      growth: string;
      creative: string;
      tech: string;
    };
    deliverablesTitle: string;
    startButtonPrefix: string;
    services: ServiceItem[];
  };
  experienceSection: {
    eyebrow: string;
    heading: string;
    description: string;
    viewOnLinkedIn: string;
    experiences: ExperienceItem[];
  };
  showreelSection: {
    heading: string;
    cardTitle: string;
    cardSubtitle: string;
    showFront: string;
    showBack: string;
    originalPdf: string;
    cardAria: string;
    cardBackTagline: string;
    motionTitle: string;
    motionSubtitle: string;
    playReel: string;
    pause: string;
    mute: string;
    unmute: string;
    fullscreen: string;
    closeVideo: string;
    videoModalAria: string;
  };
  methodSection: {
    eyebrow: string;
    heading: string;
    steps: MethodStep[];
  };
  ongoingProjectsSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    statusLabel: string;
    exploreServicesLink: string;
    blogLink: string;
    visitSiteLabel: string;
    items: Array<{
      id: string;
      index: string;
      company: string;
      role: string;
      projectTitle: string;
      description: string;
      logoSrc: string;
      logoAlt: string;
      logoTone: 'dark' | 'light';
      websiteUrl?: string;
      websiteLabel?: string;
    }>;
  };
  contactSection: {
    eyebrow: string;
    heading: string;
    description: string;
    whatsappLabel: string;
    linkedinLabel: string;
    briefTitle: string;
    briefSubtitle: string;
    needTypeLabel: string;
    needProject: string;
    needTraining: string;
    servicesLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendWhatsApp: string;
    copyBrief: string;
    briefCopied: string;
    briefTemplate: {
      greeting: string;
      nameField: string;
      notSpecified: string;
      orgField: string;
      subjectField: string;
      subjectProject: string;
      subjectTraining: string;
      servicesField: string;
      toDefine: string;
      detailsField: string;
      defaultMessage: string;
    };
  };
  blogSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    viewAllArticles: string;
    readCaseStudy: string;
    allCategories: string;
    categoryRealisations: string;
    categorySeoWeb: string;
    categoryTrainingSocial: string;
    backToHome: string;
    backToBlog: string;
    websiteCreatedLabel: string;
    websiteStatusHeading: string;
    googleBusinessLabel: string;
    locationLabel: string;
    viewOnMapsLabel: string;
    companyWhatsappLabel: string;
    socialLinksLabel: string;
    galleryHeading: string;
    otherArticlesHeading: string;
    exploreServicesButton: string;
  };
  footer: {
    linkedin: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  fr: {
    langLabel: 'FR',
    langName: 'Français',
    nav: {
      services: 'Services',
      experiences: 'Expériences',
      showreel: 'Showreel',
      method: 'Méthode',
      blog: 'Blog',
      contact: 'Contact',
      workTogether: 'Travaillons ensemble',
      openMenu: 'Ouvrir le menu mobile',
      closeMenu: 'Fermer le menu mobile',
      lightMode: 'Mode clair',
      darkMode: 'Mode sombre',
      switchToLight: 'Passer en mode clair',
      switchToDark: 'Passer en mode sombre',
      languageLabel: 'Langue',
    },
    hero: {
      kicker: 'Stratégie digitale · Création de contenu · Automatisation',
      rolePrimary: 'Généraliste en Marketing Digital',
      roleSecondary: 'Formateur en Marketing Digital et IA',
      description:
        'Expert digital et chef de projet digital au Cameroun (Douala, Yaoundé) et à l’international, j’accompagne entreprises et dirigeants comme expert en marketing digital, expert en IA et formateur en IA : identité visuelle, publicité, conception web et automatisation.',
      ctaServices: 'Explorer les 9 services',
      ctaLinkedIn: 'Parcours LinkedIn',
      ctaOngoingProjects: 'Projets en cours',
      ctaBlog: 'Blog',
      whatsappGreeting: 'Bonjour Yann Mbatchou, je souhaite travailler avec vous.',
      name3DAria: 'Nom Yann Mbatchou en typographie 3D bleue',
    },
    metrics: [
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
    ],
    servicesSection: {
      eyebrow: 'Expertises & Savoir-Faire',
      heading:
        'Neuf leviers complémentaires pour bâtir votre visibilité, piloter vos projets digitaux et automatiser votre croissance.',
      tabs: {
        all: 'Tous (09)',
        growth: 'Croissance & Pub',
        creative: 'Identité & Contenu',
        tech: 'Web, IA & Projets',
      },
      deliverablesTitle: 'Livrables & actions clés',
      startButtonPrefix: 'Démarrer sur',
      services: [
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
      ],
    },
    experienceSection: {
      eyebrow: 'Parcours & Expériences Professionnelles',
      heading:
        'Une trajectoire dédiée à la stratégie digitale, à la création et à la transmission IA.',
      description:
        'Parcours professionnel articulé autour du marketing digital, de la gestion de projets numériques, du branding et de la formation pratique à l’intelligence artificielle.',
      viewOnLinkedIn: 'Voir sur LinkedIn',
      experiences: [
        {
          id: 'exp-formateur-ia',
          role: 'Formateur en Marketing Digital et IA · Formateur en IA',
          organization: 'Ateliers, Bootcamps & Accompagnement Professionnel',
          period: 'Activité actuelle',
          location: 'Douala & Yaoundé, Cameroun · Présentiel & En ligne',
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
            'Alignement du branding et des messages commerciaux sur chaque point de contact',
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
          role: 'Chef de projet digital, Concepteur Web & Automatisation',
          organization: 'Solutions Digitales & Workflows',
          period: 'Parcours continu',
          location: 'Cameroun · Web & Cloud',
          type: 'Tech & Automatisation',
          summary:
            'Développement d’écosystèmes web performants couplés à des systèmes d’automatisation intelligents reliant sites, messagerie WhatsApp et pipelines commerciaux.',
          highlights: [
            'Conception de sites vitrines interactifs et applications web orientées conversion',
            'Gestion de projets digitaux de bout en bout : cadrage, coordination et livraison',
            'Mise en place d’automatisations web et intégration fluide WhatsApp / CRM',
          ],
        },
      ],
    },
    showreelSection: {
      heading: 'Identité Visuelle & Showreel Motion',
      cardTitle: 'Carte de visite interactive 3D',
      cardSubtitle:
        'Cliquez sur la carte pour pivoter entre le recto lumineux et le verso avec le logo blanc YM',
      showFront: 'Voir le recto',
      showBack: 'Voir le verso (Logo blanc)',
      originalPdf: 'PDF Original',
      cardAria: 'Pivoter la carte de visite 3D de Yann Mbatchou',
      cardBackTagline: 'Marketing Digital · Formation · Automatisation & IA',
      motionTitle: 'Motion Design Original',
      motionSubtitle: 'Présentation animée des services & contacts',
      playReel: 'Lire le reel',
      pause: 'Pause',
      mute: 'Couper le son',
      unmute: 'Activer le son',
      fullscreen: 'Afficher la vidéo en plein écran',
      closeVideo: 'Fermer la vidéo',
      videoModalAria: 'Lecteur vidéo Motion Design plein écran',
    },
    methodSection: {
      eyebrow: 'Méthode d’intervention',
      heading: 'Du diagnostic stratégique au déploiement automatisé par l’IA.',
      steps: [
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
            'Activation des campagnes publicitaires, gestion des projets digitaux et connexion de workflows automatisés pour convertir en continu.',
        },
      ],
    },
    contactSection: {
      eyebrow: 'Travaillons ensemble',
      heading: 'Lançons votre prochain projet digital ou session de formation IA.',
      description:
        'Disponible pour le conseil stratégique, la création de contenus, la gestion de projets digitaux, le déploiement web & automatisation ainsi que les formations pour équipes et dirigeants.',
      whatsappLabel: 'WhatsApp Direct',
      linkedinLabel: 'LinkedIn & Site web',
      briefTitle: 'Configurateur de brief rapide',
      briefSubtitle:
        'Sélectionnez vos pôles de besoin et envoyez directement votre demande pré-formatée sur WhatsApp.',
      needTypeLabel: 'Nature de la demande',
      needProject: 'Prestation & Projet Digital',
      needTraining: 'Formation Marketing & IA',
      servicesLabel: 'Services concernés',
      nameLabel: 'Votre nom complet',
      namePlaceholder: 'Ex. Sarah Kamga',
      companyLabel: 'Entreprise / Projet (optionnel)',
      companyPlaceholder: 'Ex. Studio Horizon',
      messageLabel: 'Objectifs, délais et contexte',
      messagePlaceholder:
        'Décrivez brièvement vos objectifs de croissance, de refonte web ou les besoins de votre équipe en IA...',
      sendWhatsApp: 'Envoyer sur WhatsApp',
      copyBrief: 'Copier le brief',
      briefCopied: 'Brief copié',
      briefTemplate: {
        greeting: 'Bonjour Yann Mbatchou,',
        nameField: 'Nom',
        notSpecified: 'Non précisé',
        orgField: 'Organisation',
        subjectField: 'Objet',
        subjectProject: 'Accompagnement / Prestation Digitale',
        subjectTraining: 'Formation en Marketing Digital & IA',
        servicesField: 'Services ciblés',
        toDefine: 'À définir',
        detailsField: 'Détails du besoin',
        defaultMessage: 'Je souhaite échanger sur une collaboration.',
      },
    },
    blogSection: {
      eyebrow: 'Blog & Réalisations Clients',
      heading:
        'Études de cas réelles et résultats des meilleures entreprises accompagnées.',
      subtitle:
        'Toutes les entreprises et cabinets présentés ici comptent parmi les meilleures références de leurs domaines.',
      viewAllArticles: 'Voir tout le blog',
      readCaseStudy: 'Lire l’étude de cas',
      allCategories: 'Tous les articles',
      categoryRealisations: 'Réalisations',
      categorySeoWeb: 'Web & SEO Local',
      categoryTrainingSocial: 'Formation IA & Réseaux',
      backToHome: 'Retour à l’accueil',
      backToBlog: 'Retour au blog',
      websiteCreatedLabel: 'Site web créé',
      websiteStatusHeading: 'Site e-commerce',
      googleBusinessLabel: 'Fiche Google Business créée',
      locationLabel: 'Localisation',
      viewOnMapsLabel: 'Ouvrir sur Google Maps',
      companyWhatsappLabel: 'WhatsApp direct',
      socialLinksLabel: 'Réseaux sociaux co-gérés',
      galleryHeading: 'Visuels & identité de l’entreprise',
      otherArticlesHeading: 'Autres articles & réalisations',
      exploreServicesButton: 'Voir les 9 services',
    },
    ongoingProjectsSection: {
      eyebrow: 'Projets en cours',
      heading: 'Missions actives et déploiements digitaux en cours.',
      subtitle:
        'Un aperçu des chantiers web, e-commerce, SEO et SEA actuellement pilotés avec mes partenaires et clients.',
      statusLabel: 'En cours',
      exploreServicesLink: 'Explorer les 9 services',
      blogLink: 'Blog & Réalisations',
      visitSiteLabel: 'Visiter le site',
      items: [
        {
          id: 'by3-digital',
          index: '01',
          company: 'BY3 Digital',
          role: 'Co-fondateur & Chef de projet digital',
          projectTitle: 'Projets de référencement SEO & SEA',
          description:
            'Pilotage stratégique, coordination digitale et déploiement de campagnes de référencement naturel (SEO) et d’acquisition payante (SEA) sur by3digital.site.',
          logoSrc: '/assets/logos/by3-digital-hd.png',
          logoAlt: 'Logo BY3 Digital',
          logoTone: 'dark',
          websiteUrl: 'https://by3digital.site',
          websiteLabel: 'by3digital.site',
        },
        {
          id: 'cristalys-optic',
          index: '02',
          company: 'Cristalys Optic',
          role: 'Chef de projet digital & créatif',
          projectTitle: 'Projet de création de site web, référencement local et SEO',
          description:
            'Direction créative et gestion de projet pour la conception du site web de l’enseigne optique, accompagnée d’une stratégie complète de référencement local et SEO.',
          logoSrc: '/assets/aistudio/Logo__il_Cristalys_Optic_2e21f6f0.png',
          logoAlt: 'Logo Cristalys Optic',
          logoTone: 'light',
        },
        {
          id: 'soie-originale-ecom',
          index: '03',
          company: 'Soie Originale',
          role: 'Formateur Digital & IA · Co-responsable SEO & Réseaux',
          projectTitle: 'Projet de création d’un site web e-commerce',
          description:
            'Architecture et développement en cours de la boutique e-commerce dédiée aux coffrets cadeaux premium (foulards, lunettes tendance, broches) et à la commande en ligne.',
          logoSrc: '/assets/logos/soie-originale-color-hd.png',
          logoAlt: 'Logo Soie Originale',
          logoTone: 'light',
        },
      ],
    },
    footer: {
      linkedin: 'LinkedIn',
    },
  },

  en: {
    langLabel: 'EN',
    langName: 'English',
    nav: {
      services: 'Services',
      experiences: 'Experience',
      showreel: 'Showreel',
      method: 'Method',
      blog: 'Blog',
      contact: 'Contact',
      workTogether: 'Work together',
      openMenu: 'Open mobile menu',
      closeMenu: 'Close mobile menu',
      lightMode: 'Light mode',
      darkMode: 'Dark mode',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      languageLabel: 'Language',
    },
    hero: {
      kicker: 'Digital Strategy · Content Creation · Automation',
      rolePrimary: 'Digital Marketing Generalist',
      roleSecondary: 'Digital Marketing & AI Trainer',
      description:
        'I help companies, brands, and executives structure sustainable digital growth: from visual identity and targeted advertising to digital project management, web engineering, and hands-on AI training.',
      ctaServices: 'Explore 9 services',
      ctaLinkedIn: 'LinkedIn Journey',
      ctaOngoingProjects: 'Ongoing projects',
      ctaBlog: 'Blog',
      whatsappGreeting: 'Hello Yann Mbatchou, I would like to work together.',
      name3DAria: 'Yann Mbatchou in 3D royal blue typography',
    },
    metrics: [
      {
        value: '09',
        label: 'Integrated Expertise Pillars',
        detail: 'From digital strategy to project delivery',
      },
      {
        value: '360°',
        label: 'Marketing & AI Approach',
        detail: 'Acquisition, content, brand and automation',
      },
      {
        value: 'Branding',
        label: 'Visual Identity & Content',
        detail: 'Art direction, motion design and social media',
      },
      {
        value: '100%',
        label: 'Results-Driven Systems',
        detail: 'Measurement, iteration and client autonomy',
      },
    ],
    servicesSection: {
      eyebrow: 'Expertise & Capabilities',
      heading:
        'Nine complementary levers to grow your visibility, lead digital projects, and automate your business.',
      tabs: {
        all: 'All (09)',
        growth: 'Growth & Ads',
        creative: 'Brand & Content',
        tech: 'Web, AI & Projects',
      },
      deliverablesTitle: 'Key deliverables & actions',
      startButtonPrefix: 'Start with',
      services: [
        {
          id: 'strategie-digitale',
          index: '01',
          title: 'Digital Strategy',
          shortLabel: 'Strategy',
          category: 'growth',
          categoryLabel: 'Growth & Acquisition',
          summary:
            'Comprehensive digital presence audit, conversion funnel architecture, and growth roadmap tailored to your market.',
          deliverables: [
            'Digital audit & competitive benchmark',
            'Brand positioning and omnichannel customer journey',
            'Quarterly KPI-driven execution roadmap',
          ],
          accentHex: '#3B82F6',
        },
        {
          id: 'publicite-digitale',
          index: '02',
          title: 'Digital Advertising',
          shortLabel: 'Paid Ads',
          category: 'growth',
          categoryLabel: 'Growth & Acquisition',
          summary:
            'Design, targeting, and management of high-performing paid campaigns to convert media spend into qualified leads.',
          deliverables: [
            'Meta Ads, Google Ads & LinkedIn Ads campaigns',
            'Creative A/B testing and audience segmentation',
            'ROAS tracking and continuous optimization',
          ],
          accentHex: '#60A5FA',
        },
        {
          id: 'branding',
          index: '03',
          title: 'Branding',
          shortLabel: 'Branding',
          category: 'creative',
          categoryLabel: 'Identity & Content',
          summary:
            'Crafting memorable, consistent visual identities that make your brand stand out across every touchpoint.',
          deliverables: [
            'Art direction and complete brand system',
            'Brand guidelines and social media templates',
            'Business cards, print and digital collateral',
          ],
          accentHex: '#F5C518',
        },
        {
          id: 'creation-contenu',
          index: '04',
          title: 'Content Creation',
          shortLabel: 'Content',
          category: 'creative',
          categoryLabel: 'Identity & Content',
          summary:
            'Motion design videos, high-impact visuals, and editorial storytelling crafted to hook attention from second one.',
          deliverables: [
            'Motion design and high-retention short videos',
            'Persuasive copywriting and video scripts',
            'Educational carousels and campaign visuals',
          ],
          accentHex: '#FBBF24',
        },
        {
          id: 'automatisation-web',
          index: '05',
          title: 'Web Automation',
          shortLabel: 'Automation',
          category: 'tech',
          categoryLabel: 'Web, AI & Systems',
          summary:
            'Connecting marketing tools, CRMs, and AI assistants to eliminate manual busywork and speed up sales response.',
          deliverables: [
            'Automated lead capture and follow-up workflows',
            'AI assistant integration and email/WhatsApp sequences',
            'Dashboards and real-time data synchronization',
          ],
          accentHex: '#38BDF8',
        },
        {
          id: 'gestion-reseaux-sociaux',
          index: '06',
          title: 'Social Media Management',
          shortLabel: 'Social Media',
          category: 'growth',
          categoryLabel: 'Growth & Acquisition',
          summary:
            'Strategic stewardship of your social channels with structured scheduling, clear editorial voice, and monthly reporting.',
          deliverables: [
            'Editorial calendar and cross-platform scheduling',
            'Profile optimization and native content formats',
            'Performance analytics and organic audience growth',
          ],
          accentHex: '#818CF8',
        },
        {
          id: 'community-management',
          index: '07',
          title: 'Community Management',
          shortLabel: 'Community',
          category: 'creative',
          categoryLabel: 'Identity & Content',
          summary:
            'Daily engagement, proactive moderation, and authentic relationships that turn followers into loyal brand advocates.',
          deliverables: [
            'Daily comment, DM and conversation management',
            'Response playbooks and reputation management',
            'Ambassador activation and retention loops',
          ],
          accentHex: '#93C5FD',
        },
        {
          id: 'conception-web-applications',
          index: '08',
          title: 'Websites & App Design',
          shortLabel: 'Web & Apps',
          category: 'tech',
          categoryLabel: 'Web, AI & Systems',
          summary:
            'Design and engineering of interactive websites, conversion pages, and modern web applications built for speed and impact.',
          deliverables: [
            'Immersive showcase websites and landing pages',
            'Custom web applications and user interfaces',
            'Mobile performance, technical SEO and analytics',
          ],
          accentHex: '#2563EB',
        },
        {
          id: 'gestion-projets-digitaux',
          index: '09',
          title: 'Digital Project Management',
          shortLabel: 'Digital Projects',
          category: 'tech',
          categoryLabel: 'Delivery, Web & AI',
          summary:
            'End-to-end coordination of digital initiatives from roadmap to launch, aligning creative, engineering, and business goals.',
          deliverables: [
            'Functional scoping, specs and agile planning',
            'Coordination across design, content and dev teams',
            'Milestone tracking, QA testing and on-time delivery',
          ],
          accentHex: '#1D4ED8',
        },
      ],
    },
    experienceSection: {
      eyebrow: 'Career & Professional Experience',
      heading:
        'A track record dedicated to digital strategy, creative production, and practical AI training.',
      description:
        'Professional journey built around digital marketing, digital project management, brand design, and hands-on artificial intelligence coaching.',
      viewOnLinkedIn: 'View on LinkedIn',
      experiences: [
        {
          id: 'exp-formateur-ia',
          role: 'Digital Marketing & Artificial Intelligence Trainer',
          organization: 'Workshops, Bootcamps & Executive Coaching',
          period: 'Current Role',
          location: 'Cameroon · On-site & Remote',
          type: 'Training & Mentorship',
          summary:
            'Designing practical training programs that empower entrepreneurs, marketing teams, and creators to master digital growth and operational AI.',
          highlights: [
            'Hands-on generative AI workshops for content production and marketing velocity',
            'Guidance on structuring acquisition-driven digital strategies',
            'Practical methodology grounded in real-world cases and deployable tools',
          ],
        },
        {
          id: 'exp-generaliste-marketing',
          role: 'Digital Marketing Generalist & Independent Strategist',
          organization: 'Multi-Channel Advisory & Execution',
          period: 'Current Role',
          location: 'Cameroon · International Clients',
          type: '360° Consulting',
          summary:
            'Full-lifecycle management of brand digital presence: from growth strategy and paid advertising to social media and community management.',
          highlights: [
            'End-to-end digital strategies and targeted paid acquisition campaigns',
            'Responsive social media management and active community building',
            'Brand consistency and conversion messaging across every touchpoint',
          ],
        },
        {
          id: 'exp-branding-motion',
          role: 'Digital Art Director, Branding & Content Creator',
          organization: 'Creative Production & Brand Systems',
          period: 'Ongoing',
          location: 'Studio & Freelance',
          type: 'Branding & Motion',
          summary:
            'Creating distinctive visual identities, corporate brand collateral, and high-retention motion design videos built for social platforms.',
          highlights: [
            'Logo design, visual guidelines and executive business cards',
            'Dynamic motion design reels for service and brand showcases',
            'Consistent, high-impact visual content libraries',
          ],
        },
        {
          id: 'exp-web-automation',
          role: 'Web & App Designer and Digital Project Manager',
          organization: 'Digital Solutions & Automation Workflows',
          period: 'Ongoing',
          location: 'Web & Cloud',
          type: 'Tech & Automation',
          summary:
            'Building high-converting web platforms paired with intelligent automation linking websites, WhatsApp messaging, and CRM pipelines.',
          highlights: [
            'Interactive showcase websites and conversion-focused web applications',
            'End-to-end digital project management: scoping, coordination and delivery',
            'Smart web automation connecting WhatsApp, social channels and CRM',
          ],
        },
      ],
    },
    showreelSection: {
      heading: 'Visual Identity & Motion Showreel',
      cardTitle: 'Interactive 3D Business Card',
      cardSubtitle:
        'Click the card to flip between the bright front layout and the white YM logo back',
      showFront: 'View front',
      showBack: 'View back (White logo)',
      originalPdf: 'Original PDF',
      cardAria: "Flip Yann Mbatchou's 3D business card",
      cardBackTagline: 'Digital Marketing · Training · Automation & AI',
      motionTitle: 'Original Motion Reel',
      motionSubtitle: 'Animated overview of services & contacts',
      playReel: 'Play reel',
      pause: 'Pause',
      mute: 'Mute sound',
      unmute: 'Enable sound',
      fullscreen: 'View video fullscreen',
      closeVideo: 'Close video',
      videoModalAria: 'Fullscreen Motion Design Video Player',
    },
    methodSection: {
      eyebrow: 'Methodology',
      heading: 'From strategic diagnosis to AI-automated execution.',
      steps: [
        {
          index: '01',
          title: 'Audit & Architecture',
          subtitle: 'Strategic clarity',
          description:
            'Analyzing your positioning, audience, and existing channels to define a prioritized roadmap without wasted effort.',
        },
        {
          index: '02',
          title: 'Brand & Magnetic Content',
          subtitle: 'Design & Storytelling',
          description:
            'Deploying bold branding alongside visual and motion formats engineered to capture attention in crowded feeds.',
        },
        {
          index: '03',
          title: 'Acquisition & AI Automation',
          subtitle: 'Speed & Conversion',
          description:
            'Launching paid campaigns, steering digital projects, and connecting automated workflows that convert continuously.',
        },
      ],
    },
    contactSection: {
      eyebrow: 'Work together',
      heading: 'Let’s launch your next digital project or AI training session.',
      description:
        'Available for strategic consulting, content production, digital project management, web & automation builds, and corporate AI training.',
      whatsappLabel: 'Direct WhatsApp',
      linkedinLabel: 'LinkedIn & Website',
      briefTitle: 'Quick Project Brief Builder',
      briefSubtitle:
        'Select your needs and send your pre-formatted brief directly via WhatsApp.',
      needTypeLabel: 'Request type',
      needProject: 'Service & Digital Project',
      needTraining: 'Marketing & AI Training',
      servicesLabel: 'Target services',
      nameLabel: 'Your full name',
      namePlaceholder: 'e.g. Sarah Kamga',
      companyLabel: 'Company / Project (optional)',
      companyPlaceholder: 'e.g. Studio Horizon',
      messageLabel: 'Goals, timeline and context',
      messagePlaceholder:
        'Briefly describe your growth objectives, web project or team AI training needs...',
      sendWhatsApp: 'Send on WhatsApp',
      copyBrief: 'Copy brief',
      briefCopied: 'Brief copied',
      briefTemplate: {
        greeting: 'Hello Yann Mbatchou,',
        nameField: 'Name',
        notSpecified: 'Not specified',
        orgField: 'Organization',
        subjectField: 'Topic',
        subjectProject: 'Consulting / Digital Project',
        subjectTraining: 'Digital Marketing & AI Training',
        servicesField: 'Selected services',
        toDefine: 'To be defined',
        detailsField: 'Project details',
        defaultMessage: 'I would like to discuss a collaboration.',
      },
    },
    blogSection: {
      eyebrow: 'Blog & Client Achievements',
      heading:
        'Verified case studies and results for leading businesses accompanied.',
      subtitle:
        'Every company and firm showcased here stands among the very best leaders in its industry.',
      viewAllArticles: 'View all articles',
      readCaseStudy: 'Read case study',
      allCategories: 'All articles',
      categoryRealisations: 'Achievements',
      categorySeoWeb: 'Web & Local SEO',
      categoryTrainingSocial: 'AI Training & Social',
      backToHome: 'Back to home',
      backToBlog: 'Back to blog',
      websiteCreatedLabel: 'Website built',
      websiteStatusHeading: 'E-commerce website',
      googleBusinessLabel: 'Google Business Profile',
      locationLabel: 'Location',
      viewOnMapsLabel: 'Open in Google Maps',
      companyWhatsappLabel: 'Company WhatsApp',
      socialLinksLabel: 'Co-managed social channels',
      galleryHeading: 'Company visuals & showcase',
      otherArticlesHeading: 'More articles & case studies',
      exploreServicesButton: 'Explore all 9 services',
    },
    ongoingProjectsSection: {
      eyebrow: 'Ongoing Projects',
      heading: 'Active engagements and digital builds underway.',
      subtitle:
        'A look at the web, e-commerce, SEO and SEA initiatives currently in active delivery with partners and clients.',
      statusLabel: 'In progress',
      exploreServicesLink: 'Explore all 9 services',
      blogLink: 'Blog & Achievements',
      visitSiteLabel: 'Visit website',
      items: [
        {
          id: 'by3-digital',
          index: '01',
          company: 'BY3 Digital',
          role: 'Co-founder & Digital Project Manager',
          projectTitle: 'SEO & SEA Search Marketing Projects',
          description:
            'Strategic leadership, digital delivery and execution of organic search (SEO) and paid search (SEA) visibility campaigns on by3digital.site.',
          logoSrc: '/assets/logos/by3-digital-hd.png',
          logoAlt: 'BY3 Digital logo',
          logoTone: 'dark',
          websiteUrl: 'https://by3digital.site',
          websiteLabel: 'by3digital.site',
        },
        {
          id: 'cristalys-optic',
          index: '02',
          company: 'Cristalys Optic',
          role: 'Digital & Creative Project Manager',
          projectTitle: 'Website Creation, Local SEO & Organic Search Project',
          description:
            'Creative direction and digital project leadership for the eyewear brand’s official website, paired with a structured Local SEO and organic ranking rollout.',
          logoSrc: '/assets/aistudio/Logo__il_Cristalys_Optic_2e21f6f0.png',
          logoAlt: 'Cristalys Optic logo',
          logoTone: 'light',
        },
        {
          id: 'soie-originale-ecom',
          index: '03',
          company: 'Soie Originale',
          role: 'Digital & AI Trainer · Co-lead SEO & Social',
          projectTitle: 'E-commerce Website Creation Project',
          description:
            'Design and ongoing development of the online e-commerce storefront showcasing luxury gift boxes (silk scarves, sunglasses, brooches) for direct ordering.',
          logoSrc: '/assets/logos/soie-originale-color-hd.png',
          logoAlt: 'Soie Originale logo',
          logoTone: 'light',
        },
      ],
    },
    footer: {
      linkedin: 'LinkedIn',
    },
  },

  zh: {
    langLabel: '中文',
    langName: '中文',
    nav: {
      services: '核心服务',
      experiences: '职业经历',
      showreel: '作品展示',
      method: '方法论',
      blog: '博客案例',
      contact: '联系合作',
      workTogether: '合作共赢',
      openMenu: '打开导航菜单',
      closeMenu: '关闭导航菜单',
      lightMode: '浅色模式',
      darkMode: '深色模式',
      switchToLight: '切换至浅色模式',
      switchToDark: '切换至深色模式',
      languageLabel: '语言',
    },
    hero: {
      kicker: '数字战略 · 内容创作 · 自动化系统',
      rolePrimary: '数字营销全能专家',
      roleSecondary: '数字营销与人工智能培训师',
      description:
        '我助力企业、品牌与管理者构建可持续的数字增长体系：涵盖视觉品牌识别、精准数字广告、数字项目管理、网站与应用开发，以及实战型人工智能团队培训。',
      ctaServices: '探索 9 项专业服务',
      ctaLinkedIn: '领英职业履历',
      ctaOngoingProjects: '进行中的项目',
      ctaBlog: '博客案例',
      whatsappGreeting: '您好 Yann Mbatchou，我希望与您探讨合作机会。',
      name3DAria: 'Yann Mbatchou 立体皇家蓝 3D 字体展示',
    },
    metrics: [
      {
        value: '09',
        label: '项整合专业能力',
        detail: '从数字战略规划到数字项目交付',
      },
      {
        value: '360°',
        label: '营销与 AI 融合方案',
        detail: '获客增长、内容矩阵、品牌与自动化',
      },
      {
        value: 'Branding',
        label: '品牌视觉与内容创作',
        detail: '艺术指导、动态视频与社媒运营',
      },
      {
        value: '100%',
        label: '结果导向增长体系',
        detail: '数据追踪、持续迭代与客户赋能',
      },
    ],
    servicesSection: {
      eyebrow: '核心能力与服务',
      heading: '九大互补模块，全面提升品牌影响力、数字项目交付与自动化增长效率。',
      tabs: {
        all: '全部 (09)',
        growth: '增长与广告',
        creative: '品牌与内容',
        tech: '网站、AI 与项目',
      },
      deliverablesTitle: '核心交付与执行内容',
      startButtonPrefix: '立即启动',
      services: [
        {
          id: 'strategie-digitale',
          index: '01',
          title: '数字营销战略',
          shortLabel: '数字战略',
          category: 'growth',
          categoryLabel: '增长与获客',
          summary:
            '全面诊断品牌数字化现状，搭建高转化漏斗架构，并制定契合目标市场的增长路线图。',
          deliverables: [
            '数字化现状审计与竞品对标分析',
            '品牌定位与全渠道客户旅程设计',
            '以 KPI 为导向的季度增长执行计划',
          ],
          accentHex: '#3B82F6',
        },
        {
          id: 'publicite-digitale',
          index: '02',
          title: '数字广告投放',
          shortLabel: '数字广告',
          category: 'growth',
          categoryLabel: '增长与获客',
          summary:
            '策划、精准定向并优化高回报付费广告，将媒体预算持续转化为高质量潜在客户。',
          deliverables: [
            'Meta Ads、Google Ads 与 LinkedIn Ads 投放',
            '创意素材 A/B 测试与受众精细分层',
            'ROAS 投资回报追踪与持续调优',
          ],
          accentHex: '#60A5FA',
        },
        {
          id: 'branding',
          index: '03',
          title: '品牌视觉设计',
          shortLabel: '品牌设计',
          category: 'creative',
          categoryLabel: '品牌与内容',
          summary:
            '打造具有高辨识度与一致性的品牌视觉体系，让品牌在所有接触点脱颖而出。',
          deliverables: [
            '品牌视觉艺术指导与识别系统',
            '品牌规范手册与社媒视觉延展',
            '商务名片、印刷及数字宣传物料',
          ],
          accentHex: '#F5C518',
        },
        {
          id: 'creation-contenu',
          index: '04',
          title: '创意内容制作',
          shortLabel: '内容创作',
          category: 'creative',
          categoryLabel: '品牌与内容',
          summary:
            '制作极具吸引力的动态设计视频、高转化视觉图文与品牌叙事内容，从第一秒抓住受众注意力。',
          deliverables: [
            '高留存率动态图形设计与短视频',
            '高说服力营销文案与视频脚本',
            '知识型轮播图文与活动宣传视觉',
          ],
          accentHex: '#FBBF24',
        },
        {
          id: 'automatisation-web',
          index: '05',
          title: 'Web 自动化流程',
          shortLabel: '自动化',
          category: 'tech',
          categoryLabel: '网站、AI 与系统',
          summary:
            '打通营销工具、CRM 与 AI 智能助手，消除重复性人工操作，大幅提升商机响应速度。',
          deliverables: [
            '自动化线索捕获与客户跟进工作流',
            'AI 助手集成与邮件 / WhatsApp 自动序列',
            '实时数据看板与跨平台数据同步',
          ],
          accentHex: '#38BDF8',
        },
        {
          id: 'gestion-reseaux-sociaux',
          index: '06',
          title: '社交媒体运营管理',
          shortLabel: '社媒运营',
          category: 'growth',
          categoryLabel: '增长与获客',
          summary:
            '系统化统筹品牌社媒矩阵，制定清晰的编辑日历、内容调性与月度数据分析报告。',
          deliverables: [
            '跨平台内容日历与定时发布管理',
            '账号主页优化与原生内容形式适配',
            '互动数据分析与自然流量持续增长',
          ],
          accentHex: '#818CF8',
        },
        {
          id: 'community-management',
          index: '07',
          title: '社群运营管理',
          shortLabel: '社群管理',
          category: 'creative',
          categoryLabel: '品牌与内容',
          summary:
            '高频日常互动、主动沟通与真实品牌联结，将普通关注者转化为高忠诚度社群用户。',
          deliverables: [
            '评论区、私信与日常互动高效响应',
            '标准回复规范与品牌口碑维护',
            '核心用户激活与长期留存体系',
          ],
          accentHex: '#93C5FD',
        },
        {
          id: 'conception-web-applications',
          index: '08',
          title: '网站与应用开发设计',
          shortLabel: '网站与应用',
          category: 'tech',
          categoryLabel: '网站、AI 与系统',
          summary:
            '设计并开发兼顾加载速度与转化效果的交互式官网、营销着陆页与现代 Web 应用。',
          deliverables: [
            '沉浸式品牌官网与高转化落地页',
            '定制化 Web 应用与交互界面开发',
            '移动端性能调优、技术 SEO 与统计分析',
          ],
          accentHex: '#2563EB',
        },
        {
          id: 'gestion-projets-digitaux',
          index: '09',
          title: '数字项目管理',
          shortLabel: '数字项目',
          category: 'tech',
          categoryLabel: '项目管理、Web 与 AI',
          summary:
            '统筹推进从需求规划到上线交付的全流程数字项目，高效协同设计、技术与业务目标。',
          deliverables: [
            '功能范围界定、需求文档与敏捷排期',
            '设计、内容与技术开发团队统筹协同',
            '里程碑管控、质量验收与按期交付',
          ],
          accentHex: '#1D4ED8',
        },
      ],
    },
    experienceSection: {
      eyebrow: '职业历程与实践经验',
      heading: '深耕数字营销战略、创意内容生产与人工智能实战培训。',
      description:
        '围绕数字营销统筹、数字项目管理、品牌视觉传达及 AI 实操培训构建的多维职业经历。',
      viewOnLinkedIn: '查看 LinkedIn 主页',
      experiences: [
        {
          id: 'exp-formateur-ia',
          role: '数字营销与人工智能培训师',
          organization: '企业工作坊、训练营与专业辅导',
          period: '当前职位',
          location: '喀麦隆 · 线下与线上授课',
          type: '培训与赋能',
          summary:
            '设计实战导向的培训课程，帮助创业者、营销团队和内容创作者高效掌握数字增长工具与 AI 落地工作流。',
          highlights: [
            '生成式 AI 内容创作与营销提效实战工作坊',
            '指导团队搭建以获客和转化为核心的数字营销体系',
            '结合真实商业案例，提供即学即用的工具与落地方案',
          ],
        },
        {
          id: 'exp-generaliste-marketing',
          role: '数字营销全能专家与独立战略顾问',
          organization: '全渠道咨询与营销统筹',
          period: '当前职位',
          location: '喀麦隆 · 国际与法语区客户',
          type: '360° 营销咨询',
          summary:
            '全面负责品牌数字化增长：从顶层获客策略、付费广告投放到社交媒体矩阵及社群深度运营。',
          highlights: [
            '制定完整数字战略并操盘精准付费广告转化活动',
            '高响应度的多平台社媒管理与品牌社群建设',
            '确保品牌调性与商业信息在各触点保持高度一致',
          ],
        },
        {
          id: 'exp-branding-motion',
          role: '数字艺术总监、品牌设计及内容创作者',
          organization: '创意制作与品牌视觉体系',
          period: '持续实践',
          location: '工作室与独立顾问',
          type: '品牌与动态设计',
          summary:
            '打造极具辨识度的品牌视觉系统、企业形象宣传物料以及适配社交媒体传播的动态设计视频。',
          highlights: [
            '标志设计、品牌视觉规范手册与高端商务名片设计',
            '制作富有节奏感的动态展示视频以呈现核心服务',
            '构建可持续复用的高质量品牌社媒内容素材库',
          ],
        },
        {
          id: 'exp-web-automation',
          role: '网站与应用设计师 & 数字项目经理',
          organization: '数字解决方案与自动化工作流',
          period: '持续实践',
          location: 'Web 与云端系统',
          type: '技术与项目管理',
          summary:
            '开发高转化网站与数字化系统，并将网站表单、WhatsApp 即时沟通与客户销售流程实现智能自动化串联。',
          highlights: [
            '打造交互式品牌官网与高转化率 Web 应用',
            '端到端数字项目管理：需求梳理、多团队协同与按期交付',
            '搭建 Web 自动化工作流，无缝连接 WhatsApp 与客户系统',
          ],
        },
      ],
    },
    showreelSection: {
      heading: '品牌视觉与动态展示',
      cardTitle: '3D 交互式数字名片',
      cardSubtitle: '点击名片即可在蓝底正面与纯白 YM 标志背面之间 3D 翻转切换',
      showFront: '查看正面',
      showBack: '查看背面（白色标志）',
      originalPdf: '原始 PDF',
      cardAria: '翻转 Yann Mbatchou 的 3D 名片',
      cardBackTagline: '数字营销 · 人工智能培训 · 自动化解决方案',
      motionTitle: '原创动态展示视频',
      motionSubtitle: '9 项核心服务与联系方式动态呈现',
      playReel: '播放视频',
      pause: '暂停',
      mute: '关闭声音',
      unmute: '开启声音',
      fullscreen: '全屏观看视频',
      closeVideo: '关闭视频',
      videoModalAria: '动态视频全屏播放器',
    },
    methodSection: {
      eyebrow: '合作方法论',
      heading: '从战略诊断到 AI 驱动的自动化落地部署。',
      steps: [
        {
          index: '01',
          title: '战略诊断与架构规划',
          subtitle: '清晰战略蓝图',
          description:
            '深度分析品牌定位、目标受众与现有渠道表现，制定优先级明确且可落地的增长路线图。',
        },
        {
          index: '02',
          title: '品牌视觉与高吸引力内容',
          subtitle: '设计与品牌叙事',
          description:
            '建立鲜明统一的品牌识别，并输出兼具美感与传播力的动态视频及图文内容。',
        },
        {
          index: '03',
          title: '精准获客与 AI 自动化',
          subtitle: '高速交付与转化',
          description:
            '启动付费推广、统筹数字项目交付并连接自动化客户工作流，实现持续稳定转化。',
        },
      ],
    },
    contactSection: {
      eyebrow: '合作共赢',
      heading: '立即开启您的下一个数字项目或 AI 团队培训。',
      description:
        '欢迎就数字战略咨询、内容制作、数字项目管理、网站与自动化搭建，以及企业 AI 实战培训展开沟通。',
      whatsappLabel: 'WhatsApp 直连',
      linkedinLabel: 'LinkedIn 与官网',
      briefTitle: '快速需求配置器',
      briefSubtitle: '勾选您需要的服务方向，系统将自动生成完整需求单并直接发送至 WhatsApp。',
      needTypeLabel: '合作类型',
      needProject: '数字项目与专业服务',
      needTraining: '数字营销与 AI 培训',
      servicesLabel: '目标服务模块',
      nameLabel: '您的姓名',
      namePlaceholder: '例如：Sarah Kamga',
      companyLabel: '公司 / 项目名称（选填）',
      companyPlaceholder: '例如：Studio Horizon',
      messageLabel: '项目目标、周期与背景说明',
      messagePlaceholder: '请简要描述您的业务增长目标、网站开发需求或团队 AI 培训计划...',
      sendWhatsApp: '通过 WhatsApp 发送',
      copyBrief: '复制需求内容',
      briefCopied: '已复制需求',
      briefTemplate: {
        greeting: '您好 Yann Mbatchou，',
        nameField: '姓名',
        notSpecified: '未填写',
        orgField: '机构 / 公司',
        subjectField: '合作类型',
        subjectProject: '数字项目与专业咨询服务',
        subjectTraining: '数字营销与人工智能培训',
        servicesField: '意向服务',
        toDefine: '待沟通确定',
        detailsField: '具体需求说明',
        defaultMessage: '我希望进一步沟通合作事宜。',
      },
    },
    blogSection: {
      eyebrow: '博客与真实项目案例',
      heading: '携手各行业顶尖企业，呈现真实网站与数字化增长成果。',
      subtitle: '这里展示的每一家企业与律所，均为各自专业领域中最具实力的标杆代表。',
      viewAllArticles: '查看全部文章',
      readCaseStudy: '阅读完整案例',
      allCategories: '全部文章',
      categoryRealisations: '项目案例',
      categorySeoWeb: '官网与本地 SEO',
      categoryTrainingSocial: 'AI 培训与社交媒体',
      backToHome: '返回首页',
      backToBlog: '返回博客列表',
      websiteCreatedLabel: '建设官网',
      websiteStatusHeading: '电商网站状态',
      googleBusinessLabel: 'Google 商家档案',
      locationLabel: '地址位置',
      viewOnMapsLabel: '在 Google 地图中查看',
      companyWhatsappLabel: '企业 WhatsApp 直连',
      socialLinksLabel: '共同运营的社交媒体',
      galleryHeading: '企业官方影像展示',
      otherArticlesHeading: '更多文章与项目案例',
      exploreServicesButton: '查看全部 9 项服务',
    },
    ongoingProjectsSection: {
      eyebrow: '进行中的项目',
      heading: '正在推进的重点合作与数字化项目。',
      subtitle: '展示当前与合作团队及品牌客户正在同步落地的官网建设、电子商务及 SEO/SEA 增长项目。',
      statusLabel: '进行中',
      exploreServicesLink: '查看全部 9 项服务',
      blogLink: '博客与项目案例',
      visitSiteLabel: '访问官网',
      items: [
        {
          id: 'by3-digital',
          index: '01',
          company: 'BY3 Digital',
          role: '联合创始人兼数字项目经理',
          projectTitle: 'SEO 与 SEA 搜索引擎优化及推广项目',
          description: '主导战略规划与数字项目交付，持续推进 by3digital.site 的 SEO 自然搜索优化与 SEA 付费获客活动。',
          logoSrc: '/assets/logos/by3-digital-hd.png',
          logoAlt: 'BY3 Digital 标志',
          logoTone: 'dark',
          websiteUrl: 'https://by3digital.site',
          websiteLabel: 'by3digital.site',
        },
        {
          id: 'cristalys-optic',
          index: '02',
          company: 'Cristalys Optic',
          role: '数字与创意项目经理',
          projectTitle: '官网建设、本地搜索及 SEO 优化项目',
          description: '负责眼镜品牌的数字与创意项目管理，统筹官方网站搭建及本地搜索与自然 SEO 排名部署。',
          logoSrc: '/assets/aistudio/Logo__il_Cristalys_Optic_2e21f6f0.png',
          logoAlt: 'Cristalys Optic 标志',
          logoTone: 'light',
        },
        {
          id: 'soie-originale-ecom',
          index: '03',
          company: 'Soie Originale',
          role: '数字营销与 AI 培训师 · 联合运营负责人',
          projectTitle: '电子商务网站建设开发项目',
          description: '正在架构与开发品牌专属电商官网，实现高端礼品盒（真丝方巾、时尚太阳镜、精致胸针）在线选购。',
          logoSrc: '/assets/logos/soie-originale-color-hd.png',
          logoAlt: 'Soie Originale 标志',
          logoTone: 'light',
        },
      ],
    },
    footer: {
      linkedin: 'LinkedIn',
    },
  },
};
