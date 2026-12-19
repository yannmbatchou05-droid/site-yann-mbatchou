import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, MessageCircle } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogData';
import { Language, TranslationBundle } from '../i18n/translations';

interface BlogHomeSectionProps {
  lang: Language;
  content: TranslationBundle['blogSection'];
  onOpenBlogIndex: (e?: React.MouseEvent<HTMLAnchorElement>) => void;
  onOpenArticle: (slug: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const BlogHomeSection: React.FC<BlogHomeSectionProps> = ({
  lang,
  content,
  onOpenBlogIndex,
  onOpenArticle,
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const latestPosts = BLOG_POSTS.slice(0, 3);

  return (
    <section
      id="blog"
      className="py-16 sm:py-20 lg:py-28 border-t border-[#DCE5F7] dark:border-[#1E2E68] bg-white dark:bg-[#08102C] transition-colors duration-200"
      aria-labelledby="blog-home-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8 mb-10 sm:mb-12"
        >
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#2548E8] dark:text-[#60A5FA] mb-3">
              {content.eyebrow}
            </p>
            <h2
              id="blog-home-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F1D56] dark:text-white [text-wrap:balance]"
            >
              {content.heading}
            </h2>
            <p className="text-sm text-[#475569] dark:text-[#CBD5E1] mt-4 max-w-2xl leading-relaxed">
              {content.subtitle}
            </p>
          </div>

          <div className="shrink-0">
            <a
              href="/blog"
              onClick={onOpenBlogIndex}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2548E8] hover:bg-[#1D35A8] text-white text-xs font-semibold transition-colors whitespace-nowrap shadow-xs"
            >
              <span>{content.viewAllArticles}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {latestPosts.map((post, idx) => {
            const loc = post.content[lang];
            const imgFailed = !!failedImages[post.slug];

            return (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                whileHover={{ y: -3 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="min-w-0 rounded-2xl bg-[#F4F7FE] dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68] overflow-hidden flex flex-col justify-between hover:border-[#93B0F8] dark:hover:border-[#3B82F6] hover:shadow-md transition-colors duration-200"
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
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [post.slug]: true }))
                        }
                        className="w-full h-full object-cover object-top transition-transform duration-300 hover:scale-[1.03]"
                      />
                    )}
                  </a>

                  <div className="p-5 sm:p-6 min-w-0">
                    {/* HD Client Logo & Name Header */}
                    <div className="flex items-center gap-3 mb-4 pb-3 border-b border-[#DCE5F7]/80 dark:border-[#1E2E68]">
                      <div className="w-16 h-12 rounded-lg bg-white border border-[#DCE5F7] p-1.5 flex items-center justify-center shrink-0 shadow-2xs">
                        <img
                          src={post.clientLogo}
                          alt={loc.clientLogoAlt}
                          referrerPolicy="no-referrer"
                          loading="lazy"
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

                    <h3 className="text-base sm:text-lg font-bold text-[#0F1D56] dark:text-white leading-snug mb-2.5 [text-wrap:balance] break-words">
                      <a
                        href={`/blog/${post.slug}`}
                        onClick={(e) => onOpenArticle(post.slug, e)}
                        className="hover:text-[#2548E8] dark:hover:text-[#60A5FA] transition-colors"
                      >
                        {loc.title}
                      </a>
                    </h3>

                    <p className="text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed break-words">
                      {loc.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-[#DCE5F7]/70 dark:border-[#1E2E68] flex flex-wrap items-center justify-between gap-2">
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
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
