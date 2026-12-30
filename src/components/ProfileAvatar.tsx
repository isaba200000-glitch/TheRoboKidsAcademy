import { useState } from 'react';
import { getInitials, isSafeAssetUrl } from '../utils/validation';

interface ProfileAvatarProps {
  name: string;
  photoUrl: string;
  tone?: 'cobalt' | 'navy';
  size?: 'md' | 'lg';
  objectPositionClass?: string;
}

export function ProfileAvatar({
  name,
  photoUrl,
  tone = 'navy',
  size = 'lg',
  objectPositionClass = 'object-top',
}: ProfileAvatarProps) {
  const [failed, setFailed] = useState(false);
  const validUrl = photoUrl.trim() && isSafeAssetUrl(photoUrl) ? photoUrl.trim() : '';

  const sizeClass =
    size === 'md' ? 'w-16 h-16 sm:w-18 sm:h-18 rounded-lg' : 'w-28 h-32 sm:w-32 sm:h-36 rounded-xl';

  if (validUrl && !failed) {
    return (
      <div
        className={`${sizeClass} overflow-hidden bg-[#F6F7FA] border border-[#D9DEE7] shrink-0`}
      >
        <img
          src={validUrl}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${objectPositionClass}`}
        />
      </div>
    );
  }

  const bgClass =
    tone === 'cobalt'
      ? 'bg-[#26354D] text-white border-[#C5A15B]/50'
      : 'bg-[#101C35] text-[#C5A15B] border-[#C5A15B]/60';

  return (
    <div
      className={`${sizeClass} border flex items-center justify-center shrink-0 font-display text-2xl font-bold tracking-tight ${bgClass}`}
      aria-label={`Portrait placeholder for ${name}`}
    >
      {getInitials(name)}
    </div>
  );
}
