import { Clock, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import type { SiteConfig } from '../types/kkm';
import { MediaSlot } from './MediaSlot';

interface HeroSectionProps {
  site: SiteConfig;
  onExploreClick: () => void;
  onPoskoClick: () => void;
}

export function HeroSection({ site, onExploreClick, onPoskoClick }: HeroSectionProps) {
  return (
    <section
      id="beranda"
      className="relative w-full scroll-mt-20 pt-8 pb-14 sm:pt-10 sm:pb-20 lg:pt-12 lg:pb-24"
    >
      {/* Smooth left-side readability gradient that fades cleanly at the bottom edge */}
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-[#F6F5F0]/88 via-[#F6F5F0]/60 via-45% to-transparent [mask-image:linear-gradient(to_bottom,black_78%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <h1 className="font-display text-5xl font-semibold leading-[1.08] tracking-[-0.02em] md:text-6xl lg:text-[4.25rem]">
              <span className="block text-[#0E1A13]">{site.teamName}</span>
              <span className="block text-[#164225]">{site.villageName}</span>
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-semibold text-[#16241C] sm:text-[13px]">
              <span className="inline-flex items-center gap-1.5 text-[#16241C]">
                <Clock className="h-3.5 w-3.5 text-[#8A5D1F]" />
                {site.period}
              </span>
              <span className="text-[#16241C]/35">|</span>
              <span>{site.programCountLabel}</span>
              <span className="text-[#16241C]/35">|</span>
              <span>{site.locationLabel}</span>
            </div>

            <p className="mt-5 max-w-xl font-sans text-sm font-medium leading-relaxed text-[#283B30] sm:text-[15px]">
              {site.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#1E5631] px-7 py-3 font-sans text-sm font-semibold text-[#F6F5F0] shadow-sm transition hover:bg-[#164225] active:scale-[0.98]"
              >
                {site.ctaPrimaryLabel}
              </button>

              <button
                type="button"
                onClick={onPoskoClick}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#16241C]/15 bg-white px-6 py-3 font-sans text-sm font-semibold text-[#16241C] shadow-xs transition hover:border-[#1E5631]/35 hover:bg-[#EAEFE9] active:scale-[0.98]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#1E5631]" />
                <span>Lokasi Posko</span>
              </button>
            </div>
          </motion.div>

          {/* Right Feature Photo Slot Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: 'easeOut', delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="group relative overflow-hidden rounded-2xl border border-white/80 bg-[#F6F5F0]/92 shadow-lg backdrop-blur-md transition-all duration-300 hover:border-[#1E5631]/25 hover:shadow-xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <MediaSlot
                  src={site.heroImage}
                  alt={site.heroImageAlt}
                  label={site.heroImageLabel ?? 'Slot Foto Utama KKM Kubu'}
                  hint={site.heroImageHint ?? 'Rasio 4:3 · hero-kkm.webp'}
                  variant="landscape"
                  eager
                  frameless
                  contentClassName="pb-12"
                  imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
                />

                <div className="pointer-events-none absolute bottom-3.5 left-3.5 right-3.5 z-20 flex items-center">
                  <span className="inline-flex items-center rounded-full border border-[#16241C]/10 bg-white/92 px-3.5 py-1.5 font-sans text-xs font-medium text-[#16241C] shadow-sm backdrop-blur-md">
                    {site.heroBadge}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
