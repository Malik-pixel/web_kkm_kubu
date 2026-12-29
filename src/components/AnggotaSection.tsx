import { useCallback, useEffect, useMemo, useRef } from 'react';
import { ChevronLeft, ChevronRight, Users } from 'lucide-react';
import type { AnggotaTim } from '../types/kkm';
import { MemberIdCard } from './MemberIdCard';

interface AnggotaSectionProps {
  members: AnggotaTim[];
  totalMembers: number;
  dplName?: string;
  isPaused?: boolean;
  onSelectMember: (member: AnggotaTim) => void;
  onViewAllMembers: () => void;
}

const SPEED_PX_PER_SEC = 40;
const DRAG_THRESHOLD_PX = 6;
const GAP_PX = 20; // matches gap-5

function wrapOffset(value: number, loopWidth: number): number {
  if (loopWidth <= 0) return 0;
  let result = value % loopWidth;
  if (result < 0) result += loopWidth;
  return result;
}

export function AnggotaSection({
  members,
  totalMembers,
  dplName,
  isPaused = false,
  onSelectMember,
  onViewAllMembers,
}: AnggotaSectionProps) {
  // Always start with core officers (Ketua, Sekretaris, Bendahara), followed by PDD, Humas, and Div Acara
  const orderedMembers = useMemo(() => {
    const core = members.filter((m) => m.isCore);
    const others = members.filter((m) => !m.isCore);
    return [...core, ...others];
  }, [members]);

  // Duplicate into 2 identical sets for a seamless infinite marquee
  const duplicatedMembers = useMemo(
    () => [
      ...orderedMembers.map((member) => ({ member, isClone: false })),
      ...orderedMembers.map((member) => ({ member, isClone: true })),
    ],
    [orderedMembers],
  );

  const metaRight = dplName?.trim()
    ? `${totalMembers} Mahasiswa · DPL ${dplName.trim()}`
    : `${totalMembers} Mahasiswa · Gampong Kubu`;

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const offsetRef = useRef(0);
  const loopWidthRef = useRef(0);
  const stepWidthRef = useRef(300);
  const stepTargetRef = useRef<number | null>(null);

  const isHoveredRef = useRef(false);
  const isFocusedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const isPausedPropRef = useRef(isPaused);
  const reducedMotionRef = useRef(false);

  const pointerStartXRef = useRef(0);
  const pointerStartOffsetRef = useRef(0);
  const activePointerIdRef = useRef<number | null>(null);
  const hasDraggedRef = useRef(false);
  const suppressNextClickRef = useRef(false);

  const rafIdRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const measureTrack = useCallback(() => {
    const track = trackRef.current;
    if (!track || orderedMembers.length === 0) return;

    const firstCard = track.children.item(0) as HTMLElement | null;
    const secondSetStart = track.children.item(orderedMembers.length) as HTMLElement | null;

    if (firstCard && secondSetStart) {
      loopWidthRef.current = secondSetStart.offsetLeft - firstCard.offsetLeft;
      stepWidthRef.current = firstCard.offsetWidth + GAP_PX;
    } else {
      loopWidthRef.current = track.scrollWidth / 2;
    }
  }, [orderedMembers.length]);

  const applyTransform = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const visualOffset =
      loopWidthRef.current > 0
        ? wrapOffset(offsetRef.current, loopWidthRef.current)
        : offsetRef.current;
    track.style.transform = `translate3d(${(-visualOffset).toFixed(2)}px, 0, 0)`;
  }, []);

  const canAutoScroll = useCallback(
    () =>
      !isHoveredRef.current &&
      !isFocusedRef.current &&
      !isDraggingRef.current &&
      !isPausedPropRef.current &&
      !reducedMotionRef.current &&
      stepTargetRef.current === null,
    [],
  );

  const startLoop = useCallback(() => {
    if (rafIdRef.current !== null) return;

    lastTimeRef.current = null;

    const tick = (now: number) => {
      rafIdRef.current = null;

      if (loopWidthRef.current <= 0) {
        measureTrack();
      }

      const dt =
        lastTimeRef.current === null ? 0 : Math.min((now - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = now;

      let keepRunning = false;

      if (stepTargetRef.current !== null) {
        const diff = stepTargetRef.current - offsetRef.current;
        if (Math.abs(diff) < 0.5) {
          offsetRef.current = wrapOffset(stepTargetRef.current, loopWidthRef.current);
          stepTargetRef.current = null;
          if (canAutoScroll()) keepRunning = true;
        } else {
          offsetRef.current += diff * 0.16;
          keepRunning = true;
        }
        applyTransform();
      } else if (canAutoScroll()) {
        offsetRef.current = wrapOffset(
          offsetRef.current + SPEED_PX_PER_SEC * dt,
          loopWidthRef.current,
        );
        applyTransform();
        keepRunning = true;
      }

      if (keepRunning) {
        rafIdRef.current = window.requestAnimationFrame(tick);
      } else {
        lastTimeRef.current = null;
      }
    };

    rafIdRef.current = window.requestAnimationFrame(tick);
  }, [applyTransform, canAutoScroll, measureTrack]);

  // Keep prop ref synced and pause/resume loop smoothly
  useEffect(() => {
    isPausedPropRef.current = isPaused;
    if (isPaused) {
      stepTargetRef.current = null;
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
        lastTimeRef.current = null;
      }
    } else {
      startLoop();
    }
  }, [isPaused, startLoop]);

  // Initial measurement, reduced-motion listener, and ResizeObserver
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = motionQuery.matches;

    measureTrack();
    applyTransform();
    if (!reducedMotionRef.current) {
      startLoop();
    }

    const handleMotionChange = () => {
      reducedMotionRef.current = motionQuery.matches;
      if (reducedMotionRef.current) {
        if (rafIdRef.current !== null && stepTargetRef.current === null) {
          window.cancelAnimationFrame(rafIdRef.current);
          rafIdRef.current = null;
          lastTimeRef.current = null;
        }
      } else {
        startLoop();
      }
    };

    const handleResize = () => {
      measureTrack();
      offsetRef.current = wrapOffset(offsetRef.current, loopWidthRef.current);
      applyTransform();
    };

    motionQuery.addEventListener?.('change', handleMotionChange);
    window.addEventListener('resize', handleResize, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && trackRef.current) {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(trackRef.current);
    }

    return () => {
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      motionQuery.removeEventListener?.('change', handleMotionChange);
      window.removeEventListener('resize', handleResize);
      resizeObserver?.disconnect();
    };
  }, [applyTransform, measureTrack, startLoop]);

  const handleStep = (direction: -1 | 1) => {
    measureTrack();
    const base = stepTargetRef.current ?? offsetRef.current;
    stepTargetRef.current = base + direction * stepWidthRef.current;
    startLoop();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    stepTargetRef.current = null;
    activePointerIdRef.current = e.pointerId;
    pointerStartXRef.current = e.clientX;
    pointerStartOffsetRef.current = offsetRef.current;
    hasDraggedRef.current = false;
    suppressNextClickRef.current = false;
    isDraggingRef.current = true;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || activePointerIdRef.current !== e.pointerId) return;

    const deltaX = e.clientX - pointerStartXRef.current;
    if (!hasDraggedRef.current && Math.abs(deltaX) > DRAG_THRESHOLD_PX) {
      hasDraggedRef.current = true;
      suppressNextClickRef.current = true;
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }

    if (hasDraggedRef.current) {
      offsetRef.current = wrapOffset(pointerStartOffsetRef.current - deltaX, loopWidthRef.current);
      applyTransform();
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;

    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    isDraggingRef.current = false;
    activePointerIdRef.current = null;
    hasDraggedRef.current = false;

    if (canAutoScroll()) {
      startLoop();
    }
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (suppressNextClickRef.current) {
      e.preventDefault();
      e.stopPropagation();
      suppressNextClickRef.current = false;
    }
  };

  return (
    <section id="anggota" className="relative w-full scroll-mt-20 py-14 sm:py-20">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Bar */}
        <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-display inline-flex w-fit items-center rounded-full border border-[#16241C]/10 bg-[#F6F5F0]/90 px-4 py-1.5 text-sm font-semibold tracking-[-0.01em] text-[#1E5631] shadow-xs backdrop-blur-sm sm:text-[15px]">
            Tim KKM Kubu
          </span>

          <div className="flex flex-wrap items-center gap-2.5">
            <p className="w-fit rounded-full border border-[#16241C]/10 bg-[#F6F5F0]/90 px-3 py-1 font-sans text-xs font-medium text-[#33473B] shadow-xs backdrop-blur-sm">
              {metaRight}
            </p>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Geser anggota sebelumnya"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#16241C]/12 bg-white/90 text-[#1E5631] shadow-sm backdrop-blur-sm transition hover:bg-[#EAEFE9] active:scale-95"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Geser anggota berikutnya"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#16241C]/12 bg-white/90 text-[#1E5631] shadow-sm backdrop-blur-sm transition hover:bg-[#EAEFE9] active:scale-95"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Seamless Infinite Marquee Viewport */}
        <div
          ref={viewportRef}
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
            startLoop();
          }}
          onFocusCapture={() => {
            isFocusedRef.current = true;
          }}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              isFocusedRef.current = false;
              startLoop();
            }
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onClickCapture={handleClickCapture}
          className="relative cursor-grab overflow-hidden py-4 touch-pan-y select-none active:cursor-grabbing [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]"
          aria-label="Daftar seluruh anggota Tim KKM Kubu"
        >
          <div
            ref={trackRef}
            className="flex w-max items-stretch gap-5 pr-5 will-change-transform"
          >
            {duplicatedMembers.map(({ member, isClone }, idx) => (
              <MemberIdCard
                key={`${isClone ? 'clone' : 'orig'}-${member.id}-${idx}`}
                member={member}
                isClone={isClone}
                eager
                onSelect={onSelectMember}
                className="w-[225px] shrink-0 sm:w-[245px] lg:w-[260px]"
              />
            ))}
          </div>
        </div>

        {/* View All Members Button */}
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={onViewAllMembers}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#16241C]/10 bg-white/92 px-6 py-2.5 text-xs font-semibold tracking-wide text-[#16241C] shadow-md backdrop-blur-md transition hover:border-[#1E5631]/35 hover:bg-[#EAEFE9]"
          >
            <Users className="h-4 w-4 text-[#1E5631]" />
            <span>Lihat Semua Anggota ({totalMembers})</span>
          </button>
        </div>
      </div>
    </section>
  );
}
