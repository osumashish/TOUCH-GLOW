import React from 'react';

interface TgLogoProps {
  className?: string;
  variant?: 'full' | 'icon' | 'header';
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const TgLogo: React.FC<TgLogoProps> = ({
  className = '',
  variant = 'full',
  size = 'md',
}) => {
  const sizeClasses = {
    sm: 'h-10',
    md: 'h-14',
    lg: 'h-20',
    xl: 'h-28',
  };

  const iconSizes = {
    sm: 36,
    md: 48,
    lg: 72,
    xl: 96,
  };

  const currentSize = iconSizes[size];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* SVG Vector Monogram */}
      <svg
        width={currentSize}
        height={currentSize}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_2px_10px_rgba(212,175,55,0.4)] flex-shrink-0"
      >
        <defs>
          <linearGradient id="tgGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F2D28A" />
            <stop offset="45%" stopColor="#D4AF37" />
            <stop offset="70%" stopColor="#C99A3D" />
            <stop offset="100%" stopColor="#8A6711" />
          </linearGradient>

          <linearGradient id="tgInnerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.05" />
          </linearGradient>

          <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Decorative Circular Ring */}
        <circle
          cx="100"
          cy="100"
          r="92"
          stroke="url(#tgGoldGrad)"
          strokeWidth="3.5"
          className="animate-pulse-slow"
        />

        {/* Inner Thin Dotted Decorative Ring */}
        <circle
          cx="100"
          cy="100"
          r="84"
          stroke="url(#tgGoldGrad)"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />

        {/* Inner Soft Gradient Fill */}
        <circle cx="100" cy="100" r="82" fill="url(#tgInnerGrad)" />

        {/* Top Flourish / Crown Accent */}
        <path
          d="M 100 12 C 103 22, 115 24, 125 20 C 115 28, 105 28, 100 35 C 95 28, 85 28, 75 20 C 85 24, 97 22, 100 12 Z"
          fill="url(#tgGoldGrad)"
        />
        <circle cx="100" cy="18" r="3" fill="url(#tgGoldGrad)" />

        {/* Bottom Ornamental Flourish / Leaves */}
        <path
          d="M 100 188 C 105 176, 120 174, 130 178 C 118 170, 108 172, 100 164 C 92 172, 82 170, 70 178 C 80 174, 95 176, 100 188 Z"
          fill="url(#tgGoldGrad)"
        />
        <circle cx="100" cy="180" r="3" fill="url(#tgGoldGrad)" />

        {/* Left Floral Scroll */}
        <path
          d="M 12 100 C 24 95, 26 80, 20 70 C 28 80, 26 92, 34 100 C 26 108, 28 120, 20 130 C 26 120, 24 105, 12 100 Z"
          fill="url(#tgGoldGrad)"
        />

        {/* Right Floral Scroll */}
        <path
          d="M 188 100 C 176 95, 174 80, 180 70 C 172 80, 174 92, 166 100 C 174 108, 172 120, 180 130 C 174 120, 176 105, 188 100 Z"
          fill="url(#tgGoldGrad)"
        />

        {/* TG Monogram Letters - Intertwined Luxury Calligraphy Style */}
        <g filter="url(#goldGlow)">
          {/* T Letter */}
          <path
            d="M 52 68 C 65 62, 120 60, 132 66 C 122 72, 106 73, 98 82 C 95 90, 94 112, 94 135 C 94 145, 90 148, 82 144 C 84 138, 86 115, 86 85 C 72 85, 62 82, 52 68 Z"
            fill="url(#tgGoldGrad)"
          />

          {/* G Letter */}
          <path
            d="M 148 80 C 130 65, 96 72, 85 96 C 75 118, 86 142, 115 146 C 138 149, 150 135, 150 116 C 150 114, 120 114, 120 120 C 120 123, 138 123, 138 124 C 137 136, 126 139, 114 138 C 96 136, 92 118, 97 104 C 103 88, 124 76, 142 86 C 146 88, 148 83, 148 80 Z"
            fill="url(#tgGoldGrad)"
          />
        </g>
      </svg>

      {/* Brand Typography */}
      {variant !== 'icon' && (
        <div className="flex flex-col justify-center">
          <span className="font-serif tracking-[0.18em] font-bold text-transparent bg-clip-text bg-gold-gradient text-xl sm:text-2xl leading-none">
            TOUCH & GLOW
          </span>
          <span className="text-[9px] sm:text-[11px] tracking-[0.3em] text-blush font-sans font-medium uppercase mt-1">
            MAKEUP | HAIR | NAILS | SKIN
          </span>
        </div>
      )}
    </div>
  );
};
