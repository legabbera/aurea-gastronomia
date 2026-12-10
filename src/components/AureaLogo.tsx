import React from 'react';

interface AureaLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const AureaLogo: React.FC<AureaLogoProps> = ({
  size = 'md',
  showTagline = false,
}) => {
  const dims =
    size === 'lg'
      ? 'h-20 w-20'
      : size === 'sm'
        ? 'h-9 w-9'
        : 'h-12 w-12';

  const titleSize =
    size === 'lg'
      ? 'text-4xl tracking-[0.22em]'
      : size === 'sm'
        ? 'text-lg tracking-[0.16em]'
        : 'text-2xl tracking-[0.18em]';

  return (
    <div className="inline-flex items-center gap-3.5 select-none">
      <svg
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${dims} shrink-0`}
        aria-hidden="true"
      >
        {/* Aro minimalista dourado */}
        <circle
          cx="40"
          cy="40"
          r="36"
          stroke="#C59B27"
          strokeWidth="1.5"
          strokeOpacity="0.85"
        />
        <circle
          cx="40"
          cy="40"
          r="31"
          stroke="#C59B27"
          strokeWidth="0.6"
          strokeOpacity="0.35"
        />
        {/* Folha gastronômica estilizada + talher central */}
        <path
          d="M40 16C48 24 53 33 53 43C53 51 47.2 57 40 57C32.8 57 27 51 27 43C27 33 32 24 40 16Z"
          stroke="#C59B27"
          strokeWidth="1.8"
          fill="#C59B27"
          fillOpacity="0.08"
        />
        {/* Haste / Faca minimalista */}
        <path
          d="M40 20V63"
          stroke="#F5F2EB"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Nervuras sutis */}
        <path
          d="M40 35L47 29M40 43L33 37M40 48L46 43"
          stroke="#C59B27"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeOpacity="0.8"
        />
      </svg>

      <div className="flex flex-col">
        <span
          className={`font-serif-display font-semibold uppercase text-[#F5F2EB] ${titleSize}`}
        >
          AUREA
        </span>
        <span
          className={`font-sans uppercase tracking-[0.34em] text-[#C59B27] ${
            size === 'lg' ? 'text-xs mt-1' : size === 'sm' ? 'text-[9px]' : 'text-[10px]'
          }`}
        >
          Gastronomia
        </span>
        {showTagline && (
          <span className="mt-2 font-serif-display text-xs italic text-[#A39E93]">
            Alta Cozinha Contemporânea &amp; Coquetelaria
          </span>
        )}
      </div>
    </div>
  );
};
