import React from 'react';

interface WhiteYMLogoProps {
  className?: string;
  size?: number;
  title?: string;
}

/**
 * Pure White (#FFFFFF) vector monogram matching Yann Mbatchou's official YM emblem:
 * Serif "Y" intertwined with the sweeping arched "M" bridge and serif bases.
 */
export const WhiteYMLogo: React.FC<WhiteYMLogoProps> = ({
  className = '',
  size = 40,
  title = 'Logo YM Yann Mbatchou',
}) => {
  const height = Math.round(size * 0.62);
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 210 130"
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
    </svg>
  );
};
