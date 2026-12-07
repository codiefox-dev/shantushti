import React from 'react';

function GlassesMark({ strokeColor, className = '' }) {
  return (
    <svg
      viewBox="0 0 64 26"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Outer temple end-pieces */}
      <path
        d="M3 8.5 H7 M57 8.5 H61"
        stroke={strokeColor}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Left lens frame */}
      <path
        d="M7 8 C7 5.8 8.6 4.5 11.5 4.5 H24 C26.6 4.5 28 5.9 28 8.5 L27.2 15.2 C26.6 19.2 23.4 21.5 17.5 21.5 C11.6 21.5 8.4 19.2 7.6 15.2 Z"
        stroke={strokeColor}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Right lens frame */}
      <path
        d="M36 8.5 C36 5.9 37.4 4.5 40 4.5 H52.5 C55.4 4.5 57 5.8 57 8 L56.4 15.2 C55.6 19.2 52.4 21.5 46.5 21.5 C40.6 21.5 37.4 19.2 36.8 15.2 Z"
        stroke={strokeColor}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Raised keyhole saddle bridge */}
      <path
        d="M28 9.2 C30 7.2 34 7.2 36 9.2"
        stroke={strokeColor}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function EyeMark({ variant = 'dark', className = '' }) {
  const lidStroke = variant === 'light' ? '#FFFFFF' : '#092B57';
  const scleraFill = variant === 'light' ? 'rgba(255,255,255,0.12)' : '#FFFFFF';
  const outerIris = variant === 'light' ? '#7CC0F5' : '#1268B3';
  const innerIris = variant === 'light' ? '#3898E0' : '#2C87D6';
  const pupilFill = variant === 'light' ? '#072246' : '#092B57';

  return (
    <svg
      viewBox="0 0 64 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 14 C16 3.5 48 3.5 59 14 C48 24.5 16 24.5 5 14 Z"
        fill={scleraFill}
        stroke={lidStroke}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Subtle stronger upper lash line */}
      <path
        d="M5 14 C16 3.2 48 3.2 59 14"
        stroke={lidStroke}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle cx="32" cy="14" r="7.5" fill={outerIris} />
      <circle cx="32" cy="14" r="5.3" fill={innerIris} />
      <circle cx="32" cy="14" r="2.9" fill={pupilFill} />
      <circle cx="34.5" cy="11.5" r="1.4" fill="#FFFFFF" />
      <circle cx="29.6" cy="16.2" r="0.7" fill="#FFFFFF" fillOpacity="0.6" />
    </svg>
  );
}

export function LunarShadesLogo({ variant = 'dark', compact = false, inline = false }) {
  const textColor = variant === 'light' ? 'text-white' : 'text-navy';
  const subColor = variant === 'light' ? 'text-sky-tint/80' : 'text-ink-secondary';
  const strokeColor = variant === 'light' ? '#FFFFFF' : '#092B57';

  if (inline) {
    return (
      <div className="inline-flex items-center gap-1.5 sm:gap-2 select-none whitespace-nowrap">
        <GlassesMark
          strokeColor={strokeColor}
          className="h-3 w-7 sm:h-3.5 sm:w-8 shrink-0"
        />
        <div className="flex flex-col leading-none">
          <span
            className={`font-display text-[10px] sm:text-[11px] font-extrabold tracking-tight ${textColor}`}
          >
            LUNAR SHADES
          </span>
          {!compact && (
            <span
              className={`hidden sm:block mt-0.5 text-[7.5px] font-medium tracking-wider uppercase ${subColor}`}
            >
              See Better. Live Brighter.
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="inline-flex flex-col items-center select-none">
      <GlassesMark
        strokeColor={strokeColor}
        className={`${compact ? 'h-4 w-10' : 'h-5 w-12'} mb-1`}
      />
      <span
        className={`font-display font-extrabold tracking-tight leading-none ${
          compact ? 'text-[11px] sm:text-xs' : 'text-sm'
        } ${textColor}`}
      >
        LUNAR SHADES
      </span>
      {!compact && (
        <div className={`mt-1 flex items-center gap-1.5 text-[9px] font-medium ${subColor}`}>
          <span className="h-px w-3 bg-current opacity-40" />
          <span className="tracking-wide">See Better. Live Brighter.</span>
          <span className="h-px w-3 bg-current opacity-40" />
        </div>
      )}
    </div>
  );
}

export function ShantushtiLogo({ variant = 'dark', compact = false, inline = false }) {
  const textColor = variant === 'light' ? 'text-white' : 'text-navy';
  const subColor = variant === 'light' ? 'text-sky-tint/80' : 'text-ink-secondary';

  if (inline) {
    return (
      <div className="inline-flex items-center gap-1.5 sm:gap-2 select-none whitespace-nowrap">
        <EyeMark variant={variant} className="h-3.5 w-7 sm:h-4 sm:w-8 shrink-0" />
        <div className="flex flex-col leading-none">
          <span
            className={`font-display text-[10px] sm:text-[10.5px] font-extrabold tracking-tight ${textColor}`}
          >
            SHANTUSHTI
          </span>
          <span
            className={`font-display text-[7.5px] sm:text-[8px] font-bold tracking-[0.12em] mt-0.5 ${textColor}`}
          >
            EYE CENTRE
          </span>
          {!compact && (
            <span className={`hidden sm:block mt-0.5 text-[7.5px] font-medium ${subColor}`}>
              Dr. Abhishek Dagar
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="inline-flex flex-col items-center select-none">
      <EyeMark
        variant={variant}
        className={`${compact ? 'h-4 w-10' : 'h-5 w-12'} mb-1`}
      />
      <span
        className={`font-display font-extrabold tracking-tight leading-none ${
          compact ? 'text-[11px] sm:text-xs' : 'text-sm'
        } ${textColor}`}
      >
        SHANTUSHTI
      </span>
      <span
        className={`font-display font-bold tracking-[0.14em] leading-none mt-0.5 ${
          compact ? 'text-[8px] sm:text-[9px]' : 'text-[10px]'
        } ${textColor}`}
      >
        EYE CENTRE
      </span>
      {!compact && (
        <div className={`mt-1 flex items-center gap-1.5 text-[9px] font-medium ${subColor}`}>
          <span className="h-px w-2.5 bg-current opacity-40" />
          <span>Dr. Abhishek Dagar</span>
          <span className="h-px w-2.5 bg-current opacity-40" />
        </div>
      )}
    </div>
  );
}

export function PartnershipBrandLockup({ variant = 'dark', compact = true, inline = false }) {
  const dividerColor = variant === 'light' ? 'text-white/40' : 'text-navy/35';

  return (
    <div
      className={`inline-flex items-center ${
        inline ? 'gap-2 sm:gap-3' : 'flex-wrap justify-center gap-3 sm:gap-4'
      }`}
    >
      <LunarShadesLogo variant={variant} compact={compact} inline={inline} />
      <span
        aria-hidden="true"
        className={`font-display text-xs sm:text-sm font-medium select-none ${dividerColor}`}
      >
        ×
      </span>
      <ShantushtiLogo variant={variant} compact={compact} inline={inline} />
    </div>
  );
}
