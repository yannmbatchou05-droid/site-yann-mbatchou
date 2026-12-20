import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Globe, Menu, Moon, Sun, X } from 'lucide-react';
import {
  ChristmasCornerAccent,
  ChristmasHeaderGarland,
  ChristmasSnowfall,
  SantaGiftPopup,
} from './components/ChristmasDecorations';
import { BlogArticlePage } from './components/BlogArticlePage';
import { BlogHomeSection } from './components/BlogHomeSection';
import { BlogIndexPage } from './components/BlogIndexPage';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { Name3DShowcase } from './components/Name3DShowcase';
import { OngoingProjectsSection } from './components/OngoingProjectsSection';
import { ServiceMatrix } from './components/ServiceMatrix';
import { ShowreelAndCardSection } from './components/ShowreelAndCardSection';
import { WhiteYMLogo } from './components/WhiteYMLogo';
import { BLOG_POSTS, getBlogPostBySlug } from './data/blogData';
import { PROFILE, ServiceItem } from './data/portfolioData';
import { Language, TRANSLATIONS, ThemeMode } from './i18n/translations';

const LANG_ORDER: Language[] = ['fr', 'en', 'zh'];

const ROUTE_MAP: Record<
  string,
  {
    sectionId: string;
    titles: Record<Language, string>;
    descriptions: Record<Language, string>;
  }
