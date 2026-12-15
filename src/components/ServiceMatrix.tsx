import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { ServiceCategory, ServiceItem } from '../data/portfolioData';
import { TranslationBundle } from '../i18n/translations';

interface ServiceMatrixProps {
  selectedServiceId: string | null;
  onSelectService: (service: ServiceItem) => void;
  onRequestServiceQuote: (service: ServiceItem) => void;
  content: TranslationBundle['servicesSection'];
}

export const ServiceMatrix: React.FC<ServiceMatrixProps> = ({
  selectedServiceId,
  onSelectService,
  onRequestServiceQuote,
  content,
}) => {
  const [filter, setFilter] = useState<ServiceCategory>('all');
  const services = content.services;

  const filteredServices =
    filter === 'all'
      ? services
      : services.filter((item) => item.category === filter);

  const activeDetail =
    services.find((s) => s.id === selectedServiceId) ||
    filteredServices[0] ||
    services[0];

  const tabs: { id: ServiceCategory; label: string }[] = [
    { id: 'all', label: content.tabs.all },
    { id: 'growth', label: content.tabs.growth },
    { id: 'creative', label: content.tabs.creative },
    { id: 'tech', label: content.tabs.tech },
  ];

  return (
    <section
      id="services"
      className="py-16 sm:py-20 lg:py-28 border-t border-[#DCE5F7] dark:border-[#1E2E68] bg-[#F4F7FE] dark:bg-[#070D24] transition-colors duration-200"
      aria-labelledby="services-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Responsive Segmented Filter Tabs */}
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
              id="services-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F1D56] dark:text-white [text-wrap:balance]"
            >
              {content.heading}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={content.eyebrow}
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68] shadow-xs max-w-full"
          >
            {tabs.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(tab.id)}
                  className={`relative px-3 sm:px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#2548E8] text-white'
                      : 'text-[#475569] dark:text-[#CBD5E1] hover:text-[#0F1D56] dark:hover:text-white hover:bg-[#F4F7FE] dark:hover:bg-[#162454]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Responsive Service Bento Grid + Sticky Detail Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredServices.map((service, idx) => {
              const isSelected = activeDetail.id === service.id;

              return (
                <motion.button
                  key={service.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{
                    duration: 0.3,
                    delay: Math.min(idx * 0.03, 0.24),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  type="button"
                  onClick={() => onSelectService(service)}
                  className={`group text-left rounded-2xl p-5 sm:p-6 border transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2548E8] ${
                    isSelected
                      ? 'bg-white dark:bg-[#111D4A] border-[#2548E8] dark:border-[#60A5FA] shadow-md'
                      : 'bg-white dark:bg-[#0D1638] border-[#DCE5F7] dark:border-[#1E2E68] hover:border-[#93B0F8] dark:hover:border-[#3B82F6] hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-3.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
                    <span className="font-mono-tabular font-semibold text-[#2548E8] dark:text-[#60A5FA]">
                      {service.index} <span aria-hidden="true">·</span>{' '}
                      <span className="font-sans font-medium text-[#475569] dark:text-[#CBD5E1]">
                        {service.categoryLabel}
                      </span>
                    </span>
                    <ArrowUpRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? 'text-[#2548E8] dark:text-[#60A5FA] translate-x-0.5 -translate-y-0.5'
                          : 'text-[#64748B] dark:text-[#94A3B8] group-hover:text-[#0F1D56] dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#0F1D56] dark:text-white mb-2 leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed line-clamp-3">
                    {service.summary}
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Selected Service Breakdown Panel */}
          <aside
            className="lg:col-span-4 rounded-2xl bg-[#1C2F96] dark:bg-[#13236E] border border-transparent dark:border-[#2E4BC6]/50 text-white p-6 sm:p-7 lg:sticky lg:top-24 shadow-lg"
            aria-label={activeDetail.title}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDetail.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center gap-2 text-xs text-blue-200 mb-3">
                  <span className="font-mono-tabular text-[#FACC15] font-semibold">
                    {activeDetail.index}
                  </span>
                  <span aria-hidden="true">/</span>
                  <span>{activeDetail.categoryLabel}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 [text-wrap:balance]">
                  {activeDetail.title}
                </h3>

                <p className="text-sm text-blue-100 leading-relaxed mb-6">
                  {activeDetail.summary}
                </p>

                <div className="border-t border-white/15 pt-5 mb-7">
                  <p className="text-xs font-semibold text-white mb-3.5">
                    {content.deliverablesTitle}
                  </p>
                  <ul className="space-y-3">
                    {activeDetail.deliverables.map((deliv) => (
                      <li
                        key={deliv}
                        className="flex items-start gap-2.5 text-sm text-blue-100"
                      >
                        <Check
                          className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{deliv}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onRequestServiceQuote(activeDetail)}
                  className="w-full py-3 px-5 rounded-xl bg-white hover:bg-blue-50 text-[#1C2F96] text-sm font-bold transition-colors cursor-pointer"
                >
                  {content.startButtonPrefix} « {activeDetail.shortLabel} »
                </button>
              </motion.div>
            </AnimatePresence>
          </aside>
        </div>
      </div>
    </section>
  );
};
