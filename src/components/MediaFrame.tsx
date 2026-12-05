import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
}

/**
 * Resilient media wrapper enforcing referrerPolicy="no-referrer" and a styled
 * pink-and-white architectural fallback container per Zero-Broken-Image Policy.
 */
export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  fallbackTitle,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FFF0F6] via-white to-[#EEF4FF] p-6 text-center ${className}`}
      >
        <ImageIcon className="w-8 h-8 text-[#D9046B] mb-2" aria-hidden="true" />
        <span className="font-display font-semibold text-sm text-[#0B1538]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#FFF2F7] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={imgClassName}
      />
    </div>
  );
}
