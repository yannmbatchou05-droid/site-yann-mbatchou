import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  FileText,
  Maximize2,
  Pause,
  Play,
  RotateCw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { PROFILE, ServiceItem } from '../data/portfolioData';
import { TranslationBundle } from '../i18n/translations';
import { WhiteYMLogo } from './WhiteYMLogo';

interface ShowreelAndCardSectionProps {
  showreel: TranslationBundle['showreelSection'];
  method: TranslationBundle['methodSection'];
  heroRoles: {
    rolePrimary: string;
    roleSecondary: string;
  };
  services: ServiceItem[];
}

export const ShowreelAndCardSection: React.FC<ShowreelAndCardSectionProps> = ({
  showreel,
  method,
  heroRoles,
  services,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [lightboxVideoOpen, setLightboxVideoOpen] = useState(false);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  return (
    <>
      <section
        id="showreel"
        className="py-16 sm:py-20 lg:py-28 border-t border-[#DCE5F7] dark:border-[#1E2E68] bg-[#F4F7FE] dark:bg-[#070D24] transition-colors duration-200"
        aria-labelledby="showreel-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl mb-10"
          >
            <h2
              id="showreel-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F1D56] dark:text-white [text-wrap:balance]"
            >
              {showreel.heading}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left: Interactive 3D Business Card + Pure White Logo Showcase */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-between rounded-2xl bg-white dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68] p-5 sm:p-8 shadow-sm transition-colors duration-200"
            >
              <div className="flex flex-wrap items-start sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-[#0F1D56] dark:text-white">
                    {showreel.cardTitle}
                  </h3>
                  <p className="text-xs text-[#475569] dark:text-[#CBD5E1] mt-1">
                    {showreel.cardSubtitle}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 max-w-full">
                  <button
                    type="button"
                    onClick={() => setIsCardFlipped((f) => !f)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2548E8] text-white hover:bg-[#1D35A8] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <RotateCw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {isCardFlipped ? showreel.showFront : showreel.showBack}
                    </span>
                  </button>
                  <a
                    href={PROFILE.assets.cardPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCE5F7] dark:border-[#24377A] text-xs font-medium text-[#334155] dark:text-[#CBD5E1] hover:text-[#0F1D56] dark:hover:text-white hover:border-[#93B0F8] transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{showreel.originalPdf}</span>
                  </a>
                </div>
              </div>

              {/* Clean Responsive 3D Flip Card Container */}
              <div
                className="perspective-1200 w-full my-auto cursor-pointer"
                onClick={() => setIsCardFlipped((f) => !f)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setIsCardFlipped((f) => !f);
                  }
                }}
                aria-label={showreel.cardAria}
              >
                <div
                  className="relative w-full min-h-[265px] sm:min-h-0 sm:aspect-[1.68/1] preserve-3d transition-transform duration-500 ease-out"
                  style={{
                    transform: isCardFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  }}
                >
                  {/* Card Front */}
                  <div className="absolute inset-0 backface-hidden rounded-2xl bg-gradient-to-br from-[#2846D6] via-[#1E35A8] to-[#162780] border border-[#60A5FA]/30 p-4 sm:p-7 flex flex-col justify-between shadow-xl overflow-hidden text-white">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-lg sm:text-2xl font-bold tracking-tight text-white truncate">
                          YANN MBATCHOU
                        </p>
                        <p className="text-[11px] sm:text-sm font-semibold text-blue-100 mt-0.5 truncate">
                          {heroRoles.rolePrimary}
                        </p>
                        <p className="text-[11px] sm:text-xs italic text-[#FDE047] mt-0.5 truncate">
                          {heroRoles.roleSecondary}
                        </p>
                      </div>
                      <WhiteYMLogo size={48} className="shrink-0" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-0.5 sm:gap-y-1 my-2.5 border-t border-white/20 pt-2.5">
                      {services.map((srv) => (
                        <p
                          key={srv.id}
                          className="text-[10.5px] sm:text-[11px] text-blue-50 truncate"
                        >
                          · {srv.title}
                        </p>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/20 pt-2.5 text-[11px] sm:text-xs text-white font-mono-tabular">
                      <span>{PROFILE.whatsappDisplay}</span>
                      <span className="truncate">{PROFILE.websiteDisplay}</span>
                    </div>
                  </div>

                  {/* Card Back (Pure White YM Logo) */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl bg-gradient-to-br from-[#2B49D8] to-[#192D94] border border-white/25 flex flex-col justify-between overflow-hidden shadow-xl">
                    <div className="flex-1 flex flex-col items-center justify-center p-5 sm:p-6">
                      <WhiteYMLogo size={140} />
                      <p className="text-xs text-blue-100 tracking-wide mt-3 text-center">
                        {showreel.cardBackTagline}
                      </p>
                    </div>
                    <div className="w-full bg-white text-[#162780] py-2.5 sm:py-3 px-4 sm:px-6 flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                      <span className="font-mono-tabular">{PROFILE.whatsappDisplay}</span>
                      <span>{PROFILE.websiteDisplay}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: Uploaded Motion Design Video Showcase */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68] p-5 sm:p-8 flex flex-col justify-between shadow-sm transition-colors duration-200"
            >
              <div className="flex items-center justify-between gap-3 mb-5">
                <div>
                  <h3 className="text-lg font-bold text-[#0F1D56] dark:text-white">
                    {showreel.motionTitle}
                  </h3>
                  <p className="text-xs text-[#475569] dark:text-[#CBD5E1] mt-1">
                    {showreel.motionSubtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxVideoOpen(true)}
                  aria-label={showreel.fullscreen}
                  className="p-2 rounded-lg bg-[#F4F7FE] dark:bg-[#13204F] border border-[#DCE5F7] dark:border-[#24377A] text-[#0F1D56] dark:text-white hover:border-[#2548E8] transition-colors cursor-pointer shrink-0"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              <div className="relative mx-auto w-full max-w-[260px] sm:max-w-[270px] aspect-[9/16] rounded-xl overflow-hidden border border-[#DCE5F7] dark:border-[#24377A] bg-[#162780] shadow-md">
                <video
                  ref={videoRef}
                  src={PROFILE.assets.motionVideo}
                  muted={isMuted}
                  loop
                  playsInline
                  preload="metadata"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-3.5 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-[#162780] text-xs font-bold hover:bg-blue-50 transition-colors cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{showreel.pause}</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{showreel.playReel}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? showreel.unmute : showreel.mute}
                    className="p-2 rounded-lg bg-black/60 border border-white/25 text-white hover:bg-black/80 transition-colors cursor-pointer shrink-0"
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Methodology Section (3-step Responsive Editorial Rhythm) */}
      <section
        id="methode"
        className="py-16 sm:py-20 lg:py-24 border-t border-[#DCE5F7] dark:border-[#1E2E68] bg-[#EAF0FF] dark:bg-[#0B1330] transition-colors duration-200"
        aria-labelledby="methode-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl mb-10 sm:mb-12"
          >
            <p className="text-sm font-semibold text-[#2548E8] dark:text-[#60A5FA] mb-3">
              {method.eyebrow}
            </p>
            <h2
              id="methode-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F1D56] dark:text-white [text-wrap:balance]"
            >
              {method.heading}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {method.steps.map((step, idx) => (
              <motion.div
                key={step.index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                whileHover={{ y: -3 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-2xl bg-white dark:bg-[#0D1638] border border-[#DCE5F7] dark:border-[#1E2E68] p-6 sm:p-7 shadow-xs transition-colors duration-200"
              >
                <div className="flex items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8] mb-4">
                  <span className="font-mono-tabular text-[#2548E8] dark:text-[#60A5FA] font-bold">
                    {step.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{step.subtitle}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#0F1D56] dark:text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Video Lightbox */}
      {lightboxVideoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#070D24]/85 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={showreel.videoModalAria}
        >
          <div className="relative w-full max-w-sm rounded-2xl overflow-hidden bg-[#162780] border border-white/25 shadow-2xl">
            <button
              type="button"
              onClick={() => setLightboxVideoOpen(false)}
              aria-label={showreel.closeVideo}
              className="absolute top-3 right-3 z-10 p-2 rounded-lg bg-black/70 text-white hover:bg-black transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <video
              src={PROFILE.assets.motionVideo}
              controls
              autoPlay
              className="w-full aspect-[9/16] object-cover"
            />
          </div>
        </div>
      )}
    </>
  );
};
