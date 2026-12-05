import { useState } from 'react';

interface HeartcodeIconProps {
  className?: string;
}

/**
 * Crisp inline vector rendering of Heartcode Technologies' geometric </> heart emblem
 * for compact navigation bars and dark surfaces.
 */
export function HeartcodeIcon({ className = 'w-7 h-7' }: HeartcodeIconProps) {
  return (
    <svg
      viewBox="0 0 64 58"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hc-brand-grad" x1="4" y1="8" x2="60" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0057FF" />
          <stop offset="52%" stopColor="#5D22D8" />
          <stop offset="100%" stopColor="#E6007A" />
        </linearGradient>
      </defs>
      {/* Left heart curve + lower left arm */}
      <path
        d="M32 54.5L10.5 33.4C4.2 27.2 4.2 17 10.5 10.8C16.2 5.2 25.2 4.8 31.3 9.7L27.2 14.8C23.5 11.9 18 12.2 14.6 15.6C10.9 19.3 10.9 25.3 14.6 29L32 46.1L49.4 29C53.1 25.3 53.1 19.3 49.4 15.6C45.8 12 40.1 11.9 36.4 15.3L28.8 39.2L23.2 37.4L31.4 11.7C31.7 10.7 32.3 9.9 33.1 9.2C39.2 4.4 48.1 4.9 53.7 10.6C60 16.9 59.9 27.1 53.6 33.4L32 54.5Z"
        fill="url(#hc-brand-grad)"
      />
      {/* Code brackets < > */}
      <path
        d="M23.5 21.5L16.5 26.5L22.5 31.2L20.3 34.4L11.2 27.3C10.5 26.7 10.5 25.7 11.2 25.1L21.3 17.8L23.5 21.5Z"
        fill="url(#hc-brand-grad)"
      />
      <path
        d="M38.2 21.3L45.2 26.4L39 31.3L41.4 34.5L50.8 27.2C51.5 26.6 51.5 25.6 50.8 25L40.4 17.6L38.2 21.3Z"
        fill="url(#hc-brand-grad)"
      />
    </svg>
  );
}

interface OfficialLogoCardProps {
  className?: string;
}

/**
 * Displays the official uploaded Heartcode Technologies logo asset with a mandatory
 * styled fallback container per Zero-Broken-Image Policy.
 */
export function OfficialHeartcodeLogo({ className = '' }: OfficialLogoCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-white border border-slate-200 rounded-xl p-8 text-center ${className}`}
      >
        <HeartcodeIcon className="w-16 h-16 mb-3" />
        <span className="font-display font-extrabold text-xl tracking-tight text-[#071642]">
          HEARTCODE
        </span>
        <span className="font-display font-semibold text-xs tracking-[0.28em] text-[#071642] mt-1">
          TECHNOLOGIES
        </span>
      </div>
    );
  }

  return (
    <div className={`bg-white border border-slate-200 rounded-xl overflow-hidden ${className}`}>
      <img
        src="/assets/aistudio/file_00000000cba481f4afa7e06a0b78e8ef_86f57326.png"
        alt="Heartcode Technologies official logo"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-full h-auto object-contain block"
      />
    </div>
  );
}
