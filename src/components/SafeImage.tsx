import { useState } from 'react';
import { Camera } from 'lucide-react';
import { isSafeAssetUrl } from '../utils/validation';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  containerBgClass?: string;
  fallbackTitle?: string;
  fallbackNote?: string;
  aspectClass?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerBgClass = 'bg-[#101C35]/5',
  fallbackTitle = 'Photograph awaiting upload',
  fallbackNote = 'Verified imagery can be added from the Admin CMS.',
  aspectClass = 'aspect-[4/3]',
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const validSrc = src.trim() && isSafeAssetUrl(src) ? src.trim() : '';

  if (!validSrc || failed) {
    return (
      <div
        className={`${aspectClass} w-full bg-[#F6F7FA] border border-[#D9DEE7] flex flex-col items-center justify-center px-6 py-8 text-center`}
        role="img"
        aria-label={alt}
      >
        <div className="w-11 h-11 rounded-md bg-white border border-[#D9DEE7] flex items-center justify-center mb-3 text-[#26354D]">
          <Camera className="w-5 h-5" aria-hidden="true" />
        </div>
        <p className="text-sm font-semibold text-[#101C35] max-w-xs leading-snug">
          {fallbackTitle}
        </p>
        <p className="text-xs text-[#4E5D75] mt-1.5 max-w-xs leading-relaxed">
          {fallbackNote}
        </p>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full overflow-hidden ${containerBgClass}`}>
      <img
        src={validSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={loading}
        onError={() => setFailed(true)}
        className={className}
      />
    </div>
  );
}
