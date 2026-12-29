import { useEffect, useState } from 'react';
import { Camera, ImagePlus, UserRound } from 'lucide-react';

export type MediaSlotVariant = 'landscape' | 'portrait' | 'square' | 'avatar';

interface MediaSlotProps {
  src?: string | null;
  alt: string;
  label: string;
  hint?: string;
  variant?: MediaSlotVariant;
  className?: string;
  imgClassName?: string;
  contentClassName?: string;
  showOverlayGradient?: boolean;
  initials?: string;
  compact?: boolean;
  eager?: boolean;
  frameless?: boolean;
}

export function MediaSlot({
  src,
  alt,
  label,
  hint,
  variant = 'landscape',
  className = '',
  imgClassName = '',
  contentClassName = '',
  showOverlayGradient = false,
  initials,
  compact = false,
  eager = false,
  frameless = false,
}: MediaSlotProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const trimmedSrc = src?.trim() ?? '';
  const shouldShowImage = Boolean(trimmedSrc) && !hasError;

  const renderPlaceholderIcon = () => {
    const iconSize = compact ? 'h-4 w-4' : 'h-6 w-6';
    if (variant === 'avatar') {
      return (
        <UserRound
          className={`${iconSize} text-[#1E5631] transition-transform duration-300 group-hover:scale-105`}
        />
      );
    }
    if (variant === 'landscape') {
      return (
        <Camera
          className={`${iconSize} text-[#1E5631] transition-transform duration-300 group-hover:scale-105`}
        />
      );
    }
    return (
      <ImagePlus
        className={`${iconSize} text-[#1E5631] transition-transform duration-300 group-hover:scale-105`}
      />
    );
  };

  const containerSurface = frameless
    ? 'bg-transparent'
    : 'border border-[#1E5631]/15 bg-gradient-to-br from-[#EDF2EC] to-[#E2EAE0]';

  return (
    <div className={`relative h-full w-full overflow-hidden ${containerSurface} ${className}`}>
      {shouldShowImage ? (
        <img
          src={trimmedSrc}
          alt={alt}
          loading={eager ? undefined : 'lazy'}
          decoding="async"
          draggable={false}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          className="relative flex h-full w-full flex-col items-center justify-center text-center"
          role="img"
          aria-label={`${label}${hint ? ` — ${hint}` : ''}`}
        >
          {/* Subtle inner dashed border for large slots */}
          {!compact && !frameless && (
            <div className="pointer-events-none absolute inset-2.5 rounded-[inherit] border border-dashed border-[#1E5631]/20 transition-colors duration-300 group-hover:border-[#1E5631]/35" />
          )}

          {/* Placeholder content */}
          <div
            className={`relative z-10 flex h-full w-full flex-col items-center justify-center px-4 ${contentClassName}`}
          >
            {compact ? (
              variant === 'avatar' && initials ? (
                <span className="font-display text-lg font-semibold leading-none text-[#1E5631]">
                  {initials}
                </span>
              ) : (
                renderPlaceholderIcon()
              )
            ) : (
              <>
                {variant === 'avatar' && initials ? (
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#1E5631]/20 bg-[#1E5631]/12 transition-transform duration-300 group-hover:scale-105">
                    <span className="font-display text-3xl font-semibold text-[#1E5631]">
                      {initials}
                    </span>
                    <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border border-[#1E5631]/15 bg-white text-[#1E5631] shadow-xs">
                      <UserRound className="h-3.5 w-3.5" />
                    </span>
                  </div>
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#1E5631]/15 bg-white/90 text-[#1E5631] shadow-xs transition-all duration-300 group-hover:-translate-y-0.5 sm:h-14 sm:w-14">
                    {renderPlaceholderIcon()}
                  </div>
                )}

                <span className="mt-3 max-w-[90%] font-sans text-xs font-medium leading-snug text-[#16241C] sm:text-[13px]">
                  {label}
                </span>

                {hint && (
                  <span className="mt-1 max-w-[92%] font-mono text-[10px] leading-snug text-[#5A7063] sm:text-[11px]">
                    {hint}
                  </span>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {showOverlayGradient && shouldShowImage && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#16241C]/55 via-transparent to-transparent" />
      )}
    </div>
  );
}
