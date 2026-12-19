import React from 'react';

interface WhiteYMLogoProps {
  className?: string;
  size?: number;
  title?: string;
  withSantaHat?: boolean;
}

/**
 * Pure White (#FFFFFF) vector monogram matching Yann Mbatchou's official YM emblem:
 * Serif "Y" intertwined with the sweeping arched "M" bridge and serif bases.
 * Optional festive Santa hat spanning cleanly over the entire crown of the "M".
 */
export const WhiteYMLogo: React.FC<WhiteYMLogoProps> = ({
  className = '',
  size = 40,
  title = 'Logo YM Yann Mbatchou',
  withSantaHat = false,
}) => {
  const height = withSantaHat ? Math.round(size * 0.82) : Math.round(size * 0.62);
  const viewBox = withSantaHat ? '0 -44 216 174' : '0 0 210 130';

  return (
    <svg
      width={size}
      height={height}
      viewBox={viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={title}
    >
      {/* Left Letter: Serif Y */}
      <path
        d="M10 14H56V21C49 21 46 24 49 32L67 70L85 31C88 24 85 21 77 21V14H111V21C102 21 98 25 93 36L73 78V106C73 114 76 117 85 117V123H35V117C44 117 47 114 47 106V79L24 33C19 24 16 21 10 21V14Z"
        fill="#FFFFFF"
      />
      {/* Interlocking Sweeping Arch & Serif M */}
      <path
        d="M36 96C50 57 77 32 117 20C143 12 169 10 198 10V17C188 18 185 22 185 31V105C185 114 188 117 197 117V123H149V117C158 117 161 114 161 105V35L118 122H112L94 61C82 70 67 84 56 105L36 96ZM118 33L131 85L156 32C143 32 130 32 118 33Z"
        fill="#FFFFFF"
      />

      {/* Festive Santa Hat covering/capping the entire "M" */}
      {withSantaHat && (
        <g aria-hidden="true">
          {/* Red Cap Body */}
          <path
            d="M95 10C102 -20 128 -40 156 -38C178 -36 193 -22 200 -8L187 -2C177 -13 166 -15 152 -12C155 -2 170 4 195 7L197 13H95V10Z"
            fill="#DC2626"
          />
          {/* Subtle fold highlight/shadow on cap */}
          <path
            d="M152 -12C166 -15 177 -13 187 -2L194 7C172 5 157 -1 152 -12Z"
            fill="#B91C1C"
          />
          {/* Wide Fluffy White Fur Brim covering the entire crown width of M */}
          <path
            d="M89 15C89 8 95 4 103 5C110 2 120 2 128 5C138 1 151 1 160 5C170 2 181 2 190 5C198 4 205 8 205 15C205 22 198 26 190 24C181 27 170 27 161 24C151 27 138 27 128 24C119 27 109 27 102 24C94 26 89 22 89 15Z"
            fill="#FFFFFF"
            stroke="#E2E8F0"
            strokeWidth="1.5"
          />
          {/* White Pompom */}
          <circle
            cx="203"
            cy="-7"
            r="10.5"
            fill="#FFFFFF"
            stroke="#E2E8F0"
            strokeWidth="1.5"
          />
        </g>
      )}
    </svg>
  );
};
