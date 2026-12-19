import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  phase: number;
  isStar: boolean;
}

export const ChristmasSnowfall: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const count = width < 640 ? 22 : 36;
    const flakes: Snowflake[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 1.4 + Math.random() * 2.4,
      speedY: 0.35 + Math.random() * 0.65,
      speedX: (Math.random() - 0.5) * 0.3,
      opacity: 0.28 + Math.random() * 0.42,
      phase: Math.random() * Math.PI * 2,
      isStar: i % 6 === 0,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        f.y += f.speedY;
        f.phase += 0.015;
        f.x += f.speedX + Math.sin(f.phase) * 0.25;

        if (f.y > height + 10) {
          f.y = -10;
          f.x = Math.random() * width;
        }
        if (f.x > width + 10) f.x = -10;
        if (f.x < -10) f.x = width + 10;

        ctx.save();
        ctx.globalAlpha = f.opacity;
        if (isDark) {
          ctx.fillStyle = f.isStar ? '#FDE68A' : '#FFFFFF';
        } else {
          ctx.fillStyle = f.isStar ? '#D97706' : '#3B82F6';
        }

        if (f.isStar) {
          ctx.translate(f.x, f.y);
          ctx.beginPath();
          const r = f.radius * 1.45;
          ctx.moveTo(0, -r);
          ctx.lineTo(0, r);
          ctx.moveTo(-r, 0);
          ctx.lineTo(r, 0);
          ctx.strokeStyle = isDark ? 'rgba(253, 230, 138, 0.85)' : 'rgba(217, 119, 6, 0.55)';
          ctx.lineWidth = 1.1;
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
    />
  );
};

export const ChristmasHeaderGarland: React.FC = () => {
  const bulbs = [
    { x: 60, y: 11, color: '#FACC15', delay: '0s' },
    { x: 160, y: 14, color: '#EF4444', delay: '0.6s' },
    { x: 260, y: 11, color: '#60A5FA', delay: '1.2s' },
    { x: 360, y: 14, color: '#FACC15', delay: '0.3s' },
    { x: 460, y: 11, color: '#34D399', delay: '0.9s' },
    { x: 560, y: 14, color: '#EF4444', delay: '1.5s' },
    { x: 660, y: 11, color: '#FACC15', delay: '0.4s' },
    { x: 760, y: 14, color: '#60A5FA', delay: '1.1s' },
    { x: 860, y: 11, color: '#EF4444', delay: '0.7s' },
    { x: 960, y: 14, color: '#FACC15', delay: '1.4s' },
    { x: 1060, y: 11, color: '#34D399', delay: '0.2s' },
    { x: 1160, y: 14, color: '#60A5FA', delay: '0.8s' },
    { x: 1260, y: 11, color: '#EF4444', delay: '1.3s' },
    { x: 1360, y: 14, color: '#FACC15', delay: '0.5s' },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-full inset-x-0 h-5 overflow-hidden select-none"
    >
      <svg viewBox="0 0 1420 22" preserveAspectRatio="none" className="w-full h-full">
        <path
          d="M0 1 Q 100 15 200 2 T 400 2 T 600 2 T 800 2 T 1000 2 T 1200 2 T 1420 2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          className="text-[#166534]/35 dark:text-[#4ADE80]/30"
        />
        {bulbs.map((b, idx) => (
          <g
            key={idx}
            className="animate-christmas-twinkle"
            style={{ animationDelay: b.delay }}
          >
            <line x1={b.x} y1={b.y - 5} x2={b.x} y2={b.y - 1} stroke="#94A3B8" strokeWidth="1" />
            <circle cx={b.x} cy={b.y} r="3.1" fill={b.color} />
            <circle cx={b.x} cy={b.y} r="5.5" fill={b.color} opacity="0.22" />
          </g>
        ))}
      </svg>
    </div>
  );
};

export const ChristmasCornerAccent: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 180 120"
    fill="none"
    className="pointer-events-none absolute top-14 right-0 w-36 sm:w-44 h-auto opacity-75 dark:opacity-65 select-none"
  >
    <path
      d="M180 8 C 145 20, 110 22, 65 10"
      stroke="#15803D"
      strokeOpacity="0.45"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M168 14 L 152 30 M152 17 L 135 34 M135 18 L 118 33 M116 17 L 98 28 M96 15 L 82 25"
      stroke="#16A34A"
      strokeOpacity="0.38"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <g className="animate-ornament-sway origin-top">
      <line x1="142" y1="18" x2="142" y2="50" stroke="#94A3B8" strokeWidth="1.2" />
      <rect x="139" y="47" width="6" height="4" rx="1" fill="#FACC15" />
      <circle cx="142" cy="61" r="10.5" fill="#2548E8" fillOpacity="0.88" />
      <circle cx="138.5" cy="57.5" r="2.6" fill="#FFFFFF" fillOpacity="0.45" />
    </g>
    <g className="animate-ornament-sway origin-top" style={{ animationDelay: '0.8s' }}>
      <line x1="108" y1="16" x2="108" y2="39" stroke="#94A3B8" strokeWidth="1.2" />
      <rect x="105.5" y="36.5" width="5" height="3.5" rx="1" fill="#E2E8F0" />
      <circle cx="108" cy="47.5" r="8" fill="#F59E0B" fillOpacity="0.88" />
      <circle cx="105.5" cy="45" r="2" fill="#FFFFFF" fillOpacity="0.5" />
    </g>
  </svg>
);

