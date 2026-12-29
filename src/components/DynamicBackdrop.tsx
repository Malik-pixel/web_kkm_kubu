import { useEffect, useRef } from 'react';

interface BackdropLayer {
  sectionId: string;
  src: string;
  objectPosition: string;
  zIndex: number;
}

const BACKDROP_LAYERS: BackdropLayer[] = [
  {
    sectionId: 'beranda',
    src: '/images/bg/bg-hero.jpg',
    objectPosition: 'center 40%',
    zIndex: 1,
  },
  {
    sectionId: 'program-kerja',
    src: '/images/bg/bg-proker.jpg',
    objectPosition: 'center 58%',
    zIndex: 2,
  },
  {
    sectionId: 'potensi-umkm',
    src: '/images/bg/bg-umkm.jpg',
    objectPosition: 'center 62%',
    zIndex: 3,
  },
  {
    sectionId: 'anggota',
    src: '/images/bg/bg-anggota.jpg',
    objectPosition: 'center 46%',
    zIndex: 4,
  },
  {
    sectionId: 'posko',
    src: '/images/bg/bg-posko.jpg',
    objectPosition: 'center 55%',
    zIndex: 5,
  },
];

const LERP_FACTOR = 0.14;
const SETTLE_EPSILON = 0.001;
const DESKTOP_BREAKPOINT = 768;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function smoothstep(t: number): number {
  const clamped = clamp(t, 0, 1);
  return clamped * clamped * (3 - 2 * clamped);
}

export function DynamicBackdrop() {
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Preload & eagerly decode all 5 textures into GPU memory
    const preloadedImages: HTMLImageElement[] = BACKDROP_LAYERS.map((layer) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = layer.src;
      img.decode?.().catch(() => {});
      return img;
    });

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const currentOpacities: number[] = BACKDROP_LAYERS.map((_, idx) => (idx === 0 ? 1 : 0));
    const targetOpacities: number[] = BACKDROP_LAYERS.map((_, idx) => (idx === 0 ? 1 : 0));
    let rafId: number | null = null;
    let disposed = false;

    const computeTargets = () => {
      const vh = window.innerHeight || 1;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
      const lastIndex = BACKDROP_LAYERS.length - 1;

      for (let i = 1; i < BACKDROP_LAYERS.length; i += 1) {
        const layer = BACKDROP_LAYERS[i];
        const sectionEl = document.getElementById(layer.sectionId);
        if (!sectionEl) {
          targetOpacities[i] = 0;
          continue;
        }

        const rect = sectionEl.getBoundingClientRect();
        const raw = clamp((vh * 0.85 - rect.top) / (vh * 0.6), 0, 1);
        let target = smoothstep(raw);

        // Safety guarantee for final section (posko) if short on tall viewports
        if (i === lastIndex) {
          const bottomProgress =
            maxScroll > 0
              ? clamp((scrollY - (maxScroll - vh * 0.55)) / (vh * 0.55), 0, 1)
              : 0;
          target = Math.max(target, smoothstep(bottomProgress));
        }

        targetOpacities[i] = target;
      }
    };

    const applyLayerStyle = (index: number, opacity: number, allowScale: boolean) => {
      const el = layerRefs.current[index];
      if (!el) return;

      el.style.opacity = opacity.toFixed(4);
      if (allowScale) {
        const scale = 1.035 - opacity * 0.035;
        el.style.transform = `scale(${scale.toFixed(4)})`;
      } else {
        el.style.transform = 'none';
      }
    };

    const tick = () => {
      rafId = null;
      if (disposed) return;

      const reducedMotion = motionQuery.matches;
      const factor = reducedMotion ? 1 : LERP_FACTOR;
      const allowScale = !reducedMotion && window.innerWidth >= DESKTOP_BREAKPOINT;
      let needsNextFrame = false;

      // Index 0 (beranda) stays permanently at opacity 1
      applyLayerStyle(0, 1, false);

      for (let i = 1; i < BACKDROP_LAYERS.length; i += 1) {
        const diff = targetOpacities[i] - currentOpacities[i];
        if (Math.abs(diff) < SETTLE_EPSILON) {
          currentOpacities[i] = targetOpacities[i];
        } else {
          currentOpacities[i] += diff * factor;
          needsNextFrame = true;
        }
        applyLayerStyle(i, currentOpacities[i], allowScale);
      }

      if (needsNextFrame) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const scheduleUpdate = () => {
      if (disposed) return;
      computeTargets();
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    // Snap immediately on mount so reloads mid-page never flash from hero
    computeTargets();
    const initialAllowScale =
      !motionQuery.matches && window.innerWidth >= DESKTOP_BREAKPOINT;
    applyLayerStyle(0, 1, false);
    for (let i = 1; i < BACKDROP_LAYERS.length; i += 1) {
      currentOpacities[i] = targetOpacities[i];
      applyLayerStyle(i, currentOpacities[i], initialAllowScale);
    }

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    motionQuery.addEventListener?.('change', scheduleUpdate);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && document.body) {
      resizeObserver = new ResizeObserver(scheduleUpdate);
      resizeObserver.observe(document.body);
    }

    return () => {
      disposed = true;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      motionQuery.removeEventListener?.('change', scheduleUpdate);
      resizeObserver?.disconnect();
      preloadedImages.length = 0;
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#F6F5F0]"
      aria-hidden="true"
    >
      {BACKDROP_LAYERS.map((layer, index) => (
        <div
          key={layer.sectionId}
          ref={(el) => {
            layerRefs.current[index] = el;
          }}
          style={{
            zIndex: layer.zIndex,
            opacity: index === 0 ? 1 : 0,
            transformOrigin: 'center center',
          }}
          className="absolute inset-0 h-full w-full will-change-[opacity,transform]"
        >
          <img
            src={layer.src}
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            draggable={false}
            style={{ objectPosition: layer.objectPosition }}
            onError={() => {
              console.warn(`[DynamicBackdrop] Gagal memuat gambar latar: ${layer.src}`);
            }}
            className="h-full w-full object-cover contrast-[1.05] saturate-[1.06]"
          />
        </div>
      ))}

      {/* Single stable warm tint scrim above all photo layers */}
      <div className="absolute inset-0 z-20 bg-[#F6F5F0]/35" />
    </div>
  );
}
