import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { TranslationBundle } from '../i18n/translations';

interface ExperienceSectionProps {
  content: TranslationBundle['experienceSection'];
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ content }) => {
  return (
    <section
      id="experiences"
      className="py-16 sm:py-20 lg:py-28 border-t border-[#DCE5F7] dark:border-[#1E2E68] bg-[#EAF0FF] dark:bg-[#0B1330] transition-colors duration-200"
      aria-labelledby="experiences-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8 mb-10 sm:mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2548E8] dark:text-[#60A5FA] mb-3">
              {content.eyebrow}
            </p>
            <h2
              id="experiences-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F1D56] dark:text-white [text-wrap:balance]"
            >
              {content.heading}
            </h2>
            <p className="text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed mt-4 max-w-xl">
              {content.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 max-w-full">
            <a
              href={PROFILE.linkedinSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#DCE5F7] dark:border-[#24377A] bg-white dark:bg-[#111D4A] hover:border-[#2548E8] dark:hover:border-[#60A5FA] text-xs font-semibold text-[#0F1D56] dark:text-white transition-colors shadow-xs"
            >
              <span>{content.viewOnLinkedIn}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Clean Responsive Editorial Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {content.experiences.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              whileHover={{ y: -3 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-2xl bg-white dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68] p-6 sm:p-7 flex flex-col justify-between hover:border-[#93B0F8] dark:hover:border-[#3B82F6] hover:shadow-md transition-colors duration-200"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B] dark:text-[#94A3B8] mb-4">
                  <span className="font-mono-tabular font-semibold text-[#2548E8] dark:text-[#60A5FA]">
                    {String(idx + 1).padStart(2, '0')} <span aria-hidden="true">·</span>{' '}
                    {exp.period}
                  </span>
                  <span>
                    {exp.type} <span aria-hidden="true">·</span> {exp.location}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-[#0F1D56] dark:text-white mb-1.5 [text-wrap:balance]">
                  {exp.role}
                </h3>
                <p className="text-sm font-semibold text-[#2548E8] dark:text-[#60A5FA] mb-4">
                  {exp.organization}
                </p>
                <p className="text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed mb-5">
                  {exp.summary}
                </p>
              </div>

              {exp.highlights.length > 0 && (
                <ul className="border-t border-[#E6EEFA] dark:border-[#1E2E68] pt-4 space-y-2">
                  {exp.highlights.map((h) => (
                    <li
                      key={h}
                      className="text-xs text-[#334155] dark:text-[#CBD5E1] flex items-start gap-2"
                    >
                      <span
                        className="text-[#2548E8] dark:text-[#60A5FA] font-bold"
                        aria-hidden="true"
                      >
                        —
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
