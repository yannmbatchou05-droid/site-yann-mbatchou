import { Language } from '../i18n/translations';

export type BlogCategoryKey = 'realisations' | 'seo-web' | 'formation-ia-social';

export interface BlogGalleryImage {
  src: string;
  alt: string;
  caption: string;
  context: string;
}

export interface BlogSocialLink {
  platform: 'Instagram' | 'TikTok' | 'Facebook';
  label: string;
  url: string;
}

export interface BlogResultMetric {
  value: string;
  label: string;
  detail: string;
}

export interface BlogLocalizedContent {
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  categoryLabel: string;
  readTime: string;
  coverAlt: string;
  clientLogoAlt: string;
  clientName: string;
  locationLabel: string;
  companyPresentation: {
    heading: string;
    paragraphs: string[];
  };
  contextSection: {
    heading: string;
    paragraphs: string[];
  };
  missionSection: {
    heading: string;
    paragraphs: string[];
    objectives: string[];
  };
  actionsSection: {
    heading: string;
    items: {
      title: string;
      description: string;
    }[];
  };
  resultsSection: {
    heading: string;
    summary: string;
    metrics: BlogResultMetric[];
  };
  testimonialSection: {
    heading: string;
    quote: string;
    author: string;
    role: string;
  };
  ctaSection: {
    heading: string;
    description: string;
    primaryButton: string;
    whatsappPrefill: string;
  };
}

