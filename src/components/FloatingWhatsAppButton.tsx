import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

interface FloatingWhatsAppButtonProps {
  label: string;
  greetingText: string;
}

export const FloatingWhatsAppButton: React.FC<FloatingWhatsAppButtonProps> = ({
  label,
  greetingText,
}) => {
  const prefersReducedMotion = useReducedMotion();

  const href = `${PROFILE.whatsappUrl}?text=${encodeURIComponent(greetingText)}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`WhatsApp — ${label}`}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
      animate={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: 1, y: [0, -5, 0] }
      }
      transition={
        prefersReducedMotion
          ? { duration: 0.2 }
          : {
              opacity: { duration: 0.3, delay: 0.2 },
              y: {
                duration: 3.2,
                repeat: Infinity,
                ease: 'easeInOut',
              },
            }
      }
      whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -2 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 inline-flex items-center gap-2.5 sm:gap-3 max-w-[calc(100vw-2rem)] group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C2F96]"
    >
      {/* Label right beside the floating WhatsApp button */}
      <span className="px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl bg-white dark:bg-[#0D1638] text-[#1C2F96] dark:text-white border-2 border-[#1C2F96]/15 dark:border-[#3B82F6]/40 group-hover:border-[#2548E8] text-xs sm:text-sm font-bold whitespace-nowrap shadow-[0_12px_30px_rgba(28,47,150,0.18)] transition-colors">
        {label}
      </span>

      {/* Full-size Animated Circular WhatsApp Button */}
      <span className="relative inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white border-2 border-white dark:border-[#070D24] shadow-[0_12px_28px_rgba(37,211,102,0.45)] shrink-0">
        {!prefersReducedMotion && (
          <motion.span
            aria-hidden="true"
            animate={{ scale: [1, 1.32, 1.32], opacity: [0.55, 0, 0] }}
            transition={{
              duration: 2.3,
              repeat: Infinity,
              ease: 'easeOut',
            }}
            className="pointer-events-none absolute -inset-1 rounded-full border-2 border-[#25D366]"
          />
        )}

        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="relative w-6 h-6 sm:w-7 sm:h-7"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2Zm0 18.219c-1.484 0-2.938-.406-4.219-1.156l-.313-.188-3.125.813.844-3.047-.203-.313a8.18 8.18 0 0 1-1.266-4.359c0-4.547 3.703-8.25 8.281-8.25 4.547 0 8.25 3.703 8.25 8.25s-3.703 8.25-8.25 8.25Z"
          />
          <path d="M16.563 14.047c-.25-.125-1.469-.719-1.703-.813-.219-.078-.391-.125-.547.125-.172.25-.641.813-.781.969-.141.172-.297.188-.547.063-.25-.125-1.063-.391-2.016-1.25-.75-.656-1.25-1.484-1.406-1.734-.141-.25-.016-.391.109-.516.109-.109.25-.297.375-.438.125-.141.172-.25.25-.406.078-.172.047-.313-.016-.438-.063-.125-.547-1.344-.75-1.828-.203-.484-.406-.422-.547-.422h-.469c-.172 0-.438.063-.656.313-.234.25-.875.859-.875 2.094 0 1.219.891 2.406 1.016 2.578.125.156 1.75 2.672 4.25 3.75.594.25 1.063.406 1.422.516.594.188 1.141.172 1.563.109.484-.078 1.469-.609 1.688-1.188.203-.578.203-1.078.141-1.188-.063-.109-.234-.172-.484-.297Z" />
        </svg>
      </span>
    </motion.a>
  );
};