> = {
  '/': {
    sectionId: 'top',
    titles: {
      fr: 'Yann Mbatchou – Formateur Marketing Digital & IA, Expert Digital',
      en: 'Yann Mbatchou – Digital Marketing & AI Trainer, Digital Expert',
      zh: 'Yann Mbatchou – 数字营销与人工智能培训师 · 数字战略专家',
    },
    descriptions: {
      fr: "Yann Mbatchou : Généraliste et Expert en Marketing Digital, Formateur en IA, Chef de projet digital au Cameroun et à l'international.",
      en: 'Yann Mbatchou: Digital Marketing Generalist & Expert, AI Trainer, and Digital Project Manager.',
      zh: 'Yann Mbatchou：数字营销全能专家、人工智能培训师与数字项目经理。',
    },
  },
  '/services': {
    sectionId: 'services',
    titles: {
      fr: 'Services – Yann Mbatchou | Expert Marketing Digital, IA & Chef de projet digital',
      en: 'Services – Yann Mbatchou | Digital Marketing, AI & Project Management',
      zh: '核心服务 – Yann Mbatchou | 数字营销与人工智能培训师',
    },
    descriptions: {
      fr: 'Découvrez les 9 services de Yann Mbatchou : stratégie digitale, publicité, branding, contenu, automatisation web, réseaux sociaux et gestion de projets digitaux.',
      en: 'Explore 9 digital growth services: strategy, paid ads, branding, content creation, web automation, and digital project management.',
      zh: '探索 Yann Mbatchou 的 9 项专业数字服务：数字战略、广告、品牌、内容、自动化与数字项目管理。',
    },
  },
  '/experiences': {
    sectionId: 'experiences',
    titles: {
      fr: 'Expériences LinkedIn – Yann Mbatchou | Formateur en Marketing Digital et IA',
      en: 'Experience – Yann Mbatchou | Digital Marketing & AI Trainer',
      zh: '职业经历 – Yann Mbatchou | 数字营销与 AI 实战经验',
    },
    descriptions: {
      fr: 'Parcours professionnel de Yann Mbatchou : formateur en marketing digital et IA, chef de projet digital, directeur artistique et stratège.',
      en: 'Professional journey of Yann Mbatchou in digital strategy, creative production, digital project delivery, and AI training.',
      zh: 'Yann Mbatchou 在数字战略、创意内容、项目管理与人工智能培训领域的职业履历。',
    },
  },
  '/showreel': {
    sectionId: 'showreel',
    titles: {
      fr: 'Showreel & Carte 3D – Yann Mbatchou | Branding & Motion Design',
      en: 'Showreel & 3D Card – Yann Mbatchou | Branding & Motion Design',
      zh: '作品展示与 3D 名片 – Yann Mbatchou',
    },
    descriptions: {
      fr: 'Découvrez la carte de visite interactive 3D et le showreel motion design de Yann Mbatchou, expert digital et branding.',
      en: "Explore Yann Mbatchou's interactive 3D business card and original motion design reel.",
      zh: '探索 Yann Mbatchou 的 3D 交互式数字名片与原创动态展示视频。',
    },
  },
  '/methode': {
    sectionId: 'methode',
    titles: {
      fr: 'Méthode – Yann Mbatchou | Stratégie, Identité & Automatisation IA',
      en: 'Methodology – Yann Mbatchou | Strategy, Brand & AI Automation',
      zh: '合作方法论 – Yann Mbatchou',
    },
    descriptions: {
      fr: 'Méthodologie en 3 étapes de Yann Mbatchou : diagnostic stratégique, contenu magnétique et déploiement automatisé par l’IA.',
      en: '3-step methodology by Yann Mbatchou: strategic diagnosis, bold branding, and AI-automated execution.',
      zh: '三步合作方法论：战略诊断、品牌内容打造与 AI 自动化落地。',
    },
  },
  '/projets': {
    sectionId: 'projets-en-cours',
    titles: {
      fr: 'Projets en cours – Yann Mbatchou | BY3 Digital, Cristalys Optic & Soie Originale',
      en: 'Ongoing Projects – Yann Mbatchou | BY3 Digital, Cristalys Optic & Soie Originale',
      zh: '进行中的项目 – Yann Mbatchou',
    },
    descriptions: {
      fr: 'Découvrez les projets digitaux, e-commerce, SEO et SEA actuellement en cours avec BY3 Digital, Cristalys Optic et Soie Originale.',
      en: 'Explore ongoing digital, e-commerce, SEO and SEA projects with BY3 Digital, Cristalys Optic and Soie Originale.',
      zh: '探索 Yann Mbatchou 与 BY3 Digital、Cristalys Optic 及 Soie Originale 正在同步推进的数字化项目。',
    },
  },
  '/blog': {
    sectionId: 'top',
    titles: {
      fr: 'Blog & Réalisations Clients – Yann Mbatchou | SEO & Marketing Digital',
      en: 'Blog & Case Studies – Yann Mbatchou | SEO & Digital Marketing',
      zh: '博客与项目案例 – Yann Mbatchou | SEO 与数字营销',
    },
    descriptions: {
      fr: 'Études de cas réelles et réalisations SEO de Yann Mbatchou pour référencer les entreprises accompagnées et valoriser des résultats chiffrés.',
      en: 'Verified SEO & web case studies by Yann Mbatchou showcasing client rankings and digital outcomes.',
      zh: 'Yann Mbatchou 的实战 SEO 与网站项目案例集，赋能合作企业搜索排名并呈现真实成果。',
    },
  },
  '/contact': {
    sectionId: 'contact',
    titles: {
      fr: 'Contact WhatsApp – Yann Mbatchou | Chef de projet digital & Formateur IA',
      en: 'Contact WhatsApp – Yann Mbatchou | Digital Project Manager & AI Trainer',
      zh: '联系合作 – Yann Mbatchou | WhatsApp 快速咨询',
    },
    descriptions: {
      fr: 'Contactez Yann Mbatchou directement sur WhatsApp pour vos projets digitaux, stratégies marketing ou formations en IA au Cameroun et à l’international.',
      en: 'Contact Yann Mbatchou directly on WhatsApp for digital projects, marketing consulting, or corporate AI training.',
      zh: '通过 WhatsApp 直接联系 Yann Mbatchou，开启您的数字项目或 AI 团队培训。',
    },
  },
};