export interface BlogPost {
  slug: string;
  category: BlogCategoryKey;
  categories: BlogCategoryKey[];
  publishedAt: string;
  publishedDisplay: Record<Language, string>;
  coverImage: string;
  clientLogo: string;
  websiteUrl?: string;
  websiteDisplay?: string;
  websiteStatusLabel?: Record<Language, string>;
  googleBusinessUrl?: string;
  mapsUrl?: string;
  companyWhatsappUrl?: string;
  companyWhatsappDisplay?: string;
  socialLinks?: BlogSocialLink[];
  gallery?: BlogGalleryImage[];
  content: Record<Language, BlogLocalizedContent>;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'cabinet-avocats-rodrigue-njike-yaounde',
    category: 'realisations',
    categories: ['realisations', 'seo-web'],
    publishedAt: '2026-12-19',
    publishedDisplay: {
      fr: '19 décembre 2026',
      en: 'December 19, 2026',
      zh: '2026年12月19日',
    },
    coverImage: '/assets/blog/cabinet-rodrigue-njike-cour-supreme-yaounde.jpg',
    clientLogo: '/assets/logos/cabinet-rodrigue-njike-hd.png',
    websiteUrl: 'https://cabinetrodriguenjike.com',
    websiteDisplay: 'cabinetrodriguenjike.com',
    googleBusinessUrl: 'https://share.google/Nf03RpVAd6bMVnalY',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=RGG3%2BJF5%2C+Yaound%C3%A9%2C+Cameroun',
    companyWhatsappUrl: 'https://wa.me/237699678677',
    companyWhatsappDisplay: '(+237) 699 67 86 77',
    gallery: [
      {
        src: '/assets/blog/cabinet-rodrigue-njike-cour-supreme-yaounde.jpg',
        alt: "Maître Rodrigue NJIKE devant la Cour Suprême du Cameroun à Yaoundé — Cabinet d'Avocats Rodrigue NJIKE",
        caption: 'Devant la Cour Suprême du Cameroun',
        context: 'Yaoundé · Juridictions supérieures',
      },
      {
        src: '/assets/blog/maitre-rodrigue-njike-barre-avocat-yaounde.jpg',
        alt: "Maître Rodrigue NJIKE à la barre en robe d'Avocat au Palais de Justice de Yaoundé",
        caption: "À la barre en robe d'Avocat",
        context: 'Défense & Représentation',
      },
      {
        src: '/assets/blog/cabinet-rodrigue-njike-palais-justice-yaounde.jpg',
        alt: "Maître Rodrigue NJIKE en audience au Palais de Justice de Yaoundé, Cabinet d'Avocats à RGG3+JF5, Yaoundé",
        caption: 'En audience au Palais de Justice',
        context: 'Suivi des dossiers contentieux',
      },
      {
        src: '/assets/blog/maitre-rodrigue-njike-serment-barreau-cameroun.jpg',
        alt: 'Prestation de serment solennelle de Maître Rodrigue NJIKE au Barreau du Cameroun',
        caption: 'Prestation de serment solennelle devant la Cour',
        context: 'Barreau du Cameroun',
      },
    ],
    content: {
      fr: {
        title:
          "Cabinet d'Avocats Rodrigue NJIKE à Yaoundé : dans le Top 3 Google sur « avocats à Yaoundé »",
        seoTitle:
          "Réalisation SEO : Cabinet d'Avocats Rodrigue NJIKE (Top 3 « avocats à Yaoundé ») | Yann Mbatchou",
        metaDescription:
          "Étude de cas complète : création de cabinetrodriguenjike.com, fiche Google Business et référencement local à Yaoundé (RGG3+JF5, Yaoundé). Classé dans le Top 3 sur « avocats à Yaoundé ».",
        excerpt:
          "Conception du site web cabinetrodriguenjike.com, déploiement de la fiche Google Business à RGG3+JF5, Yaoundé et stratégie SEO ayant hissé l'un des meilleurs cabinets d'avocats de Yaoundé dans le Top 3 Google.",
        categoryLabel: 'Réalisations',
        readTime: '4 min de lecture',
        coverAlt:
          "Maître Rodrigue NJIKE devant la Cour Suprême du Cameroun à Yaoundé pour le Cabinet d'Avocats Rodrigue NJIKE",
        clientLogoAlt: "Logo officiel HD du Cabinet d'Avocats Rodrigue NJIKE",
        clientName: "Cabinet d'Avocats Rodrigue NJIKE",
        locationLabel: 'RGG3+JF5, Yaoundé · Cameroun',
        companyPresentation: {
          heading: "Présentation de l'entreprise",
          paragraphs: [
            "Reconnu parmi les meilleurs cabinets d'avocats au Cameroun, le Cabinet d'Avocats Rodrigue NJIKE est implanté à Yaoundé (localisation exacte Google Maps : RGG3+JF5, Yaoundé, secteur Efoulan Pont face ELECAM). Dirigé par Maître Rodrigue Armand Njike Mbatchou, Avocat inscrit au Barreau du Cameroun, le cabinet accompagne particuliers, dirigeants, entreprises, investisseurs et institutions.",
            "Ses pôles d'intervention couvrent le contentieux judiciaire, le droit OHADA et droit des affaires, le droit foncier et immobilier, le droit pénal, le droit du travail, le droit administratif et le droit civil et familial en six langues.",
          ],
        },
        contextSection: {
          heading: 'Contexte du projet',
          paragraphs: [
            "Bien qu'il compte parmi les cabinets les plus rigoureux et réputés de Yaoundé, le cabinet avait besoin d'une vitrine web professionnelle et d'un référencement local structuré pour capter les recherches Google.",
            "Lorsqu'un justiciable, une entreprise ou un investisseur recherche un avocat à Yaoundé, il était indispensable d'aligner la présence en ligne avec l'excellence juridique du cabinet.",
          ],
        },
        missionSection: {
          heading: 'Ma mission : Responsable du référencement digital & conception web',
          paragraphs: [
            "En tant que responsable du référencement digital, ma mission a consisté à bâtir et positionner l'écosystème web complet du cabinet :",
          ],
          objectives: [
            'Concevoir et mettre en ligne le site officiel cabinetrodriguenjike.com avec une architecture multilingue rapide et claire.',
            'Créer, optimiser et relier la fiche Google Business Profile géolocalisée à RGG3+JF5, Yaoundé.',
            'Positionner le cabinet parmi les 3 premiers résultats Google sur la requête « avocats à Yaoundé ».',
          ],
        },
        actionsSection: {
          heading: 'Actions déployées',
          items: [
            {
              title: 'Création du site web cabinetrodriguenjike.com',
              description:
                "Développement d'une plateforme multilingue complète (Accueil, Présentation, Services juridiques, Contact WhatsApp direct) illustrée par les photographies officielles au Palais de Justice et à la Cour Suprême du Cameroun.",
            },
            {
              title: 'SEO technique, Schema.org LegalService & Sitemap',
              description:
                "Intégration des balises géographiques (Yaoundé, Cameroun), des données structurées Schema.org LegalService & Attorney, des sitemaps XML et de contenus ciblés.",
            },
            {
              title: 'Fiche Google Business à RGG3+JF5, Yaoundé',
              description:
                "Configuration complète de la fiche Google Business officielle avec le point exact RGG3+JF5, Yaoundé sur Google Maps, catégories juridiques, horaires et lien direct vers cabinetrodriguenjike.com.",
            },
            {
              title: 'Synchronisation locale & prise de rendez-vous',
              description:
                "Harmonisation stricte entre l'adresse RGG3+JF5, Yaoundé, la fiche Google Business et les canaux de contact pour convertir les recherches en consultations.",
            },
          ],
        },
        resultsSection: {
          heading: 'Résultats chiffrés & positionnement',
          summary:
            "L'association entre le site cabinetrodriguenjike.com et la fiche Google Business a hissé le cabinet dans le trio de tête des recherches locales à Yaoundé.",
          metrics: [
            {
              value: 'Top 3',
              label: 'Classement Google local',
              detail: 'Parmi les 3 premières recherches sur « avocats à Yaoundé »',
            },
            {
              value: '6 langues',
              label: 'Portée internationale',
              detail: 'Site accessible en FR, EN, ES, DE, ZH et AR',
            },
            {
              value: '100 %',
              label: 'Cohérence Maps & Web',
              detail: 'Site, fiche Google Business et adresse RGG3+JF5, Yaoundé synchronisés',
            },
          ],
        },
        testimonialSection: {
          heading: 'Témoignage & retour de collaboration',
          quote:
            "La création du site cabinetrodriguenjike.com et l'optimisation de notre fiche Google Business à RGG3+JF5, Yaoundé ont renforcé la visibilité en ligne du cabinet : nos clients nous trouvent désormais directement parmi les trois premiers résultats sur « avocats à Yaoundé ».",
          author: "Cabinet d'Avocats Rodrigue NJIKE",
          role: 'Parmi les meilleurs cabinets de Yaoundé · RGG3+JF5, Yaoundé',
        },
        ctaSection: {
          heading: 'Vous souhaitez positionner votre entreprise dans le Top 3 sur Google ?',
          description:
            "Que vous dirigiez un cabinet, une entreprise ou une marque, je vous accompagne de la création de votre site web jusqu'au référencement local Google Business.",
          primaryButton: 'Discuter de votre projet sur WhatsApp',
          whatsappPrefill:
            "Bonjour Yann Mbatchou, j'ai lu votre réalisation pour le Cabinet d'Avocats Rodrigue NJIKE et je souhaite être accompagné pour mon référencement digital et mon site web.",
        },
      },
      en: {
        title:
          'Rodrigue NJIKE Law Firm in Yaoundé: Ranking Top 3 on Google for “avocats à Yaoundé”',
        seoTitle:
          'SEO Case Study: Rodrigue NJIKE Law Firm (Top 3 Lawyers in Yaoundé) | Yann Mbatchou',
        metaDescription:
          'Digital marketing & local SEO case study: building cabinetrodriguenjike.com and its Google Business Profile at RGG3+JF5, Yaoundé. Now ranking in the Top 3 for lawyers in Yaoundé.',
        excerpt:
          'End-to-end build of cabinetrodriguenjike.com, Google Business Profile setup at RGG3+JF5, Yaoundé, and local SEO execution that placed one of Cameroon’s finest law firms into the Top 3 Google search results.',
        categoryLabel: 'Achievements',
        readTime: '4 min read',
        coverAlt:
          'Attorney Rodrigue NJIKE outside the Supreme Court of Cameroon in Yaoundé — Rodrigue NJIKE Law Firm',
        clientLogoAlt: 'Official HD logo of Rodrigue NJIKE Law Firm',
        clientName: 'Rodrigue NJIKE Law Firm',
        locationLabel: 'RGG3+JF5, Yaoundé · Cameroon',
        companyPresentation: {
          heading: 'Company Overview',
          paragraphs: [
            'Recognized among the very best law firms in Cameroon, Rodrigue NJIKE Law Firm is headquartered in Yaoundé (exact Google Maps Plus Code: RGG3+JF5, Yaoundé). Led by Maître Rodrigue Armand Njike Mbatchou, Attorney at the Cameroon Bar, the firm serves individuals, corporate leaders, investors, and institutions.',
            'Core practice areas include litigation, OHADA & business law, real estate & land law, criminal defense, labor law, administrative law, and civil/family law across six languages.',
          ],
        },
        contextSection: {
          heading: 'Project Context',
          paragraphs: [
            'Despite its strong legal standing, the firm previously lacked a structured web presence and optimized Google Business visibility.',
            'Building a digital presence matching the caliber of this premier practice ensured prospective clients searching for lawyers in Yaoundé find the firm immediately.',
          ],
        },
        missionSection: {
          heading: 'My Role: Digital SEO Lead & Web Architect',
          paragraphs: [
            'As digital SEO lead, my goal was to engineer an authoritative web ecosystem connected directly to local search intent in Yaoundé:',
          ],
          objectives: [
            'Design and launch cabinetrodriguenjike.com with multilingual support and direct consultation channels.',
            'Create and optimize the official Google Business Profile pinned at RGG3+JF5, Yaoundé.',
            'Break into the Top 3 Google results for competitive searches such as “avocats à Yaoundé”.',
          ],
        },
        actionsSection: {
          heading: 'Actions Taken',
          items: [
            {
              title: 'Website Engineering (cabinetrodriguenjike.com)',
              description:
                'Built a fast multilingual web platform featuring Home, Firm Overview, Legal Services, and direct WhatsApp intake, illustrated with authentic courtroom photography.',
            },
            {
              title: 'Technical SEO & LegalService Structured Data',
              description:
                'Implemented Cameroon geo-tags, Schema.org LegalService & Attorney JSON-LD, XML sitemaps, and semantic headings aligned with legal searches.',
            },
            {
              title: 'Google Business Profile at RGG3+JF5, Yaoundé',
              description:
                'Configured the official Google Business Profile linked to exact Maps coordinates RGG3+JF5, Yaoundé, practice categories, and cabinetrodriguenjike.com.',
            },
            {
              title: 'Local Synchronization & Client Intake',
              description:
                'Aligned office Plus Code directions, Google Business metadata, and WhatsApp intake for effortless client consultations.',
            },
          ],
        },
        resultsSection: {
          heading: 'Measurable Results',
          summary:
            'Combining clean technical SEO on cabinetrodriguenjike.com with an accurately pinned Google Business Profile secured Top 3 local visibility in Yaoundé.',
          metrics: [
            {
              value: 'Top 3',
              label: 'Local Google Ranking',
              detail: 'Among the top 3 results for “avocats à Yaoundé”',
            },
            {
              value: '6 Languages',
              label: 'Global Accessibility',
              detail: 'FR, EN, ES, DE, ZH & AR supported',
            },
            {
              value: '100%',
              label: 'Maps & Web Sync',
              detail: 'Website, Google Business & RGG3+JF5, Yaoundé directions unified',
            },
          ],
        },
        testimonialSection: {
          heading: 'Project Impact & Client Feedback',
          quote:
            'Launching cabinetrodriguenjike.com alongside our verified Google Business Profile at RGG3+JF5, Yaoundé elevated the firm’s online visibility among the Top 3 results for Yaoundé lawyers.',
          author: 'Rodrigue NJIKE Law Firm',
          role: 'Leading Law Firm in Yaoundé · RGG3+JF5, Yaoundé',
        },
        ctaSection: {
          heading: 'Want your business in the Google Top 3?',
          description:
            'Let us build your website, Google Business Profile, and local SEO strategy to attract qualified clients.',
          primaryButton: 'Discuss your project on WhatsApp',
          whatsappPrefill:
            'Hello Yann Mbatchou, I read your case study for Rodrigue NJIKE Law Firm and would like to discuss SEO & web creation.',
        },
      },
      zh: {
        title: '雅温得 Rodrigue NJIKE 律师事务所：跃居“雅温得律师”Google 搜索前三',
        seoTitle: 'SEO 案例：雅温得 Rodrigue NJIKE 律师事务所（Google 搜索前三）| Yann Mbatchou',
        metaDescription:
          '真实项目案例：为位于雅温得（RGG3+JF5, Yaoundé）的顶尖律所 Rodrigue NJIKE 打造官方网站 cabinetrodriguenjike.com 与 Google 商家档案，成功进入“avocats à Yaoundé”搜索前三名。',
        excerpt:
          '搭建官方网站 cabinetrodriguenjike.com、精准定位 RGG3+JF5, Yaoundé 并优化 Google 商家档案与本地 SEO，助力雅温得顶尖律所跻身 Google 搜索前三。',
        categoryLabel: '项目案例',
        readTime: '4 分钟阅读',
        coverAlt: 'Rodrigue NJIKE 律师在喀麦隆雅温得最高法院前',
        clientLogoAlt: 'Rodrigue NJIKE 律师事务所官方高清徽标',
        clientName: 'Rodrigue NJIKE 律师事务所',
        locationLabel: 'RGG3+JF5, Yaoundé · 喀麦隆',
        companyPresentation: {
          heading: '企业简介',
          paragraphs: [
            'Rodrigue NJIKE 律师事务所是喀麦隆顶尖律所之一，位于雅温得（Google 地图精确坐标：RGG3+JF5, Yaoundé），由执业律师 Rodrigue Armand Njike Mbatchou 领导。',
            '业务涵盖诉讼辩护、OHADA 商法与公司法、房地产与土地法、刑法、劳动法与民事家庭法，支持六种语言沟通。',
          ],
        },
        contextSection: {
          heading: '项目背景',
          paragraphs: [
            '尽管律所线下专业实力雄厚，此前缺乏结构化官网与本地 Google 搜索曝光体系。',
          ],
        },
        missionSection: {
          heading: '我的职责：数字 SEO 负责人与网站架构设计',
          paragraphs: ['围绕雅温得本地搜索意图构建高可信度的数字曝光体系：'],
          objectives: [
            '设计并上线多语言官网 cabinetrodriguenjike.com。',
            '在 RGG3+JF5, Yaoundé 精准创建并优化 Google 商家档案。',
            '推动“avocats à Yaoundé”核心搜索词进入 Google 前三。',
          ],
        },
        actionsSection: {
          heading: '实施举措',
          items: [
            {
              title: '搭建 cabinetrodriguenjike.com 官方网站',
              description: '打造多语言法律服务官网，整合真实法庭影像与 WhatsApp 直连咨询通道。',
            },
            {
              title: '技术 SEO 与 LegalService 结构化数据',
              description: '部署地理标识、Schema.org 结构化数据与 XML 站点地图。',
            },
            {
              title: 'Google 商家档案定位 RGG3+JF5, Yaoundé',
              description: '精准绑定 Google Maps 位置坐标 RGG3+JF5, Yaoundé 与官网直链。',
            },
            {
              title: '全渠道信息同步',
              description: '确保官网、地图坐标与联系方式高度一致，显著提升咨询转化。',
            },
          ],
        },
        resultsSection: {
          heading: '量化成果',
          summary: '官网技术优化与 Google 商家档案协同发力，使律所稳居雅温得本地搜索前三。',
          metrics: [
            {
              value: 'Top 3',
              label: 'Google 本地排名',
              detail: '搜索“avocats à Yaoundé”进入前三位',
            },
            {
              value: '6 种语言',
              label: '国际化触达',
              detail: '支持法、英、西、德、中、阿六语展示',
            },
            {
              value: '100%',
              label: '地图与官网同步',
              detail: '官网与 RGG3+JF5, Yaoundé 导航坐标完全一致',
            },
          ],
        },
        testimonialSection: {
          heading: '项目反馈与成果总结',
          quote:
            'cabinetrodriguenjike.com 官网上线与 RGG3+JF5, Yaoundé Google 商家档案建设，帮助客户直接在搜索前三位找到我们。',
          author: 'Rodrigue NJIKE 律师事务所',
          role: '雅温得顶尖合作律所 · RGG3+JF5, Yaoundé',
        },
        ctaSection: {
          heading: '希望您的企业也能进入 Google 本地搜索前三？',
          description: '欢迎联系 Yann Mbatchou，为您定制官网建设与本地 SEO 方案。',
          primaryButton: '通过 WhatsApp 咨询合作',
          whatsappPrefill:
            '您好 Yann Mbatchou，我阅读了您为雅温得律师事务所打造的 SEO 案例，希望咨询网站与本地优化服务。',
        },
      },
    },
  },
  {
    slug: 'tchoupson-cameroun-materiel-electrique-cameroun',
    category: 'realisations',
    categories: ['realisations', 'seo-web'],
    publishedAt: '2026-12-18',
    publishedDisplay: {
      fr: '18 décembre 2026',
      en: 'December 18, 2026',
      zh: '2026年12月18日',
    },
    coverImage: '/assets/blog/tchoupson-cameroun-appareillage-electrique.jpg',
    clientLogo: '/assets/logos/tchoupson-cameroun-hd.jpg',
    websiteUrl: 'https://tchoupsoncameroun.com/',
    websiteDisplay: 'tchoupsoncameroun.com',
    googleBusinessUrl: 'https://share.google/JgOeUCg5qEhnFV3i1',
    mapsUrl: 'https://share.google/JgOeUCg5qEhnFV3i1',
    companyWhatsappUrl: 'https://wa.me/237692249750',
    companyWhatsappDisplay: '(+237) 692 24 97 50',
    gallery: [
      {
        src: '/assets/blog/tchoupson-cameroun-appareillage-electrique.jpg',
        alt: 'Appareillage électrique et contrôle de conformité — Tchoupson Cameroun, fournisseur de référence au Cameroun',
        caption: 'Appareillage électrique conforme aux normes internationales',
        context: 'Sécurité, fiabilité & performance',
      },
      {
        src: '/assets/blog/tchoupson-cameroun-materiel-electrique-agences.jpg',
        alt: 'Gaines, conduits électriques et points de vente Tchoupson Cameroun à Douala (Akwa-Mobile, Logpom, Nyalla) et Kribi',
        caption: 'Gaines, câbles & réseau d’agences (Douala & Kribi)',
        context: 'Akwa-Mobile · Logpom · Nyalla · Kribi',
      },
      {
        src: '/assets/blog/tchoupson-cameroun-disjoncteur-protection.png',
        alt: 'Disjoncteur et appareillage de protection électrique vendu sur tchoupsoncameroun.com',
        caption: 'Disjoncteurs et équipements de protection électrique',
        context: 'Qualité certifiée pour professionnels & bâtiments',
      },
      {
        src: '/assets/blog/tchoupson-cameroun-lustres-eclairage.png',
        alt: "Solutions d'éclairage LED et lustres modernes proposés par Tchoupson Cameroun",
        caption: "Solutions d'éclairage LED & lustres modernes",
        context: 'Espaces résidentiels et professionnels',
      },
    ],
    content: {
      fr: {
        title:
          'Tchoupson Cameroun : de zéro présence Google au Top 10 des ventes et fournitures de matériel électrique',
        seoTitle:
          'Réalisation Web & SEO : Tchoupson Cameroun (Top 10 matériel & appareillage électrique) | Yann Mbatchou',
        metaDescription:
          'Étude de cas Tchoupson Cameroun : avant sans site web ni fiche Google Business, propulsée dans le Top 10 des entreprises de vente et fourniture de matériel et appareillages électriques grâce à tchoupsoncameroun.com.',
        excerpt:
          "Auparavant invisible sur Google sans site web ni fiche Business, Tchoupson Cameroun figure aujourd'hui parmi les meilleures entreprises et le Top 10 des fournisseurs de matériel et appareillages électriques grâce à tchoupsoncameroun.com.",
        categoryLabel: 'Réalisations',
        readTime: '4 min de lecture',
        coverAlt:
          'Appareillage électrique haute qualité et diagnostic technique chez Tchoupson Cameroun',
        clientLogoAlt: 'Logo officiel HD de Tchoupson Cameroun',
        clientName: 'Tchoupson Cameroun',
        locationLabel: 'Douala (Akwa-Mobile, Logpom, Nyalla) & Kribi, Cameroun',
        companyPresentation: {
          heading: "Présentation de l'entreprise",
          paragraphs: [
            "Tchoupson Cameroun compte parmi les meilleures entreprises au Cameroun dans la vente et la fourniture de matériel électrique, d'appareillages électriques, de solutions d'éclairage moderne (lustres LED) ainsi que de matériel informatique professionnel.",
            "Appuyée par plusieurs agences stratégiques à Douala (Akwa-Mobile / Bonakouamouang, Logpom à côté d'ENEO, Nyalla Pariso) et à Kribi, l'entreprise équipe électriciens, plombiers, maîtres d'ouvrage et particuliers avec du matériel conforme aux normes internationales.",
          ],
        },
        contextSection: {
          heading: 'Contexte initial : une absence totale sur Google',
          paragraphs: [
            "Malgré la qualité supérieure de ses équipements et la solidité de ses agences physiques, Tchoupson Cameroun n'était auparavant pas du tout visible sur Google.",
            "L'entreprise ne disposait alors ni d'un site web officiel, ni d'une fiche Google Business : les professionnels, entrepreneurs et particuliers qui recherchaient du matériel électrique ou des appareillages électriques en ligne ne pouvaient pas la trouver.",
          ],
        },
        missionSection: {
          heading: 'Ma mission : Création du site web, fiche Business & positionnement Top 10',
          paragraphs: [
            "J'ai conçu et déployé l'ensemble de leur présence digitale afin d'aligner leur réputation terrain — parmi les meilleures entreprises du secteur — avec une visibilité Google durable :",
          ],
          objectives: [
            'Concevoir de zéro et mettre en ligne le site officiel tchoupsoncameroun.com présentant toute l’offre électrique, luminaire et informatique.',
            'Créer, configurer et optimiser leur fiche Google Business officielle reliée directement aux agences de Douala et Kribi.',
            'Hisser Tchoupson Cameroun dans le Top 10 des entreprises de ventes et fournitures de matériel électrique et appareillages électriques.',
          ],
        },
        actionsSection: {
          heading: 'Actions déployées',
          items: [
            {
              title: 'Création complète du site web tchoupsoncameroun.com',
              description:
                "Design et développement du site vitrine et catalogue mettant en valeur le matériel électrique, l'appareillage électrique, les luminaires LED, l'informatique et les adresses d'agences à Douala et Kribi.",
            },
            {
              title: 'Création et optimisation de la fiche Google Business',
              description:
                'Lancement et paramétrage complet de la fiche Google Business reliée au site tchoupsoncameroun.com avec géolocalisation, catégories exactes et coordonnées vérifiées.',
            },
            {
              title: 'Référencement naturel sur les requêtes produits',
              description:
                "Optimisation SEO ciblée sur les expressions « matériel électrique », « appareillage électrique », « disjoncteurs », « câbles » et « luminaires au Cameroun ».",
            },
            {
              title: 'Tunnel direct de commande vers WhatsApp',
              description:
                "Intégration de points de contact directs vers WhatsApp pour permettre aux électriciens, techniciens et acheteurs d'obtenir un devis immédiat.",
            },
          ],
        },
        resultsSection: {
          heading: 'Résultats chiffrés & impact commercial',
          summary:
            "En partant d'une présence digitale nulle (ni site web ni fiche Business), Tchoupson Cameroun s'est imposée parmi le Top 10 du secteur électrique sur Google.",
          metrics: [
            {
              value: 'Top 10',
              label: 'Classement Google sectoriel',
              detail:
                'Parmi les 10 premières entreprises de ventes et fournitures de matériel et appareillages électriques',
            },
            {
              value: '0 → 100 %',
              label: 'Présence digitale bâtie',
              detail: 'Site web tchoupsoncameroun.com et fiche Google Business créés de zéro',
            },
            {
              value: '4 agences',
              label: 'Réseau mis en avant',
              detail: 'Douala (Akwa-Mobile, Logpom, Nyalla) et Kribi connectées',
            },
          ],
        },
        testimonialSection: {
          heading: 'Témoignage & bilan de collaboration',
          quote:
            "Auparavant invisible sur Google faute de site web et de fiche Business, notre entreprise dispose désormais de tchoupsoncameroun.com et d'une fiche Google Business officielle qui nous placent dans le Top 10 des références de vente et fourniture de matériel et appareillages électriques.",
          author: 'Tchoupson Cameroun',
          role: 'Parmi les meilleures entreprises de matériel électrique au Cameroun',
        },
        ctaSection: {
          heading: 'Votre entreprise mérite aussi d’être visible parmi les meilleures sur Google',
          description:
            'Vous n’avez pas encore de site web ni de fiche Google Business ? Construisons votre présence digitale pour rejoindre les premiers résultats Google.',
          primaryButton: 'Lancer ma présence Google sur WhatsApp',
          whatsappPrefill:
            "Bonjour Yann Mbatchou, j'ai vu la réalisation pour Tchoupson Cameroun et je veux créer mon site web et ma fiche Google Business pour être dans le Top 10 de mon secteur.",
        },
      },
      en: {
        title:
          'Tchoupson Cameroun: From Zero Google Visibility to Top 10 Electrical Equipment & Switchgear Suppliers',
        seoTitle:
          'Web & SEO Case Study: Tchoupson Cameroun (Top 10 Electrical Equipment Supplier) | Yann Mbatchou',
        metaDescription:
          'How Tchoupson Cameroun went from no website and no Google Business listing to ranking in the Top 10 electrical equipment & switchgear suppliers via tchoupsoncameroun.com.',
        excerpt:
          'Previously invisible on Google without a website or Business Profile, Tchoupson Cameroun now stands among the very best electrical equipment & switchgear suppliers in the Top 10 search results.',
        categoryLabel: 'Achievements',
        readTime: '4 min read',
        coverAlt:
          'High-standard electrical switchgear & diagnostic gear supplied by Tchoupson Cameroun',
        clientLogoAlt: 'Official HD logo of Tchoupson Cameroun',
        clientName: 'Tchoupson Cameroun',
        locationLabel: 'Douala (Akwa-Mobile, Logpom, Nyalla) & Kribi, Cameroon',
        companyPresentation: {
          heading: 'Company Overview',
          paragraphs: [
            'Tchoupson Cameroun ranks among the best companies in Cameroon specializing in electrical equipment, electrical switchgear, modern LED lighting chandeliers, and enterprise IT hardware.',
            'Operating branches in Douala (Akwa-Mobile, Logpom near ENEO, Nyalla Pariso) and Kribi, the company serves electricians, contractors, builders, and businesses with internationally certified products.',
          ],
        },
        contextSection: {
          heading: 'Initial Context: Not Visible on Google',
          paragraphs: [
            'Despite offering top-tier equipment across multiple branches, Tchoupson Cameroun was previously invisible on Google.',
            'They had neither an official website nor a Google Business Profile, preventing online buyers and electricians from discovering them in search results.',
          ],
        },
        missionSection: {
          heading: 'My Role: Website Creation, Google Business & Top 10 SEO',
          paragraphs: [
            'My mission was to establish their complete digital infrastructure matching their standing among the best electrical suppliers:',
          ],
          objectives: [
            'Design and launch tchoupsoncameroun.com from the ground up.',
            'Create and optimize their official Google Business Profile for Douala and Kribi searches.',
            'Rank Tchoupson Cameroun inside the Top 10 suppliers of electrical equipment and electrical switchgear.',
          ],
        },
        actionsSection: {
          heading: 'Actions Taken',
          items: [
            {
              title: 'Website Design & Build (tchoupsoncameroun.com)',
              description:
                'Engineered a clear product showcase covering electrical equipment, switchgear, IT hardware, lighting chandeliers, conduits, breakers, and agency locations.',
            },
            {
              title: 'Google Business Profile Creation',
              description:
                'Launched their verified Google Business listing synced directly with tchoupsoncameroun.com and agency contact details.',
            },
            {
              title: 'Product & Local SEO Targeting',
              description:
                'Optimized pages for high-intent terms including electrical materials, switchgear, circuit breakers, cables, and lighting in Cameroon.',
            },
            {
              title: 'Instant WhatsApp Quote Routing',
              description:
                'Integrated direct WhatsApp channels so contractors and buyers connect straight with branches in Douala and Kribi.',
            },
          ],
        },
        resultsSection: {
          heading: 'Measurable Results',
          summary:
            'Moving from zero online presence to a synchronized website and Google Business Profile propelled Tchoupson Cameroun into the industry Top 10.',
          metrics: [
            {
              value: 'Top 10',
              label: 'Industry Search Ranking',
              detail: 'Top 10 in electrical equipment & switchgear sales and supply',
            },
            {
              value: '0 → 100%',
              label: 'Digital Foundation',
              detail: 'Website tchoupsoncameroun.com and Google Business created from scratch',
            },
            {
              value: '4 Branches',
              label: 'Connected Locations',
              detail: 'Douala (Akwa-Mobile, Logpom, Nyalla) & Kribi',
            },
          ],
        },
        testimonialSection: {
          heading: 'Impact & Collaboration Outcome',
          quote:
            'After previously having neither a website nor a Google Business Profile, launching tchoupsoncameroun.com and our official Google listing put us squarely among the Top 10 electrical equipment and switchgear suppliers online.',
          author: 'Tchoupson Cameroun',
          role: 'Top Electrical Equipment Supplier · Cameroon',
        },
        ctaSection: {
          heading: 'Put your company among the best on Google',
          description:
            'Need your first website and Google Business Profile? Let us build your visibility and rank your business.',
          primaryButton: 'Launch my Google presence on WhatsApp',
          whatsappPrefill:
            'Hello Yann Mbatchou, I saw your case study for Tchoupson Cameroun and would like a website and Google Business Profile.',
        },
      },
      zh: {
        title: 'Tchoupson Cameroun：从 Google 零曝光跃居喀麦隆电气设备销售与供应前十强',
        seoTitle: '网页与 SEO 案例：Tchoupson Cameroun（电气设备与开关器件前十强）| Yann Mbatchou',
        metaDescription:
          '真实项目案例：在此前毫无官网与 Google 商家档案的情况下，通过打造 tchoupsoncameroun.com 与 Google 商家优化，助力 Tchoupson Cameroun 跻身电气设备与开关器件销售前十强。',
        excerpt:
          '此前在 Google 完全不可见且没有官网和商家档案，如今凭借 tchoupsoncameroun.com 与 Google 商家建设跻身喀麦隆顶尖电气设备供应前十名。',
        categoryLabel: '项目案例',
        readTime: '4 分钟阅读',
        coverAlt: 'Tchoupson Cameroun 提供的高标准电气开关器件与检测设备',
        clientLogoAlt: 'Tchoupson Cameroun 官方高清徽标',
        clientName: 'Tchoupson Cameroun',
        locationLabel: '喀麦隆杜阿拉（Akwa-Mobile、Logpom、Nyalla）与克里比',
        companyPresentation: {
          heading: '企业简介',
          paragraphs: [
            'Tchoupson Cameroun 是喀麦隆电气设备、高低压开关器件、现代 LED 照明灯具及商用 IT 设备领域的顶尖企业之一，在杜阿拉及克里比设有多家门店。',
          ],
        },
        contextSection: {
          heading: '项目背景：此前在 Google 毫无曝光',
          paragraphs: [
            '在合作之前，Tchoupson Cameroun 在 Google 上完全找不到，既没有官方网站，也没有开通 Google 商家档案，错失了大量线上采购与工程客户。',
          ],
        },
        missionSection: {
          heading: '我的职责：打造官网、Google 商家与前十强 SEO',
          paragraphs: ['从零建立与其行业领先地位相匹配的数字曝光体系：'],
          objectives: [
            '从零设计并上线官方产品网站 tchoupsoncameroun.com。',
            '创建并优化关联杜阿拉与克里比门店的 Google 商家档案。',
            '推动品牌进入电气设备与开关器件销售供应企业前十强。',
          ],
        },
        actionsSection: {
          heading: '实施举措',
          items: [
            {
              title: '搭建 tchoupsoncameroun.com 官网',
              description: '清晰展示线管、断路器、电气开关器件、照明与 IT 产品及各地门店联系方式。',
            },
            {
              title: '建立并关联 Google 商家档案',
              description: '完成商家认证、分类标注与官网直连，提升本地搜索可信度。',
            },
            {
              title: '核心产品关键词 SEO',
              description: '针对电气材料、开关器件、断路器等高频采购搜索优化页面结构。',
            },
            {
              title: 'WhatsApp 快速询盘通道',
              description: '让电工、建筑商和企业客户一键直达门店获取报价。',
            },
          ],
        },
        resultsSection: {
          heading: '量化成果',
          summary: '从无网站、无商家档案起步，成功实现行业前十强搜索曝光。',
          metrics: [
            {
              value: 'Top 10',
              label: '行业搜索排名',
              detail: '跻身电气设备与开关器件销售供应企业前十',
            },
            {
              value: '0 → 100%',
              label: '数字化从零搭建',
              detail: '官网 tchoupsoncameroun.com 与 Google 商家同步落地',
            },
            {
              value: '4 家门店',
              label: '线下网络联动',
              detail: '杜阿拉三大网点及克里比同步曝光',
            },
          ],
        },
        testimonialSection: {
          heading: '项目成果总结',
          quote:
            '在之前既无网站也无 Google 商家的情况下，tchoupsoncameroun.com 的建成与 Google 商家档案上线让我们迅速进入了电气设备与开关器件销售企业前十名。',
          author: 'Tchoupson Cameroun',
          role: '喀麦隆顶尖电气设备供应企业',
        },
        ctaSection: {
          heading: '让您的优质企业同样登上 Google 前列',
          description: '还没有网站或 Google 商家档案？立即联系我，为您的企业打造高排名数字门面。',
          primaryButton: '通过 WhatsApp 启动方案',
          whatsappPrefill:
            '您好 Yann Mbatchou，我看到了 Tchoupson Cameroun 的案例，希望打造官网与 Google 商家曝光。',
        },
      },
    },
  },
  {
    slug: 'soie-originale-marketing-digital-ia-reseaux-sociaux',
    category: 'realisations',
    categories: ['realisations', 'formation-ia-social'],
    publishedAt: '2026-12-17',
    publishedDisplay: {
      fr: '17 décembre 2026',
      en: 'December 17, 2026',
      zh: '2026年12月17日',
    },
    coverImage: '/assets/aistudio/image_175f0592.png',
    clientLogo: '/assets/logos/soie-originale-hd.jpg',
    websiteStatusLabel: {
      fr: 'Site e-commerce en cours de développement',
      en: 'E-commerce website currently in development',
      zh: '电商网站正在开发中',
    },
    googleBusinessUrl: 'https://share.google/0ZP3QfmmywLqF5pw3',
    mapsUrl: 'https://share.google/0ZP3QfmmywLqF5pw3',
    companyWhatsappUrl: 'https://wa.me/237655695131',
    companyWhatsappDisplay: '(+237) 655 69 51 31',
    socialLinks: [
      {
        platform: 'Instagram',
        label: '@soie_originale',
        url: 'https://www.instagram.com/soie_originale/',
      },
      {
        platform: 'TikTok',
        label: '@soie.originale',
        url: 'https://www.tiktok.com/@soie.originale',
      },
      {
        platform: 'Facebook',
        label: 'Soie Originale',
        url: 'https://web.facebook.com/profile.php?id=61563154175908&locale=fr_FR',
      },
    ],
    gallery: [
      {
        src: '/assets/aistudio/image_175f0592.png',
        alt: 'Foulard en soie floral et lunettes tendance — Collection Soie Originale à Douala',
        caption: 'Foulard en soie & lunettes tendance',
        context: 'Douala · Commandes WhatsApp 655 69 51 31',
      },
      {
        src: '/assets/aistudio/image_f15341e0.png',
        alt: 'Coffret cadeau premium complet Soie Originale à 15 000 FCFA avec foulard, lunettes et broche raffinée',
        caption: 'Coffret complet prêt à offrir (15 000 FCFA)',
        context: 'Foulard · Lunettes · Broche raffinée',
      },
      {
        src: '/assets/aistudio/image_90238370.png',
        alt: 'Coffret premium noué satin et carte personnalisée Soie Originale « L’élégance à votre image »',
        caption: 'Coffret noué satin & mot personnalisé',
        context: '« L’élégance à votre image »',
      },
      {
        src: '/assets/aistudio/image_5245fb59.png',
        alt: 'Cliente portant le foulard élégant en soie et les lunettes tendance Soie Originale',
        caption: 'Style chic au quotidien avec Soie Originale',
        context: 'Accessoires & coffrets premium',
      },
    ],
    content: {
      fr: {
        title:
          'Soie Originale : formation IA du PDG, co-gestion SEO & croissance des réseaux sociaux',
        seoTitle:
          'Réalisation Marketing Digital & IA : Soie Originale (SEO, Google Business & Réseaux Sociaux) | Yann Mbatchou',
        metaDescription:
          'Accompagnement complet pour Soie Originale à Douala : coffrets cadeaux premium (foulard, lunettes, broche), formateur personnel du PDG en marketing digital et IA, co-responsable SEO et réseaux sociaux (Instagram, TikTok, Facebook).',
        excerpt:
          "Formateur personnel du PDG en marketing digital et IA, et co-responsable du référencement digital et des réseaux sociaux (Instagram, TikTok, Facebook) pour hisser la visibilité et la présence en ligne de Soie Originale pendant le développement de son site e-commerce.",
        categoryLabel: 'Réalisations',
        readTime: '4 min de lecture',
        coverAlt:
          'Foulard en soie floral et lunettes tendance Soie Originale à Douala (Cameroun)',
        clientLogoAlt: 'Logo officiel HD épuré de Soie Originale',
        clientName: 'Soie Originale',
        locationLabel: 'Douala, Cameroun',
        companyPresentation: {
          heading: "Présentation de l'entreprise",
          paragraphs: [
            "Basée à Douala (Cameroun), Soie Originale compte parmi les meilleures marques de son secteur, spécialisée dans la création de coffrets cadeaux chics, complets et prêts à offrir — ou à s'offrir — dès 15 000 FCFA.",
            "Chaque coffret premium (« L'élégance à votre image ») réunit avec soin un foulard élégant en soie, des lunettes tendance, une broche raffinée et un mot personnalisé, avec prise de commande directe au (+237) 655 69 51 31 en parallèle du développement de son futur site e-commerce.",
          ],
        },
        contextSection: {
          heading: 'Contexte du projet',
          paragraphs: [
            "Alors que son site e-commerce officiel est actuellement en cours de développement, Soie Originale avait besoin d'accélérer sans attendre sa notoriété en ligne, d'unifier sa prise de parole sur les plateformes sociales et de doter sa direction d'une maîtrise concrète du marketing digital et de l'intelligence artificielle.",
            "L'objectif central : renforcer immédiatement la visibilité et la présence en ligne de la marque sur Google et sur les réseaux sociaux.",
          ],
        },
        missionSection: {
          heading: 'Ma mission : Formateur personnel du PDG & Co-responsable SEO et Social Media',
          paragraphs: [
            "J'interviens auprès de Soie Originale sur deux volets complémentaires et stratégiques :",
          ],
          objectives: [
            'Formateur personnel de son PDG en Marketing Digital et Intelligence Artificielle (IA) pour piloter la stratégie, l’automatisation et la création de contenus assistée par IA.',
            'Co-responsable du référencement digital (Google Business déjà créée et préparation SEO du site e-commerce en cours de développement).',
            'Co-gestion des pages officielles Instagram, TikTok et Facebook afin d’amplifier la visibilité et la présence en ligne de l’entreprise.',
          ],
        },
        actionsSection: {
          heading: 'Actions déployées',
          items: [
            {
              title: 'Formation sur mesure du PDG en Marketing Digital & IA',
              description:
                "Séances de coaching individuel axées sur la stratégie digitale, le pilotage par la donnée et l'utilisation opérationnelle des outils d'IA générative pour accélérer la production marketing.",
            },
            {
              title: 'Création & optimisation de la fiche Google Business',
              description:
                'Déploiement de la fiche Google Business officielle de Soie Originale afin que les clients puissent localiser, découvrir et contacter la marque directement depuis Google.',
            },
            {
              title: 'Co-gestion Instagram, TikTok & Facebook',
              description:
                'Pilotage éditorial et animation des pages officielles @soie_originale (Instagram), @soie.originale (TikTok) et Soie Originale (Facebook) pour engager la communauté et valoriser les pièces.',
            },
            {
              title: 'Préparation SEO du site e-commerce en développement',
              description:
                'Définition de l’arborescence, des fiches produits et de la stratégie de référencement naturel pour préparer la mise en ligne du futur site e-commerce Soie Originale.',
            },
          ],
        },
        resultsSection: {
          heading: 'Piliers déployés & résultats de visibilité',
          summary:
            "En combinant la montée en compétence IA du PDG, la fiche Google Business créée et la co-gestion active de trois réseaux sociaux clés, Soie Originale consolide chaque jour sa présence en ligne avant même l'ouverture de sa boutique e-commerce.",
          metrics: [
            {
              value: '3 réseaux',
              label: 'Pages co-gérées activement',
              detail: 'Instagram, TikTok & Facebook pilotés de manière coordonnée',
            },
            {
              value: '1-à-1 IA',
              label: 'Coaching dirigeant',
              detail: 'Formation personnelle du PDG en Marketing Digital & IA',
            },
            {
              value: 'Google + Web',
              label: 'Écosystème de croissance',
              detail: 'Fiche Google Business active & site e-commerce en développement',
            },
          ],
        },
        testimonialSection: {
          heading: 'Vision & dynamique de collaboration',
          quote:
            "Allier formation du dirigeant à l'IA, visibilité Google Business et animation coordonnée sur Instagram, TikTok et Facebook permet à une maison d'excellence comme Soie Originale de bâtir une audience solide dès aujourd'hui tout en préparant le lancement de son site e-commerce.",
          author: 'Yann Mbatchou · Collaboration Soie Originale',
          role: 'Formateur du PDG & Co-responsable SEO et Réseaux Sociaux',
        },
        ctaSection: {
          heading: 'Vous souhaitez former votre dirigeant à l’IA et booster vos réseaux sociaux ?',
          description:
            "Je vous accompagne comme formateur personnel en marketing digital et IA, stratège SEO et co-gestionnaire de votre présence en ligne.",
          primaryButton: 'Planifier un accompagnement sur WhatsApp',
          whatsappPrefill:
            "Bonjour Yann Mbatchou, j'ai vu votre accompagnement pour Soie Originale (formation IA dirigeant, SEO & réseaux sociaux) et je souhaite échanger sur mes besoins.",
        },
      },
      en: {
        title:
          'Soie Originale: Executive AI Coaching, Co-Managed SEO & Social Media Presence',
        seoTitle:
          'Digital Marketing & AI Case Study: Soie Originale (Executive Training, SEO & Social Media) | Yann Mbatchou',
        metaDescription:
          'Executive coaching and digital partnership for Soie Originale: personal trainer to the CEO in digital marketing & AI, co-lead in SEO and social media (Instagram, TikTok, Facebook), active Google Business Profile, while the e-commerce platform is under development.',
        excerpt:
          'Personal Digital Marketing & AI trainer to the CEO and co-lead for SEO and social media (Instagram, TikTok, Facebook) to strengthen Soie Originale’s online presence while its e-commerce website is in development.',
        categoryLabel: 'Achievements',
        readTime: '4 min read',
        coverAlt: 'Soie Originale silk scarf and trendy sunglasses in Douala, Cameroon',
        clientLogoAlt: 'Clean HD official logo of Soie Originale',
        clientName: 'Soie Originale',
        locationLabel: 'Douala, Cameroon',
        companyPresentation: {
          heading: 'Company Overview',
          paragraphs: [
            'Based in Douala (Cameroon), Soie Originale ranks among the finest gift-box and silk accessory houses in its field, crafting chic all-in-one premium gift sets from 15,000 FCFA.',
            'Each signature gift box thoughtfully pairs an elegant silk scarf, trendy sunglasses, a refined brooch, and a personalized message note, with direct ordering via (+237) 655 69 51 31 while its e-commerce store is in development.',
          ],
        },
        contextSection: {
          heading: 'Project Context',
          paragraphs: [
            'While the dedicated Soie Originale e-commerce website is actively being built, the brand needed immediate momentum in online visibility, cohesive social storytelling, and hands-on executive mastery of digital marketing and AI.',
            'Our core mandate: noticeably strengthen Soie Originale’s visibility and authority across search and social platforms.',
          ],
        },
        missionSection: {
          heading: 'My Role: Personal CEO Trainer in Marketing & AI & Co-Lead SEO / Social',
          paragraphs: [
            'I partner with Soie Originale across two tightly connected pillars:',
          ],
          objectives: [
            'Personal trainer to the CEO in Digital Marketing and Artificial Intelligence (AI) to accelerate strategic decisions and AI-assisted content creation.',
            'Co-lead on digital SEO: launched the verified Google Business Profile and structuring SEO foundations for the upcoming e-commerce store.',
            'Co-managing official Instagram, TikTok, and Facebook pages to expand online visibility and brand presence.',
          ],
        },
        actionsSection: {
          heading: 'Actions Deployed',
          items: [
            {
              title: '1-on-1 CEO Coaching in Digital Marketing & AI',
              description:
                'Tailored executive training covering digital positioning, campaign oversight, and practical generative AI workflows tailored for brand leadership.',
            },
            {
              title: 'Google Business Profile Creation',
              description:
                'Set up and published Soie Originale’s official Google Business Profile so prospective customers discover and trust the brand directly in Google search.',
            },
            {
              title: 'Co-Management of Instagram, TikTok & Facebook',
              description:
                'Coordinating content direction and community presence across @soie_originale (Instagram), @soie.originale (TikTok), and the official Facebook page.',
            },
            {
              title: 'SEO Roadmap for Upcoming E-Commerce Store',
              description:
                'Structuring product taxonomy and search optimization while the Soie Originale e-commerce website is in development so launch traffic converts immediately.',
            },
          ],
        },
        resultsSection: {
          heading: 'Digital Foundations & Visibility Outcomes',
          summary:
            'Combining executive AI fluency, an active Google Business listing, and synchronized social channels gives Soie Originale strong digital visibility ahead of its e-commerce launch.',
          metrics: [
            {
              value: '3 Channels',
              label: 'Co-Managed Social Pages',
              detail: 'Instagram, TikTok & Facebook operated together',
            },
            {
              value: '1-on-1 AI',
              label: 'Executive Coaching',
              detail: 'Personal training of the CEO in Marketing & AI',
            },
            {
              value: 'Google + Web',
              label: 'Growth Ecosystem',
              detail: 'Google Business live & e-commerce website in development',
            },
          ],
        },
        testimonialSection: {
          heading: 'Strategic Outlook',
          quote:
            'Uniting executive AI training, an active Google Business presence, and coordinated Instagram, TikTok, and Facebook growth gives a top brand like Soie Originale strong digital momentum ahead of its e-commerce launch.',
          author: 'Yann Mbatchou · Soie Originale Partnership',
          role: 'CEO Trainer & Co-Lead for Digital SEO and Social Media',
        },
        ctaSection: {
          heading: 'Want executive AI coaching and stronger social visibility?',
          description:
            'Partner with me for personal Digital Marketing & AI coaching, Google Business SEO, and multi-platform social management.',
          primaryButton: 'Schedule a chat on WhatsApp',
          whatsappPrefill:
            'Hello Yann Mbatchou, I read about your work with Soie Originale (CEO AI training, SEO & social media) and would like to discuss working together.',
        },
      },
      zh: {
        title: 'Soie Originale：总裁专属 AI 营销私教、联合 SEO 与社媒全渠道增长',
        seoTitle: '数字营销与 AI 案例：Soie Originale（高管培训、SEO 与社媒运营）| Yann Mbatchou',
        metaDescription:
          'Soie Originale 深度合作案例：担任其 CEO 的数字营销与 AI 私人培训师，并联合负责数字 SEO、Google 商家档案上线及 Instagram、TikTok、Facebook 社媒账号运营，助力电商官网上线前的品牌线上声量全面提升。',
        excerpt:
          '担任 Soie Originale 总裁的数字营销与 AI 私人教练，并联合负责品牌数字 SEO、Google 商家档案及 Instagram、TikTok、Facebook 社媒运营，在电商网站开发期间持续提升品牌线上曝光与影响力。',
        categoryLabel: '项目案例',
        readTime: '4 分钟阅读',
        coverAlt: 'Soie Originale 喀麦隆杜阿拉真丝方巾与时尚太阳镜精选礼盒',
        clientLogoAlt: 'Soie Originale 官方高清极简徽标',
        clientName: 'Soie Originale',
        locationLabel: '喀麦隆杜阿拉',
        companyPresentation: {
          heading: '企业简介',
          paragraphs: [
            '位于喀麦隆杜阿拉的 Soie Originale 是该领域的代表性品牌之一，主打雅致完整的高端礼盒套装（整套 15,000 FCFA 起）。',
            '每套礼盒精心搭配真丝方巾、时尚太阳镜、精致胸针与定制祝福卡片，现支持通过 WhatsApp (+237) 655 69 51 31 直接订购，同时电商网站正在同步开发中。',
          ],
        },
        contextSection: {
          heading: '项目背景',
          paragraphs: [
            '在 Soie Originale 官方电商网站开发期间，品牌急需迅速提升 Google 与社交平台上的线上曝光度，并帮助企业管理者系统掌握数字营销与人工智能工具。',
          ],
        },
        missionSection: {
          heading: '我的职责：总裁 AI 私人培训师 & 联合 SEO 与社媒负责人',
          paragraphs: ['围绕品牌长期线上竞争力，从两大核心板块深入赋能：'],
          objectives: [
            '担任企业 CEO 的数字营销与人工智能（AI）私人培训师，提升决策效率与 AI 内容生产力。',
            '联合负责数字 SEO：已完成 Google 商家档案创建，并为开发中的电商网站规划搜索架构。',
            '联合运营 Instagram、TikTok 与 Facebook 官方主页，全面增强企业线上曝光与品牌存在感。',
          ],
        },
        actionsSection: {
          heading: '实施举措',
          items: [
            {
              title: 'CEO 一对一数字营销与 AI 实战培训',
              description: '定制高管私教课程，涵盖数字营销战略规划与生成式 AI 高效工作流落地。',
            },
            {
              title: '创建并上线 Google 商家档案',
              description: '开通 Soie Originale 官方 Google 商家档案，让客户能够在 Google 搜索中直接发现并信任品牌。',
            },
            {
              title: '联合运营 Instagram、TikTok 与 Facebook',
              description: '统筹 @soie_originale（Instagram）、@soie.originale（TikTok）及 Facebook 主页内容节奏与受众互动。',
            },
            {
              title: '电商官网上线前 SEO 架构布局',
              description: '在电商网站开发同步阶段提前设计类目与产品 SEO 结构，为正式上线蓄力。',
            },
          ],
        },
        resultsSection: {
          heading: '数字化布局与核心成效',
          summary: '高管 AI 赋能、Google 商家上线与三大社媒平台协同发力，帮助 Soie Originale 在电商官网发布前稳步扩大线上声量。',
          metrics: [
            {
              value: '3 大平台',
              label: '联合运营社媒矩阵',
              detail: 'Instagram、TikTok 与 Facebook 同步发力',
            },
            {
              value: '1 对 1 AI',
              label: '总裁专属培训',
              detail: '数字营销与人工智能实战私教指导',
            },
            {
              value: 'Google + 电商',
              label: '全链路布局',
              detail: 'Google 商家已上线 · 电商网站正在开发中',
            },
          ],
        },
        testimonialSection: {
          heading: '合作总结',
          quote:
            '将企业领导者 AI 培训、Google 商家曝光以及 Instagram、TikTok、Facebook 社媒运营结合，使 Soie Originale 这样的顶尖品牌在电商官网上线前就稳步建立起强大的线上影响力。',
          author: 'Yann Mbatchou · Soie Originale 合作项目',
          role: 'CEO 私人培训师 & 联合 SEO 与社媒负责人',
        },
        ctaSection: {
          heading: '希望为企业高层提供 AI 营销私教并全面提升社媒曝光？',
          description: '欢迎联系我，为您定制一对一数字营销与 AI 培训、Google SEO 与社媒运营方案。',
          primaryButton: '通过 WhatsApp 预约沟通',
          whatsappPrefill:
            '您好 Yann Mbatchou，我看到了您与 Soie Originale 的合作案例（高管 AI 培训、SEO 与社媒运营），希望探讨合作。',
        },
      },
    },
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
