import { useEffect, useState } from 'react';
import type { AnggotaTim } from '../types/kkm';
import { MediaSlot } from './MediaSlot';

interface MemberIdCardProps {
  member: AnggotaTim;
  onSelect: (member: AnggotaTim) => void;
  className?: string;
  isClone?: boolean;
  eager?: boolean;
}

export function MemberIdCard({
  member,
  onSelect,
  className = '',
  isClone = false,
  eager = false,
}: MemberIdCardProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [member.image]);

  const trimmedSrc = member.image?.trim() ?? '';
  const hasValidImage = Boolean(trimmedSrc) && !hasError;

  return (
    <button
      type="button"
      aria-hidden={isClone || undefined}
      tabIndex={isClone ? -1 : undefined}
      aria-label={isClone ? undefined : `${member.name} — ${member.role}`}
      onClick={() => onSelect(member)}
      draggable={false}
      className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#16241C]/12 bg-white text-left shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:ring-2 hover:ring-[#1E5631]/30 focus:outline-none focus:ring-2 focus:ring-[#1E5631]/40 ${className}`}
    >
      {hasValidImage ? (
        <div className="aspect-[1135/1600] w-full shrink-0 overflow-hidden bg-white">
          <img
            src={trimmedSrc}
            alt={`${member.name} — ${member.role}`}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            draggable={false}
            onError={() => setHasError(true)}
            className="h-full w-full object-cover"
          />
        </div>
      ) : (
        <>
          <div className="aspect-[1135/1600] w-full shrink-0 overflow-hidden bg-white">
            <MediaSlot
              src=""
              alt={`${member.name} — ${member.role}`}
              label={`Foto ${member.division}`}
              hint={member.imageHint ?? 'Rasio 3:4 · WebP'}
              variant="avatar"
              initials={member.initials}
              className="border-0"
            />
          </div>

          <div className="flex min-h-[108px] flex-1 flex-col justify-start border-t border-[#16241C]/8 bg-white px-4 py-3.5">
            <span className="block text-[11px] font-semibold tracking-wide text-[#B07D32]">
              {member.role}
            </span>
            <h3 className="mt-0.5 line-clamp-1 text-sm font-bold text-[#16241C] transition-colors group-hover:text-[#1E5631] sm:text-base">
              {member.name}
            </h3>
            <p className="mt-1 line-clamp-2 text-xs leading-snug text-[#52665A]">
              {member.major}
            </p>
          </div>
        </>
      )}
    </button>
  );
}
