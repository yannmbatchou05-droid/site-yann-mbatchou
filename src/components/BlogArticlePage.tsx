import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  ExternalLink,
  Globe,
  MapPin,
  MessageCircle,
  Quote,
  Share2,
} from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '../data/blogData';
import { PROFILE } from '../data/portfolioData';
import { Language, TranslationBundle } from '../i18n/translations';

interface BlogArticlePageProps {
  post: BlogPost;
  lang: Language;
  content: TranslationBundle['blogSection'];
  onOpenBlogIndex: (e?: React.MouseEvent<HTMLAnchorElement>) => void;
  onOpenArticle: (slug: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
  onExploreServices: (e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const BlogArticlePage: React.FC<BlogArticlePageProps> = ({
  post,
  lang,
  content,
  onOpenBlogIndex,
  onOpenArticle,
  onExploreServices,
}) => {
  const loc = post.content[lang];
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [galleryFailed, setGalleryFailed] = useState<Record<string, boolean>>({});

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);
  const whatsappHref = `${PROFILE.whatsappUrl}?text=${encodeURIComponent(
    loc.ctaSection.whatsappPrefill
  )}`;

  const websiteStatus = post.websiteStatusLabel ? post.websiteStatusLabel[lang] : null;

  return (
    <article className="pt-24 pb-20 sm:pt-28 sm:pb-24 min-h-screen bg-[#F4F7FE] dark:bg-[#070D24] transition-colors duration-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb Navigation */}
        <nav
          aria-label="Fil d'Ariane"
          className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]"
        >
          <a
            href="/blog"
            onClick={onOpenBlogIndex}
            className="inline-flex items-center gap-1.5 font-semibold text-[#2548E8] dark:text-[#60A5FA] hover:underline underline-offset-4"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{content.backToBlog}</span>
          </a>
          <span aria-hidden="true">/</span>
          <span>{loc.categoryLabel}</span>
          <span aria-hidden="true">/</span>
          <span className="truncate max-w-xs">{loc.clientName}</span>
        </nav>

        {/* Article Header with Luminous Undistorted HD Client Logo */}
        <header className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-5">
            <div className="w-24 h-20 sm:w-28 sm:h-24 rounded-2xl bg-white border border-[#DCE5F7] p-2.5 flex items-center justify-center shrink-0 shadow-xs">
              <img
                src={post.clientLogo}
                alt={loc.clientLogoAlt}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-full object-contain"
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#64748B] dark:text-[#94A3B8] mb-2">
                <span className="font-semibold text-[#2548E8] dark:text-[#60A5FA]">
                  {loc.categoryLabel}
                </span>
                <span aria-hidden="true">·</span>
                <time dateTime={post.publishedAt}>{post.publishedDisplay[lang]}</time>
                <span aria-hidden="true">·</span>
                <span>{loc.readTime}</span>
              </div>
              <p className="text-sm font-bold text-[#0F1D56] dark:text-white break-words">
                {loc.clientName}
              </p>
              {post.mapsUrl ? (
                <a
                  href={post.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#2548E8] dark:text-[#60A5FA] hover:underline break-words"
                >
                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{loc.locationLabel}</span>
                </a>
              ) : (
                <p className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                  {loc.locationLabel}
                </p>
              )}
            </div>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0F1D56] dark:text-white leading-tight [text-wrap:balance] break-words">
            {loc.title}
          </h1>

          <p className="text-base text-[#475569] dark:text-[#CBD5E1] leading-relaxed mt-4 break-words">
            {loc.excerpt}
          </p>
        </header>

        {/* Client Assets Strip (Website / Status, Google Business Profile, Maps Location & Client WhatsApp) */}
        {(post.websiteUrl ||
          websiteStatus ||
          post.googleBusinessUrl ||
          post.mapsUrl ||
          post.companyWhatsappUrl) && (
          <div className="mb-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {post.websiteUrl ? (
              <a
                href={post.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-0 rounded-xl bg-white dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68] p-4 hover:border-[#2548E8] transition-colors flex flex-col justify-between gap-1.5"
              >
                <span className="text-xs text-[#64748B] dark:text-[#94A3B8] flex items-center gap-1.5">
                  <Globe
                    className="w-3.5 h-3.5 shrink-0 text-[#2548E8] dark:text-[#60A5FA]"
                    aria-hidden="true"
                  />
                  <span className="truncate">{content.websiteCreatedLabel}</span>
                </span>
                <span className="text-sm font-bold text-[#0F1D56] dark:text-white inline-flex items-center gap-1 min-w-0">
                  <span className="truncate">{post.websiteDisplay || post.websiteUrl}</span>
                  <ExternalLink
                    className="w-3.5 h-3.5 shrink-0 text-[#2548E8] dark:text-[#60A5FA]"
                    aria-hidden="true"
                  />
                </span>
              </a>
            ) : websiteStatus ? (
              <div className="min-w-0 rounded-xl bg-white dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68] p-4 flex flex-col justify-between gap-1.5">
                <span className="text-xs text-[#64748B] dark:text-[#94A3B8] flex items-center gap-1.5">
                  <Clock
                    className="w-3.5 h-3.5 shrink-0 text-[#2548E8] dark:text-[#60A5FA]"
                    aria-hidden="true"
                  />
                  <span className="truncate">{content.websiteStatusHeading}</span>
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#0F1D56] dark:text-white break-words">
                  {websiteStatus}
                </span>
              </div>
            ) : null}

            {post.googleBusinessUrl && (
              <a
                href={post.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-0 rounded-xl bg-white dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68] p-4 hover:border-[#2548E8] transition-colors flex flex-col justify-between gap-1.5"
              >
                <span className="text-xs text-[#64748B] dark:text-[#94A3B8] flex items-center gap-1.5">
                  <MapPin
                    className="w-3.5 h-3.5 shrink-0 text-[#2548E8] dark:text-[#60A5FA]"
                    aria-hidden="true"
                  />
                  <span className="truncate">{content.googleBusinessLabel}</span>
                </span>
                <span className="text-sm font-bold text-[#0F1D56] dark:text-white inline-flex items-center gap-1">
                  <span>Google Business</span>
                  <ExternalLink
                    className="w-3.5 h-3.5 shrink-0 text-[#2548E8] dark:text-[#60A5FA]"
                    aria-hidden="true"
                  />
                </span>
              </a>
            )}

            <div className="min-w-0 rounded-xl bg-white dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68] p-4 flex flex-col justify-between gap-1.5">
              <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                {content.locationLabel}
              </span>
              {post.mapsUrl ? (
                <a
                  href={post.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs sm:text-sm font-bold text-[#2548E8] dark:text-[#60A5FA] hover:underline inline-flex items-start gap-1.5 break-words"
                >
                  <span className="break-words">{loc.locationLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="text-xs sm:text-sm font-semibold text-[#0F1D56] dark:text-white break-words">
                  {loc.locationLabel}
                </span>
              )}
            </div>

            {post.companyWhatsappUrl && (
              <a
                href={post.companyWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-0 rounded-xl bg-white dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68] p-4 hover:border-[#25D366] transition-colors flex flex-col justify-between gap-1.5"
              >
                <span className="text-xs text-[#64748B] dark:text-[#94A3B8] flex items-center gap-1.5">
                  <MessageCircle
                    className="w-3.5 h-3.5 shrink-0 text-[#16A34A] dark:text-[#4ADE80]"
                    aria-hidden="true"
                  />
                  <span className="truncate">{content.companyWhatsappLabel}</span>
                </span>
                <span className="text-sm font-bold text-[#0F1D56] dark:text-white inline-flex items-center gap-1.5 font-mono-tabular">
                  <span className="truncate">
                    {post.companyWhatsappDisplay || post.companyWhatsappUrl}
                  </span>
                  <ExternalLink
                    className="w-3.5 h-3.5 shrink-0 text-[#16A34A] dark:text-[#4ADE80]"
                    aria-hidden="true"
                  />
                </span>
              </a>
            )}
          </div>
        )}

        {/* Co-managed Social Media Strip (for Soie Originale) */}
        {post.socialLinks && post.socialLinks.length > 0 && (
          <div className="mb-8 rounded-xl bg-white dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68] p-4 sm:p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#64748B] dark:text-[#94A3B8] mb-3">
              <Share2 className="w-3.5 h-3.5 text-[#2548E8] dark:text-[#60A5FA]" aria-hidden="true" />
              <span>{content.socialLinksLabel}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {post.socialLinks.map((soc) => (
                <a
                  key={soc.url}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-0 rounded-lg bg-[#F4F7FE] dark:bg-[#111D4A] border border-[#DCE5F7] dark:border-[#24377A] px-3.5 py-2.5 hover:border-[#2548E8] transition-colors flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-[#2548E8] dark:text-[#60A5FA]">
                      {soc.platform}
                    </p>
                    <p className="text-xs font-bold text-[#0F1D56] dark:text-white truncate">
                      {soc.label}
                    </p>
                  </div>
                  <ExternalLink
                    className="w-3.5 h-3.5 shrink-0 text-[#2548E8] dark:text-[#60A5FA]"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Featured Cover Photo */}
        <figure className="mt-4 mb-10 rounded-2xl overflow-hidden bg-white dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68]">
          {heroImgFailed ? (
            <div className="h-64 flex items-center justify-center bg-gradient-to-br from-[#1C2F96] to-[#0F1D56] text-white p-6">
              <span className="text-sm font-semibold text-center">{loc.coverAlt}</span>
            </div>
          ) : (
            <img
              src={post.coverImage}
              alt={loc.coverAlt}
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="w-full max-h-[520px] object-cover object-top"
            />
          )}
          <figcaption className="px-5 py-3 text-xs text-[#475569] dark:text-[#CBD5E1] border-t border-[#E6EEFA] dark:border-[#1E2E68] break-words">
            {loc.coverAlt}
          </figcaption>
        </figure>

        {/* Structured Article Body (7 H2 Sections) */}
        <div className="space-y-8">
          {/* 1. Présentation de l'entreprise */}
          <section className="rounded-2xl bg-white dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68] p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F1D56] dark:text-white mb-4 break-words">
              {loc.companyPresentation.heading}
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-[#334155] dark:text-[#CBD5E1] leading-relaxed break-words">
              {loc.companyPresentation.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>

          {/* 2. Contexte */}
          <section className="rounded-2xl bg-white dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68] p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F1D56] dark:text-white mb-4 break-words">
              {loc.contextSection.heading}
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-[#334155] dark:text-[#CBD5E1] leading-relaxed break-words">
              {loc.contextSection.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>

          {/* 3. Ma mission (Framing fixed cleanly with inner cards & overflow-wrap) */}
          <section className="rounded-2xl bg-white dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68] p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F1D56] dark:text-white mb-4 break-words">
              {loc.missionSection.heading}
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-[#334155] dark:text-[#CBD5E1] leading-relaxed mb-5 break-words">
              {loc.missionSection.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="space-y-3 text-sm sm:text-base text-[#0F1D56] dark:text-[#F8FAFC]">
              {loc.missionSection.objectives.map((obj, idx) => (
                <li
                  key={obj}
                  className="rounded-xl bg-[#F4F7FE] dark:bg-[#111D4A] border border-[#DCE5F7] dark:border-[#24377A] px-4 py-3.5 flex items-start gap-3 min-w-0"
                >
                  <span className="font-mono-tabular text-xs font-bold text-[#2548E8] dark:text-[#60A5FA] shrink-0 pt-0.5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="min-w-0 flex-1 leading-relaxed break-words [overflow-wrap:anywhere]">
                    {obj}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* 4. Actions déployées + Galerie authentique */}
          <section className="rounded-2xl bg-white dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68] p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F1D56] dark:text-white mb-5 break-words">
              {loc.actionsSection.heading}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              {loc.actionsSection.items.map((item, idx) => (
                <div
                  key={item.title}
                  className="min-w-0 flex flex-col justify-start rounded-xl bg-[#F4F7FE] dark:bg-[#111D4A] border border-[#DCE5F7] dark:border-[#24377A] p-5 sm:p-6"
                >
                  <p className="font-mono-tabular text-xs font-bold text-[#2548E8] dark:text-[#60A5FA] mb-2">
                    {String(idx + 1).padStart(2, '0')}
                  </p>
                  <h3 className="text-base font-bold text-[#0F1D56] dark:text-white mb-2 leading-snug break-words">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed break-words [overflow-wrap:anywhere]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {post.gallery && post.gallery.length > 0 && (
              <div className="mt-8 pt-6 border-t border-[#E6EEFA] dark:border-[#1E2E68]">
                <h3 className="text-base font-bold text-[#0F1D56] dark:text-white mb-4">
                  {content.galleryHeading}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {post.gallery.map((img) => {
                    const failed = !!galleryFailed[img.src];
                    return (
                      <figure
                        key={img.src}
                        className="min-w-0 rounded-xl overflow-hidden bg-[#F4F7FE] dark:bg-[#111D4A] border border-[#DCE5F7] dark:border-[#24377A]"
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden bg-[#DCE5F7] dark:bg-[#13204F]">
                          {failed ? (
                            <div className="w-full h-full flex items-center justify-center p-4 text-center bg-[#1C2F96] text-white text-xs">
                              {img.caption}
                            </div>
                          ) : (
                            <img
                              src={img.src}
                              alt={img.alt}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              onError={() =>
                                setGalleryFailed((prev) => ({ ...prev, [img.src]: true }))
                              }
                              className="w-full h-full object-cover object-top"
                            />
                          )}
                        </div>
                        <figcaption className="p-3.5 min-w-0">
                          <p className="text-xs font-bold text-[#0F1D56] dark:text-white break-words">
                            {img.caption}
                          </p>
                          <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5 break-words">
                            {img.context}
                          </p>
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              </div>
            )}
          </section>

          {/* 5. Résultats chiffrés */}
          <section className="rounded-2xl bg-white dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68] p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F1D56] dark:text-white mb-3 break-words">
              {loc.resultsSection.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1] mb-6 leading-relaxed break-words">
              {loc.resultsSection.summary}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
              {loc.resultsSection.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="min-w-0 flex flex-col justify-between rounded-xl bg-[#EAF0FF] dark:bg-[#111D4A] border border-[#DCE5F7] dark:border-[#24377A] p-5 sm:p-6"
                >
                  <div>
                    <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#2548E8] dark:text-[#60A5FA] break-words">
                      {metric.value}
                    </p>
                    <p className="text-sm font-bold text-[#0F1D56] dark:text-white mt-2 break-words">
                      {metric.label}
                    </p>
                  </div>
                  <p className="text-xs text-[#475569] dark:text-[#CBD5E1] mt-2 leading-relaxed break-words">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 6. Témoignage */}
          <section className="rounded-2xl bg-white dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68] p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F1D56] dark:text-white mb-4 break-words">
              {loc.testimonialSection.heading}
            </h2>
            <blockquote className="rounded-xl bg-[#F4F7FE] dark:bg-[#111D4A] border border-[#DCE5F7] dark:border-[#24377A] p-5 sm:p-6">
              <Quote className="w-5 h-5 text-[#2548E8] dark:text-[#60A5FA] mb-3" aria-hidden="true" />
              <p className="text-sm sm:text-base text-[#0F1D56] dark:text-white leading-relaxed italic break-words">
                « {loc.testimonialSection.quote} »
              </p>
              <footer className="mt-4 pt-3 border-t border-[#DCE5F7] dark:border-[#24377A] text-xs break-words">
                <span className="font-bold text-[#0F1D56] dark:text-white">
                  {loc.testimonialSection.author}
                </span>
                <span className="mx-2 text-[#64748B]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#475569] dark:text-[#CBD5E1]">
                  {loc.testimonialSection.role}
                </span>
              </footer>
            </blockquote>
          </section>

          {/* 7. Appel à l'action */}
          <section className="rounded-2xl bg-gradient-to-br from-[#2846D6] via-[#1E35A8] to-[#162780] text-white p-6 sm:p-8 shadow-lg">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 [text-wrap:balance] break-words">
              {loc.ctaSection.heading}
            </h2>
            <p className="text-sm sm:text-base text-blue-100 leading-relaxed mb-6 max-w-2xl break-words">
              {loc.ctaSection.description}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-[#052E16] text-sm font-bold transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{loc.ctaSection.primaryButton}</span>
              </a>

              <a
                href="/services"
                onClick={onExploreServices}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/12 hover:bg-white/20 border border-white/25 text-white text-sm font-semibold transition-colors"
              >
                <span>{content.exploreServicesButton}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </section>
        </div>

        {/* Related Posts Navigation */}
        {relatedPosts.length > 0 && (
          <section className="mt-14 pt-10 border-t border-[#DCE5F7] dark:border-[#1E2E68]">
            <h2 className="text-lg sm:text-xl font-bold text-[#0F1D56] dark:text-white mb-5">
              {content.otherArticlesHeading}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {relatedPosts.map((rel) => {
                const relLoc = rel.content[lang];
                return (
                  <a
                    key={rel.slug}
                    href={`/blog/${rel.slug}`}
                    onClick={(e) => onOpenArticle(rel.slug, e)}
                    className="min-w-0 rounded-xl bg-white dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68] p-5 hover:border-[#2548E8] transition-colors flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-14 h-11 rounded-lg bg-white border border-[#DCE5F7] p-1 flex items-center justify-center shrink-0">
                        <img
                          src={rel.clientLogo}
                          alt={relLoc.clientLogoAlt}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="max-w-full max-h-full object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8] mb-1.5">
                          <span className="font-semibold text-[#2548E8] dark:text-[#60A5FA]">
                            {relLoc.categoryLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <time dateTime={rel.publishedAt}>{rel.publishedDisplay[lang]}</time>
                        </div>
                        <h3 className="text-sm sm:text-base font-bold text-[#0F1D56] dark:text-white leading-snug break-words">
                          {relLoc.title}
                        </h3>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2548E8] dark:text-[#60A5FA]">
                      <span>{content.readCaseStudy}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </span>
                  </a>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </article>
  );
};
