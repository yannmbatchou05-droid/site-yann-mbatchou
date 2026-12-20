import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Globe } from 'lucide-react';
import { TranslationBundle } from '../i18n/translations';

interface OngoingProjectsSectionProps {
  content: TranslationBundle['ongoingProjectsSection'];
}

export const OngoingProjectsSection: React.FC<OngoingProjectsSectionProps> = ({
  content,
}) => {
  return (
    <section
      id="projets-en-cours"
      className="py-16 sm:py-20 lg:py-24 border-t border-[#DCE5F7] dark:border-[#1E2E68] bg-[#F4F7FE] dark:bg-[#070D24] transition-colors duration-200"
      aria-labelledby="ongoing-projects-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-10 sm:mb-12"
        >
          <p className="text-sm font-semibold text-[#2548E8] dark:text-[#60A5FA] mb-3">
            {content.eyebrow}
          </p>
          <h2
            id="ongoing-projects-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F1D56] dark:text-white [text-wrap:balance]"
          >
            {content.heading}
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#CBD5E1] mt-4 max-w-2xl leading-relaxed">
            {content.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {content.items.map((item, idx) => {
            const logoContainerClass =
              item.logoTone === 'dark'
                ? 'bg-[#090C15] border border-[#1E2E68] px-3 py-2.5'
                : 'bg-white border border-[#DCE5F7] px-3 py-2.5';

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                whileHover={{ y: -3 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="min-w-0 rounded-2xl bg-white dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68] p-6 sm:p-7 flex flex-col justify-between hover:border-[#93B0F8] dark:hover:border-[#3B82F6] shadow-xs transition-colors duration-200"
              >
                <div className="min-w-0">
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="font-mono-tabular text-xs font-bold text-[#2548E8] dark:text-[#60A5FA]">
                      {item.index} · {content.statusLabel}
                    </span>
                  </div>

                  {/* Brand Logo Showcase Frame */}
                  <div
                    className={`w-full h-24 sm:h-28 rounded-xl flex items-center justify-center mb-5 ${logoContainerClass}`}
                  >
                    <img
                      src={item.logoSrc}
                      alt={item.logoAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <p className="text-xs font-semibold text-[#2548E8] dark:text-[#60A5FA] mb-1.5">
                    {item.role}
                  </p>

                  <h3 className="text-lg font-bold text-[#0F1D56] dark:text-white leading-snug mb-1.5">
                    {item.company}
                  </h3>

                  <p className="text-sm font-semibold text-[#1E293B] dark:text-[#E2E8F0] mb-3 [text-wrap:balance]">
                    {item.projectTitle}
                  </p>

                  <p className="text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed break-words">
                    {item.description}
                  </p>
                </div>

                {item.websiteUrl && item.websiteLabel && (
                  <div className="mt-5 pt-4 border-t border-[#DCE5F7] dark:border-[#1E2E68] flex items-center justify-between gap-2">
                    <a
                      href={item.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2548E8] dark:text-[#60A5FA] hover:underline underline-offset-4 break-all"
                    >
                      <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{item.websiteLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