/**
 * Spring-animated Santa Claus popping out with wrapped gifts whenever the user clicks a page link.
 */
export const SantaGiftPopup: React.FC<{ triggerKey: number }> = ({ triggerKey }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (triggerKey <= 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 2300);
    return () => window.clearTimeout(timer);
  }, [triggerKey]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-3 left-3 sm:bottom-5 sm:left-6 z-40 select-none"
    >
      <AnimatePresence mode="wait">
        {visible && (
          <motion.div
            key={triggerKey}
            initial={{ y: 145, scale: 0.72, opacity: 0, rotate: -6 }}
            animate={{ y: 0, scale: 1, opacity: 1, rotate: 0 }}
            exit={{ y: 150, scale: 0.78, opacity: 0, rotate: 5 }}
            transition={{ type: 'spring', stiffness: 320, damping: 16 }}
            className="relative"
          >
            {/* Floating gift & sparkle burst springing outward */}
            <motion.div
              initial={{ y: 20, scale: 0.3, opacity: 0 }}
              animate={{ y: [-8, -22, -16], scale: 1, opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -top-8 left-4 sm:left-6 flex items-center gap-2"
            >
              {/* Floating Gold Mini Gift */}
              <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-8 sm:h-8 drop-shadow-md">
                <rect x="4" y="12" width="28" height="20" rx="4" fill="#FACC15" />
                <rect x="2" y="9" width="32" height="6" rx="2.5" fill="#EAB308" />
                <rect x="15.5" y="9" width="5" height="23" fill="#DC2626" />
                <path
                  d="M18 9C14 4 9 5 11 9M18 9C22 4 27 5 25 9"
                  stroke="#DC2626"
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
              {/* Floating Sparkle Star */}
              <svg viewBox="0 0 24 24" className="w-5 h-5 drop-shadow-xs">
                <path
                  d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
                  fill="#FDE047"
                />
              </svg>
              {/* Floating Royal Blue Mini Gift */}
              <svg viewBox="0 0 36 36" className="w-6 h-6 sm:w-7 sm:h-7 drop-shadow-md">
                <rect x="4" y="12" width="28" height="20" rx="4" fill="#2548E8" />
                <rect x="2" y="9" width="32" height="6" rx="2.5" fill="#1D35A8" />
                <rect x="15.5" y="9" width="5" height="23" fill="#FFFFFF" />
                <path
                  d="M18 9C14 4 9 5 11 9M18 9C22 4 27 5 25 9"
                  stroke="#FACC15"
                  strokeWidth="2.4"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>

            {/* Santa Claus popping out holding big Christmas gifts */}
            <motion.svg
              viewBox="0 0 180 175"
              fill="none"
              className="w-32 h-32 sm:w-40 sm:h-40 drop-shadow-[0_12px_28px_rgba(15,29,86,0.28)]"
              animate={{ rotate: [0, -2.5, 2, 0] }}
              transition={{ duration: 1.4, ease: 'easeInOut' }}
            >
              {/* Brown Gift Sack behind Santa's left shoulder */}
              <path
                d="M12 105C8 74 28 54 52 60C64 64 70 84 64 118H16L12 105Z"
                fill="#92400E"
              />
              <rect x="24" y="48" width="24" height="20" rx="3" fill="#16A34A" transform="rotate(-14 24 48)" />
              <rect x="33" y="47" width="5" height="20" fill="#FACC15" transform="rotate(-14 24 48)" />

              {/* Santa's Red Coat Body */}
              <path
                d="M42 158C42 114 60 92 94 92C128 92 146 114 146 158H42Z"
                fill="#DC2626"
              />
              {/* Black Belt & Gold Buckle */}
              <rect x="44" y="130" width="100" height="11" rx="3" fill="#0F172A" />
              <rect x="85" y="128" width="18" height="15" rx="3" stroke="#FACC15" strokeWidth="3.2" fill="none" />

              {/* Santa Face */}
              <circle cx="94" cy="64" r="24" fill="#FDBA74" />
              {/* Rosy cheeks & smiling eyes */}
              <circle cx="82" cy="66" r="4.2" fill="#FB7185" opacity="0.55" />
              <circle cx="106" cy="66" r="4.2" fill="#FB7185" opacity="0.55" />
              <circle cx="85" cy="58" r="2.7" fill="#0F172A" />
              <circle cx="103" cy="58" r="2.7" fill="#0F172A" />
              <circle cx="94" cy="64" r="4" fill="#EF4444" />

              {/* Fluffy White Beard & Mustache */}
              <path
                d="M66 67C64 88 76 106 94 106C112 106 124 88 122 67C114 73 104 75 94 75C84 75 74 73 66 67Z"
                fill="#FFFFFF"
              />
              <path
                d="M78 70C84 76 91 74 94 70C97 74 104 76 110 70"
                stroke="#E2E8F0"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Santa Hat */}
              <path
                d="M69 50C73 24 94 12 117 16C132 19 142 30 144 43L131 44C126 35 119 31 110 32C113 38 117 44 121 49H69Z"
                fill="#DC2626"
              />
              <rect x="66" y="43" width="58" height="11" rx="5.5" fill="#FFFFFF" />
              <circle cx="144" cy="45" r="7" fill="#FFFFFF" />

              {/* Santa Arms & White Mittens holding front Gifts */}
              <circle cx="48" cy="126" r="9.5" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
              <circle cx="142" cy="126" r="9.5" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />

              {/* Big Front Royal-Blue Wrapped Gift */}
              <g>
                <rect x="50" y="114" width="48" height="44" rx="6" fill="#2548E8" />
                <rect x="46" y="108" width="56" height="11" rx="3.5" fill="#1D35A8" />
                <rect x="70" y="108" width="8" height="50" fill="#FACC15" />
                <rect x="50" y="132" width="48" height="7" fill="#FACC15" />
                <path
                  d="M74 108C66 98 58 100 62 108M74 108C82 98 90 100 86 108"
                  stroke="#FACC15"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>

              {/* Second Front Festive Red/Gold Gift */}
              <g>
                <rect x="94" y="122" width="44" height="38" rx="6" fill="#EF4444" />
                <rect x="91" y="117" width="50" height="10" rx="3" fill="#B91C1C" />
                <rect x="112" y="117" width="7" height="43" fill="#FFFFFF" />
                <rect x="94" y="138" width="44" height="6" fill="#FFFFFF" />
                <path
                  d="M115.5 117C109 109 102 111 106 117M115.5 117C122 109 129 111 125 117"
                  stroke="#FACC15"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
            </motion.svg>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/**
 * Animated Christmas sleigh pulled by two little galloping reindeer,
 * carrying Santa Claus and wrapped gifts behind them above "Yann Mbatchou".
 */
export const AnimatedSantaSleighTeam: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const sleighFlightAnim = prefersReducedMotion
    ? undefined
    : {
        x: [-14, 14, -14],
        y: [0, -7, 0, -4, 0],
        rotate: [-1.4, 1.5, -1.4],
      };

  const frontReindeerMotion = prefersReducedMotion
    ? undefined
    : {
        y: [0, -1.2, 0],
        rotate: [-0.9, 0.9, -0.9],
      };

  const backReindeerMotion = prefersReducedMotion
    ? undefined
    : {
        y: [-0.8, 0.8, -0.8],
        rotate: [0.9, -0.9, 0.9],
      };

  const frontLegSwing = prefersReducedMotion
    ? undefined
    : {
        rotate: [-26, 26, -26],
      };

  const hindLegSwing = prefersReducedMotion
    ? undefined
    : {
        rotate: [26, -26, 26],
      };

  const sleighWaveAnim = prefersReducedMotion
    ? undefined
    : {
        rotate: [-8, 18, -8],
      };

  return (
    <motion.div
      aria-hidden="true"
      animate={sleighFlightAnim}
      transition={{
        duration: 5.4,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className="pointer-events-none select-none will-change-transform"
    >
      <svg
        viewBox="0 0 430 148"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-72 sm:w-88 lg:w-[25rem] h-auto drop-shadow-[0_10px_20px_rgba(15,29,86,0.22)]"
      >
        {/* Festive Golden Magic Stardust Trail behind the Sleigh */}
        <motion.g
          animate={
            prefersReducedMotion
              ? undefined
              : { opacity: [0.35, 1, 0.35], scale: [0.92, 1.06, 0.92] }
          }
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '24px 102px' }}
        >
          <path
            d="M16 92 L18 98 L24 100 L18 102 L16 108 L14 102 L8 100 L14 98 Z"
            fill="#FACC15"
          />
          <path
            d="M32 114 L33.5 118 L37.5 119.5 L33.5 121 L32 125 L30.5 121 L26.5 119.5 L30.5 118 Z"
            fill="#FDE047"
          />
          <circle cx="8" cy="116" r="2.4" fill="#60A5FA" opacity="0.85" />
          <circle cx="24" cy="84" r="2" fill="#FFFFFF" opacity="0.9" />
          <circle cx="4" cy="103" r="1.7" fill="#FACC15" />
        </motion.g>

        {/* SANTA'S SLEIGH ("son truc de transport") + GIFTS + SANTA CLAUS */}
        <g>
          {/* Brown Gift Sack overflowing at back of sleigh */}
          <path
            d="M36 74 C32 52, 46 38, 66 42 C76 44, 80 56, 76 80 H40 L36 74 Z"
            fill="#92400E"
          />
          <path
            d="M44 43 Q56 49 67 43"
            stroke="#FACC15"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Stacked Gifts in the Sleigh */}
          {/* Gift 1: Royal Blue box with Gold ribbon */}
          <g transform="rotate(-10 56 54)">
            <rect x="44" y="42" width="24" height="24" rx="3.5" fill="#2548E8" />
            <rect x="42" y="39" width="28" height="6" rx="2" fill="#1D35A8" />
            <rect x="54" y="39" width="4" height="27" fill="#FACC15" />
            <rect x="44" y="52" width="24" height="4" fill="#FACC15" />
          </g>

          {/* Gift 2: Emerald Green box with Red ribbon */}
          <g transform="rotate(8 82 58)">
            <rect x="70" y="48" width="24" height="23" rx="3.5" fill="#16A34A" />
            <rect x="68" y="45" width="28" height="5.5" rx="2" fill="#15803D" />
            <rect x="80" y="45" width="4" height="26" fill="#EF4444" />
            <rect x="70" y="57" width="24" height="3.8" fill="#EF4444" />
          </g>

          {/* Gift 3: Gold top mini gift */}
          <g transform="rotate(-5 74 36)">
            <rect x="64" y="30" width="18" height="16" rx="3" fill="#FACC15" />
            <rect x="62.5" y="28" width="21" height="4.5" rx="1.8" fill="#EAB308" />
            <rect x="71.5" y="28" width="3" height="18" fill="#DC2626" />
          </g>

          {/* Gift 4: Red & White front mini gift */}
          <g>
            <rect x="88" y="58" width="20" height="18" rx="3" fill="#EF4444" />
            <rect x="86.5" y="55.5" width="23" height="4.5" rx="1.8" fill="#B91C1C" />
            <rect x="96.5" y="55.5" width="3" height="20.5" fill="#FFFFFF" />
          </g>

          {/* Santa Claus seated inside the sleigh */}
          <g>
            {/* Waving Left Arm */}
            <motion.g
              animate={sleighWaveAnim}
              transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '118px 63px' }}
            >
              <path
                d="M118 64 C112 53, 108 44, 106 38"
                stroke="#DC2626"
                strokeWidth="7.5"
                strokeLinecap="round"
              />
              <circle cx="105" cy="36" r="4.5" fill="#FFFFFF" />
            </motion.g>

            {/* Santa Red Coat & Fur Trim */}
            <path
              d="M106 86 C106 62, 118 54, 132 54 C146 54, 152 64, 152 86 H106 Z"
              fill="#DC2626"
            />
            <rect x="112" y="75" width="38" height="5" rx="2" fill="#0F172A" />
            <rect x="129" y="74" width="7" height="7" rx="1.5" stroke="#FACC15" strokeWidth="1.8" />

            {/* Santa Face & Rosy Cheek */}
            <circle cx="131" cy="40" r="11.5" fill="#FDBA74" />
            <circle cx="136" cy="41.5" r="2.3" fill="#FB7185" opacity="0.6" />
            <circle cx="135.5" cy="37.5" r="1.4" fill="#0F172A" />
            <circle cx="140.5" cy="39.5" r="2" fill="#EF4444" />

            {/* Fluffy White Beard */}
            <path
              d="M119 42 C119 54, 127 60, 136 58 C142 56, 144 48, 141 42 C136 45, 126 45, 119 42 Z"
              fill="#FFFFFF"
            />

            {/* Santa Hat & Pom-Pom */}
            <path
              d="M119 34 C121 21, 133 17, 143 22 C145 25, 144 29, 141 33 H119 Z"
              fill="#DC2626"
            />
            <rect x="118" y="31" width="25" height="5.5" rx="2.75" fill="#FFFFFF" />
            <circle cx="115" cy="24" r="3.6" fill="#FFFFFF" />

            {/* Forward Arm Holding Reins */}
            <path
              d="M136 65 L154 71"
              stroke="#B91C1C"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <circle cx="155.5" cy="71" r="4.2" fill="#FFFFFF" />
          </g>

          {/* Sleigh Outer Crimson Shell */}
          <path
            d="M34 52 C42 52, 46 66, 62 72 L120 72 C132 72, 144 64, 156 64 C164 64, 168 72, 162 84 C156 96, 138 106, 116 106 L52 106 C38 106, 30 94, 30 78 C30 64, 30 52, 34 52 Z"
            fill="#DC2626"
          />
          {/* Sleigh Upper Decorative Gold Rim & Blue Accent Stripe */}
          <path
            d="M34 52 C42 52, 46 66, 62 72 L120 72 C132 72, 144 64, 156 64"
            stroke="#FACC15"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M44 92 H138"
            stroke="#2548E8"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M44 92 H138"
            stroke="#FACC15"
            strokeWidth="1.2"
            strokeDasharray="6 5"
            strokeLinecap="round"
          />

          {/* Sleigh Runner Struts */}
          <path
            d="M64 106 L58 118 M124 106 L128 118"
            stroke="#B45309"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Curved Metallic Gold Sleigh Runner */}
          <path
            d="M28 118 L148 118 C164 118, 174 108, 170 97 C167 90, 158 92, 160 98"
            stroke="#D97706"
            strokeWidth="4.8"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M30 117 L148 117 C162 117, 171 108, 168 98"
            stroke="#FACC15"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Sleigh Prow Harness Ring */}
        <circle cx="162" cy="79" r="2.6" fill="#FACC15" stroke="#92400E" strokeWidth="1" />

        {/* TAUT HARNESS REINS & TRACES LOCKED FROM SANTA & SLEIGH PROW TO BOTH REINDEER COLLARS */}
        {/* Upper leather rein: Santa's hand (155.5, 71) -> Back Reindeer collar top (248, 54) -> Lead Reindeer collar top (343, 56) */}
        <path
          d="M155.5 71 Q 200 66, 248 54 Q 296 65, 343 56"
          stroke="#D97706"
          strokeWidth="2.1"
          strokeLinecap="round"
          fill="none"
        />

        {/* BACK / SECOND ANIMATED LITTLE REINDEER (leading in front of sleigh) */}
        <g transform="translate(205, 30)">
          <motion.g
            animate={backReindeerMotion}
            transition={{ duration: 0.56, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '42px 34px' }}
          >
            {/* Antlers */}
            <path
              d="M52 16 C48 6, 42 4, 38 6 M46 9 L48 2 M56 15 C58 6, 63 3, 68 5 M60 8 L62 1"
              stroke="#78350F"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            {/* Ear & Tail */}
            <ellipse cx="45" cy="19" rx="4" ry="2.2" transform="rotate(-20 45 19)" fill="#92400E" />
            <path d="M12 31 L5 25 L13 27 Z" fill="#FDE68A" />

            {/* Animated Hind Legs */}
            <motion.g
              animate={hindLegSwing}
              transition={{ duration: 0.45, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '24px 37px' }}
            >
              <path
                d="M20 37 L13 54 M28 37 L33 53"
                stroke="#854D0E"
                strokeWidth="3.3"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Animated Front Legs */}
            <motion.g
              animate={frontLegSwing}
              transition={{ duration: 0.45, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '45px 37px' }}
            >
              <path
                d="M42 37 L38 53 M49 36 L58 49"
                stroke="#854D0E"
                strokeWidth="3.3"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Body & Neck */}
            <path
              d="M14 33 C14 25, 24 24, 36 25 L44 25 L48 16 L56 16 L54 27 C56 32, 52 38, 45 39 L22 39 C16 39, 14 36, 14 33 Z"
              fill="#A16207"
            />
            {/* Head & Snout */}
            <ellipse cx="56" cy="19" rx="7" ry="5" fill="#A16207" />
            <circle cx="62.2" cy="18.5" r="2.1" fill="#1E293B" />
            <circle cx="55.5" cy="17.5" r="1.2" fill="#0F172A" />

            {/* Red & Gold Harness Collar + Top Rein Ring */}
            <path d="M43 24 L49 34" stroke="#DC2626" strokeWidth="3.3" strokeLinecap="round" />
            <circle cx="43" cy="24" r="2" fill="#FACC15" />
            <circle cx="47.5" cy="34" r="2.5" fill="#FACC15" />
          </motion.g>
        </g>

        {/* LEAD / FRONT ANIMATED LITTLE REINDEER (RUDOLPH, leading at the front) */}
        <g transform="translate(298, 32)">
          <motion.g
            animate={frontReindeerMotion}
            transition={{ duration: 0.56, repeat: Infinity, ease: 'easeInOut', delay: 0.14 }}
            style={{ transformOrigin: '42px 35px' }}
          >
            {/* Antlers */}
            <path
              d="M55 16 C51 5, 45 3, 40 5 M49 8 L51 1 M59 15 C62 5, 67 2, 72 4 M64 7 L66 0"
              stroke="#78350F"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Ear & Tail */}
            <ellipse cx="48" cy="19" rx="4.2" ry="2.2" transform="rotate(-18 48 19)" fill="#92400E" />
            <path d="M12 32 L5 26 L14 27 Z" fill="#FDE68A" />

            {/* Animated Hind Legs */}
            <motion.g
              animate={hindLegSwing}
              transition={{ duration: 0.45, repeat: Infinity, ease: 'easeInOut', delay: 0.14 }}
              style={{ transformOrigin: '24px 38px' }}
            >
              <path
                d="M20 38 L13 56 M29 38 L34 55"
                stroke="#92400E"
                strokeWidth="3.4"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Animated Front Legs */}
            <motion.g
              animate={frontLegSwing}
              transition={{ duration: 0.45, repeat: Infinity, ease: 'easeInOut', delay: 0.14 }}
              style={{ transformOrigin: '47px 38px' }}
            >
              <path
                d="M44 38 L40 56 M52 37 L62 50"
                stroke="#92400E"
                strokeWidth="3.4"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Body & Neck */}
            <path
              d="M14 34 C14 25, 25 24, 38 25 L46 25 L51 15 L59 16 L56 28 C58 33, 54 40, 47 40 L22 40 C16 40, 14 37, 14 34 Z"
              fill="#B45309"
            />
            {/* Belly highlight */}
            <path
              d="M23 39 C31 40, 40 40, 45 38 C40 36, 30 36, 23 39 Z"
              fill="#FDE68A"
              opacity="0.72"
            />

            {/* Head & Glowing Classic Red Nose */}
            <ellipse cx="59" cy="19.5" rx="7.5" ry="5.2" fill="#B45309" />
            <motion.circle
              cx="66.5"
              cy="19"
              r="5.2"
              fill="#EF4444"
              animate={prefersReducedMotion ? undefined : { opacity: [0.18, 0.48, 0.18] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle cx="66.5" cy="19" r="2.7" fill="#EF4444" />
            <circle cx="58.5" cy="18" r="1.3" fill="#0F172A" />

            {/* Harness Collar, Top Rein Ring & Bell */}
            <path d="M45 24 L51 35" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="45" cy="24" r="2.1" fill="#FACC15" />
            <circle cx="49" cy="35" r="2.7" fill="#FACC15" />
          </motion.g>
        </g>

        {/* Lower Pulling Trace Strap: Sleigh Prow (162, 79) -> Back Reindeer Bell (252.5, 64) -> Lead Reindeer Bell (347, 67) */}
        <path
          d="M162 79 Q 208 72, 252.5 64 Q 300 68, 347 67"
          stroke="#B45309"
          strokeWidth="2.1"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="252.5" cy="64" r="2.5" fill="#FACC15" />
        <circle cx="347" cy="67" r="2.7" fill="#FACC15" />
      </svg>
    </motion.div>
  );
};

