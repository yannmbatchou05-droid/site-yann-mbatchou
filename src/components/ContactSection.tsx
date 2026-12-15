import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Copy,
  ExternalLink,
  Globe,
  MessageSquare,
  Send,
} from 'lucide-react';
import { PROFILE, ServiceItem } from '../data/portfolioData';
import { TranslationBundle } from '../i18n/translations';

interface ContactSectionProps {
  preselectedServiceTitle: string | null;
  content: TranslationBundle['contactSection'];
  services: ServiceItem[];
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedServiceTitle,
  content,
  services,
}) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [needType, setNeedType] = useState<'projet' | 'formation'>('projet');
  const [selectedServices, setSelectedServices] = useState<string[]>([
    services[0]?.title || '',
  ]);
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSelectedServices((prev) => {
      const validTitles = prev.filter((title) =>
        services.some((s) => s.title === title)
      );
      if (validTitles.length > 0) return validTitles;
      return services[0] ? [services[0].title] : [];
    });
  }, [services]);

  useEffect(() => {
    if (preselectedServiceTitle) {
      setSelectedServices((prev) =>
        prev.includes(preselectedServiceTitle)
          ? prev
          : [...prev, preselectedServiceTitle]
      );
    }
  }, [preselectedServiceTitle]);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]
    );
  };

  const buildBriefText = () => {
    const tpl = content.briefTemplate;
    const typeLabel =
      needType === 'formation' ? tpl.subjectTraining : tpl.subjectProject;
    const servicesList =
      selectedServices.length > 0 ? selectedServices.join(', ') : tpl.toDefine;

    return [
      tpl.greeting,
      '',
      `${tpl.nameField} : ${name || tpl.notSpecified}`,
      company ? `${tpl.orgField} : ${company}` : null,
      `${tpl.subjectField} : ${typeLabel}`,
      `${tpl.servicesField} : ${servicesList}`,
      '',
      `${tpl.detailsField} :`,
      message || tpl.defaultMessage,
    ]
      .filter((line) => line !== null)
      .join('\n');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  const whatsappHref = `${PROFILE.whatsappUrl}?text=${encodeURIComponent(
    buildBriefText()
  )}`;

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 lg:py-28 border-t border-[#DCE5F7] dark:border-[#1E2E68] bg-[#F4F7FE] dark:bg-[#070D24] transition-colors duration-200"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <p className="text-sm font-semibold text-[#2548E8] dark:text-[#60A5FA] mb-3">
                {content.eyebrow}
              </p>
              <h2
                id="contact-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F1D56] dark:text-white [text-wrap:balance]"
              >
                {content.heading}
              </h2>
              <p className="text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed mt-4">
                {content.description}
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 rounded-xl bg-white dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68] hover:border-[#2548E8] dark:hover:border-[#60A5FA] px-5 py-4 transition-colors shadow-xs"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <MessageSquare
                    className="w-5 h-5 text-[#2548E8] dark:text-[#60A5FA] shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                      {content.whatsappLabel}
                    </p>
                    <p className="text-sm font-bold text-[#0F1D56] dark:text-white font-mono-tabular truncate">
                      {PROFILE.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <ExternalLink
                  className="w-4 h-4 text-[#64748B] dark:text-[#94A3B8] shrink-0"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE.linkedinSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 rounded-xl bg-white dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68] hover:border-[#2548E8] dark:hover:border-[#60A5FA] px-5 py-4 transition-colors shadow-xs"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <Globe
                    className="w-5 h-5 text-[#2548E8] dark:text-[#60A5FA] shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                      {content.linkedinLabel}
                    </p>
                    <p className="text-sm font-bold text-[#0F1D56] dark:text-white truncate">
                      {PROFILE.linkedinDisplay} · {PROFILE.websiteDisplay}
                    </p>
                  </div>
                </div>
                <ExternalLink
                  className="w-4 h-4 text-[#64748B] dark:text-[#94A3B8] shrink-0"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Brief Composer */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68] p-5 sm:p-8 shadow-sm transition-colors duration-200"
          >
            <h3 className="text-xl font-bold text-[#0F1D56] dark:text-white mb-1">
              {content.briefTitle}
            </h3>
            <p className="text-xs text-[#475569] dark:text-[#CBD5E1] mb-6">
              {content.briefSubtitle}
            </p>

            <div className="space-y-5">
              <div>
                <span className="block text-xs font-semibold text-[#0F1D56] dark:text-white mb-2">
                  {content.needTypeLabel}
                </span>
                <div className="flex flex-wrap sm:inline-flex gap-1 p-1 rounded-xl bg-[#F4F7FE] dark:bg-[#070D24] border border-[#DCE5F7] dark:border-[#1E2E68] max-w-full">
                  <button
                    type="button"
                    onClick={() => setNeedType('projet')}
                    className={`px-3.5 sm:px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer text-center ${
                      needType === 'projet'
                        ? 'bg-[#2548E8] text-white'
                        : 'text-[#475569] dark:text-[#CBD5E1] hover:text-[#0F1D56] dark:hover:text-white'
                    }`}
                  >
                    {content.needProject}
                  </button>
                  <button
                    type="button"
                    onClick={() => setNeedType('formation')}
                    className={`px-3.5 sm:px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer text-center ${
                      needType === 'formation'
                        ? 'bg-[#2548E8] text-white'
                        : 'text-[#475569] dark:text-[#CBD5E1] hover:text-[#0F1D56] dark:hover:text-white'
                    }`}
                  >
                    {content.needTraining}
                  </button>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#0F1D56] dark:text-white mb-2">
                  {content.servicesLabel}
                </span>
                <div className="flex flex-wrap gap-2">
                  {services.map((srv) => {
                    const active = selectedServices.includes(srv.title);
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => toggleService(srv.title)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#2548E8] text-white border-[#2548E8]'
                            : 'bg-[#F4F7FE] dark:bg-[#070D24] text-[#334155] dark:text-[#CBD5E1] border-[#DCE5F7] dark:border-[#1E2E68] hover:border-[#2548E8]/50'
                        }`}
                      >
                        {srv.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="brief-name"
                    className="block text-xs font-semibold text-[#0F1D56] dark:text-white mb-1.5"
                  >
                    {content.nameLabel}
                  </label>
                  <input
                    id="brief-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={content.namePlaceholder}
                    className="w-full rounded-xl bg-[#F4F7FE] dark:bg-[#070D24] border border-[#DCE5F7] dark:border-[#1E2E68] px-3.5 py-2.5 text-sm text-[#0F1D56] dark:text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2548E8]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="brief-company"
                    className="block text-xs font-semibold text-[#0F1D56] dark:text-white mb-1.5"
                  >
                    {content.companyLabel}
                  </label>
                  <input
                    id="brief-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={content.companyPlaceholder}
                    className="w-full rounded-xl bg-[#F4F7FE] dark:bg-[#070D24] border border-[#DCE5F7] dark:border-[#1E2E68] px-3.5 py-2.5 text-sm text-[#0F1D56] dark:text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2548E8]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="brief-message"
                  className="block text-xs font-semibold text-[#0F1D56] dark:text-white mb-1.5"
                >
                  {content.messageLabel}
                </label>
                <textarea
                  id="brief-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={content.messagePlaceholder}
                  className="w-full rounded-xl bg-[#F4F7FE] dark:bg-[#070D24] border border-[#DCE5F7] dark:border-[#1E2E68] p-3.5 text-sm text-[#0F1D56] dark:text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2548E8]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-sm font-bold transition-colors max-w-full shadow-sm"
                >
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{content.sendWhatsApp}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-[#DCE5F7] dark:border-[#1E2E68] text-[#334155] dark:text-[#CBD5E1] hover:text-[#0F1D56] dark:hover:text-white hover:border-[#93B0F8] text-sm font-medium transition-colors cursor-pointer max-w-full"
                >
                  {copied ? (
                    <>
                      <Check
                        className="w-4 h-4 text-[#2548E8] dark:text-[#60A5FA] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{content.briefCopied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{content.copyBrief}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
