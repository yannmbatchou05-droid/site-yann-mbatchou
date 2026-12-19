import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, MessageCircle } from 'lucide-react';
import { BLOG_POSTS, BlogCategoryKey } from '../data/blogData';
import { Language, TranslationBundle } from '../i18n/translations';

interface BlogIndexPageProps {
  lang: Language;
  content: TranslationBundle['blogSection'];
  onBackHome: (e?: React.MouseEvent<HTMLAnchorElement>) => void;
  onOpenArticle: (slug: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const BlogIndexPage: React.FC<BlogIndexPageProps> = ({
  lang,
  content,
  onBackHome,
  onOpenArticle,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | BlogCategoryKey>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredPosts =
    selectedCategory === 'all'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.categories.includes(selectedCategory));

  const filterTabs: { id: 'all' | BlogCategoryKey; label: string }[] = [
    { id: 'all', label: content.allCategories },
    { id: 'realisations', label: content.categoryRealisations },
    { id: 'seo-web', label: content.categorySeoWeb },
    { id: 'formation-ia-social', label: content.categoryTrainingSocial },
  ];

  return (
    <section className="pt-24 pb-20 sm:pt-28 sm:pb-24 min-h-screen bg-[#F4F7FE] dark:bg-[#070D24] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <a
            href="/"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2548E8] dark:text-[#60A5FA] hover:underline underline-offset-4"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{content.backToHome}</span>
          </a>
        </div>

        <header className="max-w-3xl mb-10">
          <p className="text-sm font-semibold text-[#2548E8] dark:text-[#60A5FA] mb-3">
            {content.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F1D56] dark:text-white leading-tight [text-wrap:balance]">
            {content.heading}
          </h1>
          <p className="text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1] mt-4 leading-relaxed">
            {content.subtitle}
          </p>
        </header>

        {/* Category Filter Tabs */}
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EAF0FF] dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68] mb-10"
          role="tablist"
          aria-label="Catégories du blog"
        >
          {filterTabs.map((tab) => {
            const active = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#2548E8] text-white shadow-xs'
                    : 'text-[#334155] dark:text-[#CBD5E1] hover:text-[#0F1D56] dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredPosts.map((post) => {
            const loc = post.content[lang];
            const imgFailed = !!failedImages[post.slug];

            return (
              <article
                key={post.slug}
                className="min-w-0 rounded-2xl bg-white dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68] overflow-hidden flex flex-col justify-between hover:border-[#93B0F8] dark:hover:border-[#3B82F6] hover:shadow-md transition-colors duration-200"
              >
                <div className="min-w-0">
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => onOpenArticle(post.slug, e)}
                    className="block relative aspect-[4/3] w-full bg-[#DCE5F7] dark:bg-[#13204F] overflow-hidden"
                  >
                    {imgFailed ? (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#1C2F96] to-[#0F1D56] text-white">
                        <BookOpen className="w-8 h-8 mb-2 opacity-80" aria-hidden="true" />
                        <span className="text-xs font-semibold">{loc.clientName}</span>
                      </div>
                    ) : (
                      <img
                        src={post.coverImage}
                        alt={loc.coverAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [post.slug]: true }))
                        }
                        className="w-full h-full object-cover object-top transition-transform duration-300 hover:scale-[1.03]"
                      />
                    )}
                  </a>

                  <div className="p-6 min-w-0">
                    {/* HD Client Logo + Metadata */}
                    <div className="flex items-center gap-3 mb-4 pb-3.5 border-b border-[#E6EEFA] dark:border-[#1E2E68]">
                      <div className="w-16 h-12 rounded-lg bg-white border border-[#DCE5F7] p-1.5 flex items-center justify-center shrink-0 shadow-2xs">
                        <img
                          src={post.clientLogo}
                          alt={loc.clientLogoAlt}
                          referrerPolicy="no-referrer"
                          className="max-w-full max-h-full object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-[#0F1D56] dark:text-white truncate">
                          {loc.clientName}
                        </p>
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                          <span className="font-semibold text-[#2548E8] dark:text-[#60A5FA]">
                            {loc.categoryLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <time dateTime={post.publishedAt}>
                            {post.publishedDisplay[lang]}
                          </time>
                        </div>
                      </div>
                    </div>

                    <h2 className="text-lg sm:text-xl font-bold text-[#0F1D56] dark:text-white leading-snug mb-3 [text-wrap:balance] break-words">
                      <a
                        href={`/blog/${post.slug}`}
                        onClick={(e) => onOpenArticle(post.slug, e)}
                        className="hover:text-[#2548E8] dark:hover:text-[#60A5FA] transition-colors"
                      >
                        {loc.title}
                      </a>
                    </h2>

                    <p className="text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed break-words">
                      {loc.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#E6EEFA] dark:border-[#1E2E68] flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => onOpenArticle(post.slug, e)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2548E8] dark:text-[#60A5FA] hover:underline underline-offset-4"
                  >
                    <span>{content.readCaseStudy}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>

                  {post.companyWhatsappUrl && (
                    <a
                      href={post.companyWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] dark:text-[#4ADE80] hover:underline underline-offset-4"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
