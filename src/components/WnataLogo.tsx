import React, { useId } from 'react';

interface WnataLogoProps {
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const WnataLogo: React.FC<WnataLogoProps> = ({
  showTagline = false,
  size = 'md',
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const gradId = `wnata-orange-grad-${uid}`;
  const highlightId = `wnata-glass-shine-${uid}`;

  const dimensions =
    size === 'sm'
      ? { iconW: 34, iconH: 26, textSize: 'text-lg', taglineSize: 'text-[10px]' }
      : size === 'lg'
        ? { iconW: 54, iconH: 40, textSize: 'text-2xl', taglineSize: 'text-xs' }
        : { iconW: 40, iconH: 30, textSize: 'text-xl', taglineSize: 'text-[11px]' };

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={dimensions.iconW}
        height={dimensions.iconH}
        viewBox="0 0 140 104"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_4px_14px_rgba(255,95,0,0.3)]"
      >
        <defs>
          <linearGradient id={gradId} x1="8" y1="6" x2="132" y2="98" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF3D00" />
            <stop offset="52%" stopColor="#FF7A00" />
            <stop offset="100%" stopColor="#FFB347" />
          </linearGradient>
          <linearGradient id={highlightId} x1="20" y1="0" x2="100" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M6 10H36C41 10 44 13 47 19L63 54C69 67 77 77 88 81C74 93 53 96 38 83C28 74 22 61 15 44L4 17C2.5 13 4 10 6 10Z"
          fill={`url(#${gradId})`}
        />
        <path
          d="M49 10H78C83 10 86 13 89 19L105 54C111 67 119 77 130 81C116 93 95 96 80 83C70 74 64 61 57 44L46 17C44.5 13 46 10 49 10Z"
          fill={`url(#${gradId})`}
        />
        <path
          d="M95 10H134C137.5 10 139.2 14 137.4 17L120.5 44.5C118.6 47.6 114.2 47.6 112.4 44.5L92.5 17C90.6 14 92.2 10 95 10Z"
          fill={`url(#${gradId})`}
        />
        <path
          d="M9 12H35C39 12 42 15 45 20L52 36C44 26 32 18 9 12Z"
          fill={`url(#${highlightId})`}
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-[0.14em] text-slate-900 dark:text-white whitespace-nowrap ${dimensions.textSize}`}
        >
          WN<span className="text-wnata-gradient">Λ</span>T<span className="text-wnata-gradient">Λ</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-slate-600 dark:text-zinc-400 font-medium tracking-wide whitespace-nowrap ${dimensions.taglineSize}`}
          >
            One Platform for Better Education
          </span>
        )}
      </div>
    </div>
  );
};
