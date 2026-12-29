import { useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Play, Store, Trees } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { PotensiUmkm } from '../types/kkm';
import { MediaSlot } from './MediaSlot';

interface PotensiUmkmSectionProps {
  items: PotensiUmkm[];
  bottomPillLabel: string;
  onSelectItem: (item: PotensiUmkm, openMedia?: boolean) => void;
}

export function PotensiUmkmSection({
  items,
  bottomPillLabel,
  onSelectItem,
}: PotensiUmkmSectionProps) {
  const [activeIndex, setActiveIndex] = useState(items.length > 1 ? 1 : 0);

  if (items.length === 0) return null;

  const getItem = (offset: number) => items[(activeIndex + offset + items.length) % items.length];

  const leftItem = getItem(-1);
  const centerItem = getItem(0);
  const rightItem = getItem(1);

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % items.length);

  const renderKindIcon = (kind: PotensiUmkm['kind']) =>
    kind === 'umkm' ? (
      <Store className="h-5 w-5 text-[#1E5631]" />
    ) : (
      <Trees className="h-5 w-5 text-[#1E5631]" />
    );

  return (
    <section
      id="potensi-umkm"
      className="relative w-full scroll-mt-20 py-16 sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header Pill */}
        <div className="flex flex-col items-center">
          <span className="inline-flex items-center rounded-full border border-[#16241C]/10 bg-[#F6F5F0]/90 px-5 py-2 font-sans text-xs font-medium tracking-wider text-[#1E5631] shadow-xs backdrop-blur-sm sm:text-[13px]">
            Potensi &amp; UMKM Terpilih
          </span>
          <ChevronDown className="mt-3 h-4 w-4 text-[#16241C] drop-shadow-[0_1px_4px_rgba(246,245,240,0.95)]" />
        </div>

        {/* 3-Card Carousel Stage */}
        <div className="relative mt-8 flex flex-col items-center justify-center gap-8 lg:mt-10 lg:flex-row lg:items-center lg:gap-6 xl:gap-10">
          {/* Left Tilted Card (Desktop) */}
          <div className="hidden lg:flex lg:w-[240px] lg:flex-col lg:items-center xl:w-[265px]">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Tampilkan ${leftItem.title} di tengah`}
              className="mb-6 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#16241C]/15 bg-white shadow-xs transition hover:scale-105 hover:bg-[#EAEFE9]"
            >
              {renderKindIcon(leftItem.kind)}
            </button>

            <motion.button
              key={`left-${leftItem.id}`}
              type="button"
              onClick={handlePrev}
              aria-label={`Tampilkan ${leftItem.title} di tengah`}
              initial={{ opacity: 0.4, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="group w-full -rotate-6 cursor-pointer overflow-hidden rounded-2xl border border-[#16241C]/10 bg-white/92 text-left shadow-md backdrop-blur-md transition-all duration-300 hover:rotate-0 hover:scale-[1.03] hover:border-[#1E5631]/30 hover:shadow-lg"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <MediaSlot
                  src={leftItem.image}
                  alt={leftItem.title}
                  label={leftItem.imageLabel ?? leftItem.title}
                  hint={leftItem.imageHint ?? 'Rasio 4:3 · WebP'}
                  variant="landscape"
                  className="border-0"
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="border-t border-[#16241C]/8 bg-transparent p-4">
                <h3 className="font-display text-base font-semibold tracking-[-0.01em] text-[#16241C]">
                  {leftItem.title}
                </h3>
                <p className="mt-0.5 font-sans text-xs text-[#52665A]">
                  {leftItem.priceOrHours}
                </p>
              </div>
            </motion.button>
          </div>

          {/* Center Controls + Spotlight Card */}
          <div className="flex w-full max-w-[380px] items-center justify-center gap-3 sm:max-w-[430px] sm:gap-5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Potensi sebelumnya"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#16241C]/15 bg-white text-[#1E5631] shadow-xs transition hover:border-[#1E5631]/35 hover:bg-[#EAEFE9]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="w-full flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={centerItem.id}
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -10 }}
                  transition={{ duration: 0.32 }}
                  className="group overflow-hidden rounded-[24px] border-2 border-[#1E5631]/35 bg-white/92 shadow-lg backdrop-blur-md"
                >
                  {/* Top Media Area with Soft Play Trigger */}
                  <div className="relative aspect-[4/3.6] w-full overflow-hidden">
                    <MediaSlot
                      src={centerItem.image}
                      alt={centerItem.title}
                      label={centerItem.imageLabel ?? centerItem.title}
                      hint={centerItem.imageHint ?? 'Rasio 3:4 · WebP'}
                      variant="portrait"
                      contentClassName="justify-start pt-6 pb-20 sm:pt-8"
                      className="border-0"
                      imgClassName="transition-transform duration-700 group-hover:scale-105"
                    />

                    <button
                      type="button"
                      onClick={() => onSelectItem(centerItem, true)}
                      aria-label={`Putar video atau lihat galeri ${centerItem.title}`}
                      className="absolute bottom-5 left-1/2 z-20 flex h-13 w-13 -translate-x-1/2 cursor-pointer items-center justify-center rounded-full bg-[#1E5631] text-[#F6F5F0] shadow-md transition duration-300 hover:scale-105 hover:bg-[#164225] sm:h-14 sm:w-14"
                    >
                      <Play className="ml-0.5 h-5 w-5 fill-current sm:h-6 sm:w-6" />
                    </button>
                  </div>

                  {/* Clean White Editorial Caption Panel (non-clickable — open via center Play button) */}
                  <div className="block w-full border-t border-[#16241C]/8 bg-transparent px-5 py-6 text-center sm:px-6">
                    <span className="inline-block font-sans text-xs font-semibold tracking-wider text-[#B07D32]">
                      {centerItem.badgeLabel}
                    </span>
                    <h3 className="font-display mt-1.5 text-2xl font-semibold leading-[1.14] tracking-[-0.02em] text-[#16241C] sm:text-[1.85rem]">
                      {centerItem.displayTitle}
                    </h3>
                    <p className="mt-2 font-sans text-xs text-[#52665A]">{centerItem.subtitle}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Potensi berikutnya"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#16241C]/15 bg-white text-[#1E5631] shadow-xs transition hover:border-[#1E5631]/35 hover:bg-[#EAEFE9]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Right Tilted Card (Desktop) */}
          <div className="hidden lg:flex lg:w-[240px] lg:flex-col lg:items-center xl:w-[265px]">
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Tampilkan ${rightItem.title} di tengah`}
              className="mb-6 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#16241C]/15 bg-white shadow-xs transition hover:scale-105 hover:bg-[#EAEFE9]"
            >
              {renderKindIcon(rightItem.kind)}
            </button>

            <motion.button
              key={`right-${rightItem.id}`}
              type="button"
              onClick={handleNext}
              aria-label={`Tampilkan ${rightItem.title} di tengah`}
              initial={{ opacity: 0.4, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="group w-full rotate-6 cursor-pointer overflow-hidden rounded-2xl border border-[#16241C]/10 bg-white/92 text-left shadow-md backdrop-blur-md transition-all duration-300 hover:rotate-0 hover:scale-[1.03] hover:border-[#1E5631]/30 hover:shadow-lg"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <MediaSlot
                  src={rightItem.image}
                  alt={rightItem.title}
                  label={rightItem.imageLabel ?? rightItem.title}
                  hint={rightItem.imageHint ?? 'Rasio 4:3 · WebP'}
                  variant="landscape"
                  className="border-0"
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="border-t border-[#16241C]/8 bg-transparent p-4">
                <h3 className="font-display text-base font-semibold tracking-[-0.01em] text-[#16241C]">
                  {rightItem.title}
                </h3>
                <p className="mt-0.5 font-sans text-xs text-[#52665A]">
                  {rightItem.priceOrHours}
                </p>
              </div>
            </motion.button>
          </div>
        </div>

        {/* Mobile/Tablet Mini Selector Cards */}
        <div className="mt-6 grid grid-cols-2 gap-3 lg:hidden">
          {[
            { item: leftItem, onClick: handlePrev },
            { item: rightItem, onClick: handleNext },
          ].map(({ item, onClick }) => (
            <button
              key={`mob-${item.id}`}
              type="button"
              onClick={onClick}
              aria-label={`Tampilkan ${item.title} di tengah`}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#16241C]/10 bg-white/92 text-left shadow-md backdrop-blur-md transition hover:border-[#1E5631]/30"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <MediaSlot
                  src={item.image}
                  alt={item.title}
                  label={item.imageLabel ?? item.title}
                  hint={item.imageHint}
                  variant="square"
                  className="border-0"
                  compact
                />
              </div>
              <div className="border-t border-[#16241C]/8 bg-transparent p-3">
                <div className="font-display text-sm font-semibold text-[#16241C]">{item.title}</div>
                <div className="mt-0.5 font-sans text-[11px] text-[#52665A]">
                  {item.priceOrHours}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Bottom Non-Interactive Location Badge */}
        <div className="mt-12 flex justify-center sm:mt-14">
          <span className="inline-flex items-center rounded-full border border-[#16241C]/10 bg-[#F6F5F0]/90 px-4 py-1.5 font-sans text-xs font-medium tracking-wide text-[#33473B] shadow-xs backdrop-blur-sm">
            {bottomPillLabel}
          </span>
        </div>
      </div>
    </section>
  );
}