function applyRouteSeoMeta(pathname: string, lang: Language) {
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  const canonicalUrl = `https://yannmbatchou.site${normalizedPath === '/' ? '/' : normalizedPath}`;

  let title = ROUTE_MAP['/'].titles[lang];
  let description = ROUTE_MAP['/'].descriptions[lang];
  let ogType = 'website';
  let ogImage =
    'https://yannmbatchou.site/assets/aistudio/WhatsApp_Image_2026-11-14_at_13.38.49_70069685.jpeg';

  if (normalizedPath.startsWith('/blog/')) {
    const slug = normalizedPath.slice('/blog/'.length);
    const post = getBlogPostBySlug(slug);
    if (post) {
      title = post.content[lang].seoTitle;
      description = post.content[lang].metaDescription;
      ogType = 'article';
      ogImage = `https://yannmbatchou.site${post.coverImage}`;
    } else {
      title = ROUTE_MAP['/blog'].titles[lang];
      description = ROUTE_MAP['/blog'].descriptions[lang];
    }
  } else if (ROUTE_MAP[normalizedPath]) {
    title = ROUTE_MAP[normalizedPath].titles[lang];
    description = ROUTE_MAP[normalizedPath].descriptions[lang];
  }

  document.title = title;

  const setMeta = (selector: string, attrName: string, attrVal: string, content: string) => {
    let el = document.querySelector(selector) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attrName, attrVal);
      document.head.appendChild(el);
    }
    el.content = content;
  };

  setMeta('meta[name="description"]', 'name', 'description', description);
  setMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
  setMeta('meta[property="og:title"]', 'property', 'og:title', title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMeta('meta[property="og:image"]', 'property', 'og:image', ogImage);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
  setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);

  let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.rel = 'canonical';
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.href = canonicalUrl;
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('ym_lang');
      if (saved === 'fr' || saved === 'en' || saved === 'zh') return saved;
    } catch {
      // ignore storage errors
    }
    return 'fr';
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('ym_theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore storage errors
    }
    return 'light';
  });

  const t = TRANSLATIONS[lang];
  const isDark = theme === 'dark';

  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(
    t.servicesSection.services[0].id
  );
  const [quoteServiceTitle, setQuoteServiceTitle] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [santaTriggerKey, setSantaTriggerKey] = useState(0);
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return window.location.pathname.replace(/\/+$/, '') || '/';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('ym_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [isDark, theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    applyRouteSeoMeta(currentPath, lang);

    try {
      localStorage.setItem('ym_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang, currentPath]);

  useEffect(() => {
    const scrollToPath = (pathname: string, smooth: boolean) => {
      const normalized = pathname.replace(/\/+$/, '') || '/';
      setCurrentPath(normalized);
      if (normalized === '/blog' || normalized.startsWith('/blog/')) {
        window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
      } else {
        const route = ROUTE_MAP[normalized];
        if (route && route.sectionId !== 'top') {
          const el = document.getElementById(route.sectionId);
          if (el) {
            el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
          }
        } else if (normalized === '/') {
          window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
        }
      }
      applyRouteSeoMeta(normalized, lang);
    };

    const timer =
      window.location.pathname !== '/'
        ? window.setTimeout(() => scrollToPath(window.location.pathname, false), 120)
        : null;

    const onPopState = () => scrollToPath(window.location.pathname, true);
    window.addEventListener('popstate', onPopState);
    return () => {
      if (timer !== null) window.clearTimeout(timer);
      window.removeEventListener('popstate', onPopState);
    };
  }, [lang]);

  const cycleLanguage = () => {
    const idx = LANG_ORDER.indexOf(lang);
    setLang(LANG_ORDER[(idx + 1) % LANG_ORDER.length]);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const navigateToPage = (
    path: string,
    sectionId: string,
    e?: React.MouseEvent<HTMLAnchorElement>
  ) => {
    if (e) e.preventDefault();
    const normalized = path.replace(/\/+$/, '') || '/';
    if (window.location.pathname !== normalized) {
      window.history.pushState(null, '', normalized);
    }
    setCurrentPath(normalized);
    applyRouteSeoMeta(normalized, lang);
    setSantaTriggerKey((k) => k + 1);

    const isBlogView = normalized === '/blog' || normalized.startsWith('/blog/');
    if (isBlogView || sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 40);
    }
    setMobileMenuOpen(false);
  };

  const navItems = [
    { path: '/services', sectionId: 'services', label: t.nav.services },
    { path: '/experiences', sectionId: 'experiences', label: t.nav.experiences },
    { path: '/showreel', sectionId: 'showreel', label: t.nav.showreel },
    { path: '/blog', sectionId: 'top', label: t.nav.blog },
    { path: '/contact', sectionId: 'contact', label: t.nav.contact },
  ];

  const handleSelectServiceInMatrix = (service: ServiceItem) => {
    setSelectedServiceId(service.id);
  };

  const handleRequestQuote = (service: ServiceItem) => {
    setQuoteServiceTitle(service.title);
    navigateToPage('/contact', 'contact');
  };

  const marqueePhrase =
    t.servicesSection.services.map((s) => s.title).join(' · ') + ' · ';

  const whatsappDirectUrl = `${PROFILE.whatsappUrl}?text=${encodeURIComponent(
    t.hero.whatsappGreeting
  )}`;

  const isBlogIndex = currentPath === '/blog';
  const activeArticleSlug = currentPath.startsWith('/blog/')
    ? currentPath.slice('/blog/'.length)
    : null;
  const activeArticle = activeArticleSlug ? getBlogPostBySlug(activeArticleSlug) : undefined;
  const fallbackBlogPost = BLOG_POSTS[0];

  return (
    <div className="min-h-screen bg-[#F4F7FE] dark:bg-[#070D24] text-[#0F1D56] dark:text-[#F8FAFC] overflow-x-clip transition-colors duration-200">
      {/* Subtle Festive Christmas Snowfall Overlay */}
      <ChristmasSnowfall isDark={isDark} />

      {/* Strict 3-Zone Top Bar Contract with Nearly Transparent Glass Effect */}
      <header className="fixed top-0 inset-x-0 z-40 border-b border-white/60 dark:border-white/15 bg-white/18 dark:bg-[#070D24]/35 backdrop-blur-md backdrop-saturate-150 shadow-[0_8px_32px_rgba(28,47,150,0.06)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.35)] ring-1 ring-inset ring-white/45 dark:ring-white/10 transition-colors duration-200">
        <ChristmasHeaderGarland />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-5">
          {/* Zone 1: Pure White YM Logo + Wordmark */}
          <a
            href="/"
            onClick={(e) => navigateToPage('/', 'top', e)}
            className="inline-flex items-center gap-2 sm:gap-3 min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C2F96] dark:focus-visible:outline-[#60A5FA]"
          >
            <span className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#1C2F96]/90 shadow-xs shrink-0 overflow-visible">
              <WhiteYMLogo size={32} withSantaHat />
            </span>
            <span className="font-display text-sm sm:text-lg font-bold tracking-tight text-[#0F1D56] dark:text-white truncate">
              {PROFILE.fullName}
            </span>
          </a>

          {/* Zone 2: 5 concise single-line text nav links (Desktop) */}
          <nav
            aria-label="Navigation principale"
            className="hidden lg:flex items-center gap-6 xl:gap-7 text-sm font-medium text-[#0F1D56]/85 dark:text-blue-100/90 shrink-0"
          >
            {navItems.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => navigateToPage(item.path, item.sectionId, e)}
                className="hover:text-[#2548E8] dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Compact Lang/Theme controls + Primary CTA + Top-Right Blue & White Mobile Menu Trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Desktop Language Switcher (FR / EN / 中文) */}
            <div
              className="hidden sm:inline-flex items-center rounded-xl bg-white/75 dark:bg-[#0D1638]/80 border border-[#DCE5F7] dark:border-[#1E2E68] p-0.5 text-[11px] font-bold"
              role="group"
              aria-label={t.nav.languageLabel}
            >
              {LANG_ORDER.map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={`px-2 py-1 rounded-lg transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1C2F96] text-white'
                        : 'text-[#334155] dark:text-[#CBD5E1] hover:text-[#0F1D56] dark:hover:text-white'
                    }`}
                  >
                    {TRANSLATIONS[code].langLabel}
                  </button>
                );
              })}
            </div>

            {/* Mobile compact Language cycle button */}
            <button
              type="button"
              onClick={cycleLanguage}
              aria-label={`${t.nav.languageLabel}: ${t.langName}`}
              className="sm:hidden inline-flex items-center gap-1 px-2.5 h-9 rounded-xl bg-white/80 dark:bg-[#0D1638]/85 border border-[#DCE5F7] dark:border-[#1E2E68] text-[#0F1D56] dark:text-white text-[11px] font-bold transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#2548E8] dark:text-[#60A5FA]" aria-hidden="true" />
              <span>{t.langLabel}</span>
            </button>

            {/* Light / Dark Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? t.nav.switchToLight : t.nav.switchToDark}
              title={isDark ? t.nav.switchToLight : t.nav.switchToDark}
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/80 dark:bg-[#0D1638]/85 border border-[#DCE5F7] dark:border-[#1E2E68] text-[#0F1D56] dark:text-[#FACC15] hover:border-[#2548E8] transition-colors cursor-pointer"
            >
              {isDark ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center px-3.5 py-2 rounded-xl bg-[#1C2F96]/90 hover:bg-[#1C2F96] dark:bg-[#2548E8] dark:hover:bg-[#1D35A8] text-white text-xs font-bold transition-colors whitespace-nowrap shadow-xs"
            >
              {t.nav.workTogether}
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#1C2F96] text-white hover:bg-[#2548E8] border border-white/30 transition-colors cursor-pointer shadow-xs"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu anchored at Top-Right (Blue & White Brand Charter) */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden absolute right-4 sm:right-6 top-[calc(100%+0.5rem)] w-64 max-w-[calc(100vw-2rem)] rounded-2xl bg-[#1C2F96]/95 backdrop-blur-xl text-white border border-white/25 shadow-2xl p-3"
            >
              <nav aria-label="Menu de navigation mobile" className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => navigateToPage(item.path, item.sectionId, e)}
                    className="px-3.5 py-2.5 rounded-xl text-sm font-medium text-white/95 hover:text-white hover:bg-white/12 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              {/* Language & Theme Controls inside Mobile Menu */}
              <div className="mt-2.5 pt-2.5 border-t border-white/20 space-y-2.5">
                <div className="flex items-center justify-between gap-2 px-1">
                  <span className="text-[11px] font-medium text-blue-100">
                    {t.nav.languageLabel}
                  </span>
                  <div className="inline-flex rounded-lg bg-white/12 p-0.5 text-[11px] font-bold">
                    {LANG_ORDER.map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setLang(code)}
                        className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                          lang === code
                            ? 'bg-white text-[#1C2F96]'
                            : 'text-blue-100 hover:text-white'
                        }`}
                      >
                        {TRANSLATIONS[code].langLabel}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={toggleTheme}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-medium text-white transition-colors cursor-pointer"
                >
                  <span>{isDark ? t.nav.lightMode : t.nav.darkMode}</span>
                  {isDark ? (
                    <Sun className="w-4 h-4 text-[#FACC15]" aria-hidden="true" />
                  ) : (
                    <Moon className="w-4 h-4 text-blue-100" aria-hidden="true" />
                  )}
                </button>

                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center w-full px-4 py-2.5 rounded-xl bg-white text-[#1C2F96] hover:bg-blue-50 text-xs font-bold transition-colors text-center shadow-xs"
                >
                  {t.nav.workTogether}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="top">
        {activeArticleSlug ? (
          <BlogArticlePage
            post={activeArticle ?? fallbackBlogPost}
            lang={lang}
            content={t.blogSection}
            onOpenBlogIndex={(e) => navigateToPage('/blog', 'top', e)}
            onOpenArticle={(slug, e) => navigateToPage(`/blog/${slug}`, 'top', e)}
            onExploreServices={(e) => navigateToPage('/services', 'services', e)}
          />
        ) : isBlogIndex ? (
          <BlogIndexPage
            lang={lang}
            content={t.blogSection}
            onBackHome={(e) => navigateToPage('/', 'top', e)}
            onOpenArticle={(slug, e) => navigateToPage(`/blog/${slug}`, 'top', e)}
          />
        ) : (
          <>
            {/* Responsive Hero Split (Moderate-3D Animated Title + Frameless 3D Blue Name) */}
            <section className="relative pt-24 pb-12 sm:pb-14 lg:pt-28 lg:pb-20 bg-gradient-to-b from-[#FFFFFF] to-[#F4F7FE] dark:from-[#0A1333] dark:to-[#070D24] overflow-hidden transition-colors duration-200">
              <ChristmasCornerAccent />
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Simple Responsive Moderate-3D Typography */}
              <div className="lg:col-span-6 flex flex-col justify-center py-2 sm:py-4">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="text-xs sm:text-sm md:text-base font-semibold text-[#2548E8] dark:text-[#60A5FA] mb-3 sm:mb-4"
                >
                  {t.hero.kicker}
                </motion.p>

                <motion.h1
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.48,
                    delay: 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="text-[1.95rem] sm:text-[2.85rem] lg:text-[3.55rem] font-bold tracking-tight text-[#0F1D56] dark:text-white leading-[1.1] sm:leading-[1.06] [text-wrap:balance] [text-shadow:0_1px_0_#CBD5F5,0_2px_0_#B4C6F2,0_3px_0_#9AB2EE,0_10px_22px_rgba(28,47,150,0.14)] dark:[text-shadow:0_2px_0_#1E3A8A,0_4px_0_#172554,0_12px_26px_rgba(37,99,235,0.28)] mb-5 sm:mb-6"
                >
                  {t.hero.rolePrimary} &amp; {t.hero.roleSecondary}.
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.14,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1] leading-relaxed max-w-xl mb-7 sm:mb-8"
                >
                  {t.hero.description}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.38,
                    delay: 0.2,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex flex-col items-start gap-3"
                >
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                    <a
                      href="/services"
                      onClick={(e) => navigateToPage('/services', 'services', e)}
                      className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-[#2548E8] hover:bg-[#1D35A8] text-white text-sm font-semibold transition-colors max-w-full shadow-sm"
                    >
                      <span>{t.hero.ctaServices}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>

                    <a
                      href={PROFILE.linkedinSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-[#0F1D56] dark:text-white hover:text-[#2548E8] dark:hover:text-[#60A5FA] transition-colors max-w-full"
                    >
                      <span>{t.hero.ctaLinkedIn}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pl-0.5 text-sm font-semibold">
                    <a
                      href="#projets-en-cours"
                      onClick={(e) => navigateToPage('/projets', 'projets-en-cours', e)}
                      className="inline-flex items-center gap-1.5 text-[#2548E8] dark:text-[#60A5FA] hover:underline underline-offset-4 transition-colors"
                    >
                      <span>{t.hero.ctaOngoingProjects}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                    <span aria-hidden="true" className="text-[#94A3B8]">
                      ·
                    </span>
                    <a
                      href="/blog"
                      onClick={(e) => navigateToPage('/blog', 'top', e)}
                      className="inline-flex items-center gap-1.5 text-[#0F1D56] dark:text-[#CBD5E1] hover:text-[#2548E8] dark:hover:text-white hover:underline underline-offset-4 transition-colors"
                    >
                      <span>{t.hero.ctaBlog}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </motion.div>
              </div>

              {/* Right Column: Frameless 3D Blue Name Blending into Background */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6"
              >
                <Name3DShowcase isDark={isDark} ariaLabel={t.hero.name3DAria} />
              </motion.div>
            </div>

            {/* Full-Width 4-Column Key Metrics Strip Below Hero Split */}
            <div className="mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-[#DCE5F7] dark:border-[#1E2E68] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {t.metrics.map((metric, idx) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.32,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#2548E8] dark:text-[#60A5FA]">
                    {metric.value}
                  </p>
                  <p className="text-sm font-bold text-[#0F1D56] dark:text-white mt-1">
                    {metric.label}
                  </p>
                  <p className="text-xs text-[#475569] dark:text-[#94A3B8] mt-1">
                    {metric.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Illuminated Royal Blue Marquee Ribbon Divider */}
        <div
          className="border-y border-[#2548E8]/20 dark:border-[#3B82F6]/30 bg-[#1C2F96] dark:bg-[#111E59] py-3.5 overflow-hidden select-none"
          aria-hidden="true"
        >
          <div className="animate-marquee text-xs font-semibold tracking-wider text-blue-100 uppercase">
            <span className="pr-4">{marqueePhrase}</span>
            <span className="pr-4">{marqueePhrase}</span>
          </div>
        </div>

        {/* 9 Services Interactive Matrix */}
        <ServiceMatrix
          selectedServiceId={selectedServiceId}
          onSelectService={handleSelectServiceInMatrix}
          onRequestServiceQuote={handleRequestQuote}
          content={t.servicesSection}
        />

        {/* LinkedIn Professional Experiences */}
        <ExperienceSection content={t.experienceSection} />

        {/* Interactive 3D Business Card + Motion Reel + Methodology */}
        <ShowreelAndCardSection
          showreel={t.showreelSection}
          method={t.methodSection}
          heroRoles={{
            rolePrimary: t.hero.rolePrimary,
            roleSecondary: t.hero.roleSecondary,
          }}
          services={t.servicesSection.services}
        />

        {/* Ongoing Projects (BY3 Digital, Cristalys Optic, Soie Originale) */}
        <OngoingProjectsSection content={t.ongoingProjectsSection} />

        {/* Latest 3 Blog & Achievements Case Studies */}
        <BlogHomeSection
          lang={lang}
          content={t.blogSection}
          onOpenBlogIndex={(e) => navigateToPage('/blog', 'top', e)}
          onOpenArticle={(slug, e) => navigateToPage(`/blog/${slug}`, 'top', e)}
        />

        {/* Contact & Interactive Brief Builder */}
        <ContactSection
          preselectedServiceTitle={quoteServiceTitle}
          content={t.contactSection}
          services={t.servicesSection.services}
        />
          </>
        )}
      </main>

      {/* Nearly Transparent Frosted Glass Footer with Pure White YM Logo */}
      <div className="relative overflow-hidden bg-[#F4F7FE] dark:bg-[#070D24] transition-colors duration-200">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/4 w-80 h-80 rounded-full bg-[#2548E8]/12 dark:bg-[#2548E8]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 right-1/4 w-80 h-80 rounded-full bg-[#60A5FA]/15 dark:bg-[#3B82F6]/20 blur-3xl"
        />
        <footer className="relative border-t border-white/65 dark:border-white/15 bg-white/20 dark:bg-[#0D1638]/40 backdrop-blur-md backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] text-[#0F1D56] dark:text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#1C2F96]/90 shadow-xs shrink-0 overflow-visible">
                <WhiteYMLogo size={34} withSantaHat />
              </span>
              <div>
                <p className="font-display text-sm font-bold text-[#0F1D56] dark:text-white">
                  {PROFILE.fullName}
                </p>
                <p className="text-xs text-[#475569] dark:text-[#CBD5E1]">
                  {t.hero.rolePrimary} · {t.hero.roleSecondary}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 sm:gap-6 text-xs text-[#334155] dark:text-[#CBD5E1]">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1C2F96] dark:hover:text-white transition-colors font-mono-tabular"
              >
                {PROFILE.whatsappDisplay}
              </a>
              <a
                href="https://yannmbatchou.site/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] text-[#0F1D56]/25 dark:text-white/20 hover:text-[#0F1D56]/55 dark:hover:text-white/50 transition-colors"
              >
                Réalisations et SEO par Yann Mbatchou
              </a>
              <a
                href={PROFILE.linkedinSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1C2F96] dark:hover:text-white transition-colors"
              >
                {t.footer.linkedin}
              </a>
              <a
                href="/blog"
                onClick={(e) => navigateToPage('/blog', 'top', e)}
                className="hover:text-[#1C2F96] dark:hover:text-white transition-colors"
              >
                {t.nav.blog}
              </a>
              <span>
                © {new Date().getFullYear()} {PROFILE.fullName}
              </span>
            </div>
          </div>
        </footer>
      </div>

      {/* Animated Floating WhatsApp Button + Localized "Travaillons ensemble" */}
      <FloatingWhatsAppButton
        label={t.nav.workTogether}
        greetingText={t.hero.whatsappGreeting}
      />

      {/* Spring-animated Santa Claus with gifts on page navigation */}
      <SantaGiftPopup triggerKey={santaTriggerKey} />
    </div>
  );
}
