import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { Name3DShowcase } from './components/Name3DShowcase';
import { ServiceMatrix } from './components/ServiceMatrix';
import { ShowreelAndCardSection } from './components/ShowreelAndCardSection';
import { WhiteYMLogo } from './components/WhiteYMLogo';
import { PROFILE, ServiceItem } from './data/portfolioData';
import { Language, TRANSLATIONS, ThemeMode } from './i18n/translations';

const LANG_ORDER: Language[] = ['fr', 'en', 'zh'];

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
    const titles: Record<Language, string> = {
      fr: 'Yann Mbatchou – Formateur Marketing Digital & IA, Expert Digital',
      en: 'Yann Mbatchou – Digital Marketing & AI Trainer, Digital Expert',
      zh: 'Yann Mbatchou – 数字营销与人工智能培训师 · 数字战略专家',
    };
    document.title = titles[lang];

    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    let ogUrlMeta = document.querySelector('meta[property="og:url"]') as HTMLMetaElement | null;
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.content = canonicalUrl;

    try {
      localStorage.setItem('ym_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const cycleLanguage = () => {
    const idx = LANG_ORDER.indexOf(lang);
    setLang(LANG_ORDER[(idx + 1) % LANG_ORDER.length]);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const navItems = [
    { href: '#services', label: t.nav.services },
    { href: '#experiences', label: t.nav.experiences },
    { href: '#showreel', label: t.nav.showreel },
    { href: '#methode', label: t.nav.method },
    { href: '#contact', label: t.nav.contact },
  ];

  const handleSelectServiceInMatrix = (service: ServiceItem) => {
    setSelectedServiceId(service.id);
  };

  const handleRequestQuote = (service: ServiceItem) => {
    setQuoteServiceTitle(service.title);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const marqueePhrase =
    t.servicesSection.services.map((s) => s.title).join(' · ') + ' · ';

  const whatsappDirectUrl = `${PROFILE.whatsappUrl}?text=${encodeURIComponent(
    t.hero.whatsappGreeting
  )}`;

  return (
    <div className="min-h-screen bg-[#F4F7FE] dark:bg-[#070D24] text-[#0F1D56] dark:text-[#F8FAFC] overflow-x-clip transition-colors duration-200">
      {/* Strict 3-Zone Top Bar Contract with Nearly Transparent Glass Effect */}
      <header className="fixed top-0 inset-x-0 z-40 border-b border-white/60 dark:border-white/15 bg-white/18 dark:bg-[#070D24]/35 backdrop-blur-md backdrop-saturate-150 shadow-[0_8px_32px_rgba(28,47,150,0.06)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.35)] ring-1 ring-inset ring-white/45 dark:ring-white/10 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-5">
          {/* Zone 1: Pure White YM Logo + Wordmark */}
          <a
            href="#top"
            className="inline-flex items-center gap-2 sm:gap-3 min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C2F96] dark:focus-visible:outline-[#60A5FA]"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#1C2F96]/90 shadow-xs shrink-0">
              <WhiteYMLogo size={26} />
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
                key={item.href}
                href={item.href}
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
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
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
        {/* Responsive Hero Split (Moderate-3D Animated Title + Frameless 3D Blue Name) */}
        <section className="relative pt-24 pb-12 sm:pb-14 lg:pt-28 lg:pb-20 bg-gradient-to-b from-[#FFFFFF] to-[#F4F7FE] dark:from-[#0A1333] dark:to-[#070D24] overflow-hidden transition-colors duration-200">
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
                  className="flex flex-wrap items-center gap-3 sm:gap-4"
                >
                  <a
                    href="#services"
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

        {/* Contact & Interactive Brief Builder */}
        <ContactSection
          preselectedServiceTitle={quoteServiceTitle}
          content={t.contactSection}
          services={t.servicesSection.services}
        />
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
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#1C2F96]/90 shadow-xs shrink-0">
                <WhiteYMLogo size={30} />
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
                href={PROFILE.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1C2F96] dark:hover:text-white transition-colors"
              >
                {PROFILE.websiteDisplay}
              </a>
              <a
                href={PROFILE.linkedinSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1C2F96] dark:hover:text-white transition-colors"
              >
                {t.footer.linkedin}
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
    </div>
  );
}
