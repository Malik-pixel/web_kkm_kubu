import { useMemo } from 'react';
import { Briefcase, Search, Store, Users, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { AnggotaTim, FilterCategory, PotensiUmkm, ProgramKerja } from '../types/kkm';
import { MediaSlot } from './MediaSlot';

interface SearchFilterOverlayProps {
  isOpen: boolean;
  query: string;
  activeFilter: FilterCategory;
  programs: ProgramKerja[];
  potensi: PotensiUmkm[];
  members: AnggotaTim[];
  onQueryChange: (q: string) => void;
  onFilterChange: (cat: FilterCategory) => void;
  onClose: () => void;
  onSelectProgram: (item: ProgramKerja) => void;
  onSelectPotensi: (item: PotensiUmkm) => void;
  onSelectMember: (item: AnggotaTim) => void;
}

const FILTER_TABS: { id: FilterCategory; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'proker', label: 'Program Kerja' },
  { id: 'potensi', label: 'Potensi & UMKM' },
  { id: 'anggota', label: 'Anggota' },
];

export function SearchFilterOverlay({
  isOpen,
  query,
  activeFilter,
  programs,
  potensi,
  members,
  onQueryChange,
  onFilterChange,
  onClose,
  onSelectProgram,
  onSelectPotensi,
  onSelectMember,
}: SearchFilterOverlayProps) {
  const normalized = query.trim().toLowerCase();

  const results = useMemo(() => {
    const matchText = (parts: (string | undefined)[]) =>
      !normalized || parts.some((p) => p?.toLowerCase().includes(normalized));

    const matchedPrograms =
      activeFilter === 'semua' || activeFilter === 'proker'
        ? programs.filter((p) => matchText([p.title, p.division, p.subtitle, p.description]))
        : [];

    const matchedPotensi =
      activeFilter === 'semua' || activeFilter === 'potensi'
        ? potensi.filter((p) => matchText([p.title, p.badgeLabel, p.location, p.description]))
        : [];

    const matchedMembers =
      activeFilter === 'semua' || activeFilter === 'anggota'
        ? members.filter((m) => matchText([m.name, m.role, m.major, m.faculty, m.division]))
        : [];

    return { matchedPrograms, matchedPotensi, matchedMembers };
  }, [normalized, activeFilter, programs, potensi, members]);

  const totalCount =
    results.matchedPrograms.length +
    results.matchedPotensi.length +
    results.matchedMembers.length;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#16241C]/40 px-4 pt-20 pb-8 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-[#16241C]/12 bg-white shadow-xl"
          >
            {/* Input Bar */}
            <div className="flex items-center gap-3 border-b border-[#16241C]/10 px-5 py-4">
              <Search className="h-4 w-4 shrink-0 text-[#1E5631]" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="Cari program kerja, potensi, UMKM, atau nama anggota..."
                className="w-full bg-transparent text-sm text-[#16241C] placeholder:text-[#7A8E82] outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => onQueryChange('')}
                  className="cursor-pointer rounded-full p-1 text-[#7A8E82] hover:bg-[#EAEFE9] hover:text-[#16241C]"
                  aria-label="Bersihkan kata kunci"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-xl border border-[#16241C]/15 bg-[#F6F5F0] px-2.5 py-1 font-mono text-[10px] text-[#52665A] hover:bg-[#EAEFE9] hover:text-[#16241C]"
              >
                ESC
              </button>
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#16241C]/10 bg-[#F6F5F0]/60 px-5 py-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {FILTER_TABS.map((tab) => {
                  const active = activeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => onFilterChange(tab.id)}
                      className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                        active
                          ? 'bg-[#1E5631] text-[#F6F5F0]'
                          : 'bg-[#EAEFE9] text-[#4A5E52] hover:bg-[#DCE6DB] hover:text-[#16241C]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
              <span className="font-sans text-[11px] font-medium text-[#52665A]">
                {totalCount} hasil
              </span>
            </div>

            {/* Results List */}
            <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-5">
              {totalCount === 0 ? (
                <div className="py-10 text-center">
                  <p className="text-sm font-medium text-[#16241C]">
                    Tidak ada hasil untuk &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-[#52665A]">
                    Coba kata kunci lain seperti &ldquo;informatika&rdquo;, &ldquo;pgsd&rdquo;,
                    atau &ldquo;humas&rdquo;.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  {results.matchedPrograms.length > 0 && (
                    <div>
                      <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#B07D32] uppercase">
                        <Briefcase className="h-3.5 w-3.5" />
                        <span>Program Kerja</span>
                      </div>
                      <div className="space-y-1.5">
                        {results.matchedPrograms.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              onClose();
                              onSelectProgram(item);
                            }}
                            className="flex w-full cursor-pointer items-center gap-3.5 rounded-2xl border border-transparent bg-[#F6F5F0]/80 p-2.5 text-left transition hover:border-[#1E5631]/25 hover:bg-[#EAEFE9]"
                          >
                            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#1E5631]/15">
                              <MediaSlot
                                src={item.image}
                                alt={item.title}
                                label={item.title}
                                variant="square"
                                className="border-0"
                                compact
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-sm font-semibold text-[#16241C]">
                                {item.title}
                              </div>
                              <div className="truncate text-xs text-[#52665A]">{item.subtitle}</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {results.matchedPotensi.length > 0 && (
                    <div>
                      <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#B07D32] uppercase">
                        <Store className="h-3.5 w-3.5" />
                        <span>Potensi &amp; UMKM</span>
                      </div>
                      <div className="space-y-1.5">
                        {results.matchedPotensi.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              onClose();
                              onSelectPotensi(item);
                            }}
                            className="flex w-full cursor-pointer items-center gap-3.5 rounded-2xl border border-transparent bg-[#F6F5F0]/80 p-2.5 text-left transition hover:border-[#1E5631]/25 hover:bg-[#EAEFE9]"
                          >
                            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#1E5631]/15">
                              <MediaSlot
                                src={item.image}
                                alt={item.title}
                                label={item.title}
                                variant="square"
                                className="border-0"
                                compact
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-sm font-semibold text-[#16241C]">
                                {item.title}
                              </div>
                              <div className="truncate font-sans text-xs text-[#52665A]">
                                {item.priceOrHours}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {results.matchedMembers.length > 0 && (
                    <div>
                      <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#B07D32] uppercase">
                        <Users className="h-3.5 w-3.5" />
                        <span>Anggota Tim</span>
                      </div>
                      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                        {results.matchedMembers.map((member) => (
                          <button
                            key={member.id}
                            type="button"
                            onClick={() => {
                              onClose();
                              onSelectMember(member);
                            }}
                            className="flex w-full cursor-pointer items-center gap-3 rounded-2xl border border-transparent bg-[#F6F5F0]/80 p-2.5 text-left transition hover:border-[#1E5631]/25 hover:bg-[#EAEFE9]"
                          >
                            <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-[#1E5631]/15">
                              <MediaSlot
                                src={member.image}
                                alt={member.name}
                                label={member.name}
                                variant="avatar"
                                initials={member.initials}
                                className="border-0"
                                compact
                                imgClassName="object-top"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-sm font-semibold text-[#16241C]">
                                {member.name}
                              </div>
                              <div className="truncate text-xs font-medium text-[#B07D32]">
                                {member.role}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
