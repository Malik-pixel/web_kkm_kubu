import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ProgramKerja } from '../types/kkm';
import { MediaSlot } from './MediaSlot';

interface ProgramKerjaSectionProps {
  programs: ProgramKerja[];
  onSelectProgram: (program: ProgramKerja) => void;
}

const ITEMS_PER_PAGE = 4;

export function ProgramKerjaSection({ programs, onSelectProgram }: ProgramKerjaSectionProps) {
  const totalPages = Math.max(1, Math.ceil(programs.length / ITEMS_PER_PAGE));
  const [page, setPage] = useState(0);

  const safePage = page % totalPages;
  const start = safePage * ITEMS_PER_PAGE;
  const visiblePrograms = programs.slice(start, start + ITEMS_PER_PAGE);
  const dotCount = Math.min(3, Math.max(totalPages, 2));

  return (
    <section
      id="program-kerja"
      className="relative w-full scroll-mt-20 py-14 sm:py-20"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Bar */}
        <div className="mb-7 flex items-center justify-between gap-4">
          <span className="font-display inline-flex items-center rounded-full border border-[#16241C]/10 bg-[#F6F5F0]/90 px-4 py-1.5 text-sm font-semibold tracking-[-0.01em] text-[#1E5631] shadow-xs backdrop-blur-sm sm:text-[15px]">
            Program Kerja
          </span>

          {totalPages > 1 && (
            <div className="flex items-center gap-2 rounded-full border border-[#16241C]/10 bg-[#F6F5F0]/90 px-3 py-1.5 shadow-xs backdrop-blur-sm" role="tablist" aria-label="Halaman program kerja">
              {Array.from({ length: dotCount }).map((_, idx) => {
                const targetPage = idx % totalPages;
                const isActive = safePage === targetPage && idx === safePage;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Tampilkan halaman program kerja ${idx + 1}`}
                    onClick={() => setPage(targetPage)}
                    className={`cursor-pointer rounded-full transition-all ${
                      isActive
                        ? 'h-2.5 w-2.5 bg-[#1E5631]'
                        : 'h-2 w-2 bg-[#B8C7BD] hover:bg-[#6E8978]'
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>

        {/* Editorial White Card Grid (separated MediaSlot + info panel) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={safePage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {visiblePrograms.map((program) => (
              <button
                key={program.id}
                type="button"
                onClick={() => onSelectProgram(program)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#16241C]/10 bg-white/92 text-left shadow-md backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-[#1E5631]/30 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#1E5631]/30"
              >
                <div className="aspect-[4/4.3] w-full overflow-hidden">
                  <MediaSlot
                    src={program.image}
                    alt={program.title}
                    label={program.imageLabel ?? `Foto ${program.title}`}
                    hint={program.imageHint ?? 'Rasio 3:4 · WebP'}
                    variant="portrait"
                    className="border-0"
                    imgClassName="transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-center border-t border-[#16241C]/8 bg-transparent px-4 py-4 sm:px-5">
                  <h3 className="text-base font-semibold leading-snug text-[#16241C] transition-colors group-hover:text-[#1E5631]">
                    {program.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#52665A]">{program.subtitle}</p>
                </div>
              </button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
