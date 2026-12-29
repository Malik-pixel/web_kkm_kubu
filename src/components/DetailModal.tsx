import { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Images,
  MapPin,
  MessageCircle,
  Play,
  UserRound,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { AnggotaTim, PotensiUmkm, ProgramKerja } from '../types/kkm';
import { MediaSlot } from './MediaSlot';

export type ModalPayload =
  | { type: 'proker'; data: ProgramKerja }
  | { type: 'potensi'; data: PotensiUmkm; preferMedia?: boolean }
  | { type: 'anggota'; data: AnggotaTim }
  | null;

interface DetailModalProps {
  payload: ModalPayload;
  whatsappNumber?: string;
  onNotify?: (message: string) => void;
  onClose: () => void;
}

function getYouTubeEmbedUrl(url?: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    let videoId = '';

    if (parsed.hostname.includes('youtu.be')) {
      videoId = parsed.pathname.replace('/', '');
    } else if (parsed.pathname.includes('/embed/')) {
      videoId = parsed.pathname.split('/embed/')[1]?.split('/')[0] ?? '';
    } else {
      videoId = parsed.searchParams.get('v') ?? '';
    }

    if (!videoId) return null;
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
  } catch {
    return null;
  }
}

export function DetailModal({ payload, whatsappNumber, onNotify, onClose }: DetailModalProps) {
  const [galleryIdx, setGalleryIdx] = useState(0);

  useEffect(() => {
    setGalleryIdx(0);
  }, [payload]);

  useEffect(() => {
    if (!payload) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [payload, onClose]);

  return (
    <AnimatePresence>
      {payload && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#16241C]/40 p-4 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-[#16241C]/12 bg-white shadow-xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup modal"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#16241C]/15 bg-white/92 text-[#16241C] shadow-xs backdrop-blur-sm transition hover:bg-[#EAEFE9]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Program Kerja Detail */}
            {payload.type === 'proker' && (
              <div>
                <div className="relative h-64 w-full overflow-hidden rounded-t-[24px] sm:h-72">
                  <MediaSlot
                    src={payload.data.image}
                    alt={payload.data.title}
                    label={payload.data.imageLabel ?? `Foto ${payload.data.title}`}
                    hint={payload.data.imageHint ?? 'Rasio 3:4 · WebP'}
                    variant="landscape"
                    className="border-0"
                  />
                </div>

                <div className="border-t border-[#16241C]/8 p-5 sm:p-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#E5EDE4] px-3 py-1 text-[11px] font-semibold text-[#1E5631]">
                      {payload.data.division}
                    </span>
                    <span className="rounded-full border border-[#16241C]/12 bg-[#F6F5F0] px-3 py-1 font-sans text-[11px] font-medium text-[#52665A]">
                      {payload.data.status} · {payload.data.impact}
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-2xl font-semibold tracking-[-0.015em] text-[#16241C] sm:text-[1.75rem]">
                    {payload.data.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A5E52]">
                    {payload.data.description}
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-3 rounded-2xl border border-[#16241C]/10 bg-[#F6F5F0] p-4 text-xs text-[#16241C] sm:grid-cols-3">
                    <div className="flex items-start gap-2">
                      <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E5631]" />
                      <div>
                        <div className="text-[10px] font-medium text-[#52665A] uppercase">Jadwal</div>
                        <div className="mt-0.5 font-medium">{payload.data.schedule}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E5631]" />
                      <div>
                        <div className="text-[10px] font-medium text-[#52665A] uppercase">Lokasi</div>
                        <div className="mt-0.5 font-medium">{payload.data.location}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <UserRound className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E5631]" />
                      <div>
                        <div className="text-[10px] font-medium text-[#52665A] uppercase">
                          Penanggung Jawab
                        </div>
                        <div className="mt-0.5 font-medium">{payload.data.pic}</div>
                      </div>
                    </div>
                  </div>

                  {payload.data.highlights.length > 0 && (
                    <div className="mt-5">
                      <h4 className="text-xs font-semibold tracking-wider text-[#B07D32] uppercase">
                        Capaian &amp; Kegiatan Utama
                      </h4>
                      <ul className="mt-2.5 space-y-2">
                        {payload.data.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-[#4A5E52]">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E5631]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Potensi & UMKM Detail (with YouTube Embed + Gallery Fallback) */}
            {payload.type === 'potensi' && (() => {
              const embedUrl = getYouTubeEmbedUrl(payload.data.youtubeUrl);
              const gallery =
                payload.data.gallery.length > 0
                  ? payload.data.gallery
                  : [
                      {
                        image: payload.data.image,
                        caption: payload.data.description,
                        imageLabel: payload.data.imageLabel,
                        imageHint: payload.data.imageHint,
                      },
                    ];
              const currentSlide = gallery[galleryIdx % gallery.length];
              const cleanWa = whatsappNumber?.trim() ?? '';
              const waHref = cleanWa
                ? `https://wa.me/${cleanWa}?text=${encodeURIComponent(payload.data.whatsappMessage)}`
                : '';

              return (
                <div>
                  {embedUrl ? (
                    <div className="aspect-video w-full bg-[#16241C]">
                      <iframe
                        src={embedUrl}
                        title={`Video ${payload.data.title}`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full"
                      />
                    </div>
                  ) : (
                    <div className="relative">
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-[24px] bg-[#EAEFE9]">
                        <MediaSlot
                          src={currentSlide.image}
                          alt={currentSlide.caption}
                          label={currentSlide.imageLabel ?? `Foto Galeri ${galleryIdx + 1}`}
                          hint={currentSlide.imageHint ?? payload.data.imageHint ?? 'Rasio 16:10 · WebP'}
                          variant="landscape"
                          contentClassName="pb-8"
                          className="border-0"
                        />

                        <div className="absolute left-4 top-4 z-20">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#16241C]/12 bg-white/92 px-3 py-1 text-[11px] font-medium text-[#1E5631] shadow-xs backdrop-blur-sm">
                            {payload.preferMedia ? (
                              <>
                                <Images className="h-3.5 w-3.5" />
                                <span>Galeri Foto (Video YouTube belum diisi)</span>
                              </>
                            ) : (
                              <>
                                <Play className="h-3 w-3" />
                                <span>Galeri {payload.data.badgeLabel}</span>
                              </>
                            )}
                          </span>
                        </div>

                        {gallery.length > 1 && (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                setGalleryIdx((prev) => (prev - 1 + gallery.length) % gallery.length)
                              }
                              aria-label="Foto sebelumnya"
                              className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#16241C]/15 bg-white/90 text-[#16241C] shadow-xs backdrop-blur-sm transition hover:bg-[#EAEFE9]"
                            >
                              <ChevronLeft className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setGalleryIdx((prev) => (prev + 1) % gallery.length)}
                              aria-label="Foto berikutnya"
                              className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#16241C]/15 bg-white/90 text-[#16241C] shadow-xs backdrop-blur-sm transition hover:bg-[#EAEFE9]"
                            >
                              <ChevronRight className="h-4 w-4" />
                            </button>
                          </>
                        )}

                        <div className="pointer-events-none absolute bottom-3 left-5 right-5 z-20 flex items-center justify-between gap-4">
                          <span className="rounded-full border border-[#16241C]/10 bg-white/90 px-3 py-1 text-xs text-[#16241C] backdrop-blur-sm">
                            {currentSlide.caption}
                          </span>
                          <span className="shrink-0 rounded-full border border-[#16241C]/10 bg-white/90 px-2.5 py-1 font-mono text-[11px] text-[#1E5631]">
                            {galleryIdx + 1}/{gallery.length}
                          </span>
                        </div>
                      </div>

                      {gallery.length > 1 && (
                        <div className="flex gap-2 overflow-x-auto border-b border-[#16241C]/10 bg-[#F6F5F0] px-5 py-2.5">
                          {gallery.map((item, idx) => (
                            <button
                              key={(item.image ?? item.caption) + idx}
                              type="button"
                              onClick={() => setGalleryIdx(idx)}
                              className={`h-12 w-16 shrink-0 cursor-pointer overflow-hidden rounded-lg border transition ${
                                idx === galleryIdx
                                  ? 'border-[#1E5631] opacity-100'
                                  : 'border-[#16241C]/15 opacity-70 hover:opacity-100'
                              }`}
                            >
                              <MediaSlot
                                src={item.image}
                                alt={item.caption}
                                label={`Foto ${idx + 1}`}
                                variant="landscape"
                                className="border-0"
                                compact
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="border-t border-[#16241C]/8 p-5 sm:p-7">
                    <span className="font-sans text-xs font-semibold tracking-wider text-[#B07D32]">
                      {payload.data.badgeLabel}
                    </span>
                    <h3 className="font-display mt-1 text-3xl font-semibold tracking-[-0.02em] text-[#16241C]">
                      {payload.data.displayTitle}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#52665A]">
                      <span className="font-sans text-[#16241C]">{payload.data.priceOrHours}</span>
                      <span className="text-[#16241C]/25">·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[#1E5631]" />
                        {payload.data.location}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#4A5E52]">
                      {payload.data.description}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      {waHref ? (
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#1E5631] px-5 py-2.5 text-xs font-semibold text-[#F6F5F0] shadow-xs transition hover:bg-[#164225]"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>{payload.data.contactLabel}</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onNotify?.('Nomor kontak posko segera diperbarui')}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1E5631] px-5 py-2.5 text-xs font-semibold text-[#F6F5F0] shadow-xs transition hover:bg-[#164225]"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>{payload.data.contactLabel}</span>
                        </button>
                      )}
                      <span className="text-[11px] text-[#52665A]">
                        Tip: isi <code className="font-mono text-[#1E5631]">youtubeUrl</code> di{' '}
                        <code className="font-mono text-[#1E5631]">kkmData.ts</code> untuk embed
                        video YouTube.
                      </span>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Anggota Tim Detail (tanpa NPM publik) */}
            {payload.type === 'anggota' && (
              <div className="grid grid-cols-1 sm:grid-cols-12">
                <div className="flex items-center justify-center bg-[#F6F5F0]/80 p-4 sm:col-span-5 sm:p-5">
                  <div className="w-full max-w-[300px] overflow-hidden rounded-xl bg-white shadow-sm">
                    <MediaSlot
                      src={payload.data.image}
                      alt={`${payload.data.name} — ${payload.data.role}`}
                      label={`Foto ${payload.data.division}`}
                      hint={payload.data.imageHint ?? 'Rasio 3:4 · WebP'}
                      variant="avatar"
                      initials={payload.data.initials}
                      className="aspect-[1135/1600] border-0 bg-white"
                      imgClassName="max-h-[420px] rounded-xl bg-white object-contain shadow-sm"
                    />
                  </div>
                </div>

                <div className="border-t border-[#16241C]/8 p-5 sm:col-span-7 sm:border-l sm:border-t-0 sm:p-7">
                  <span className="text-xs font-semibold text-[#B07D32]">{payload.data.role}</span>
                  <h3 className="font-display mt-1 text-2xl font-semibold tracking-[-0.015em] text-[#16241C] sm:text-[1.75rem]">
                    {payload.data.name}
                  </h3>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-[#1E5631]/15 bg-[#EAEFE9] px-3 py-1 text-xs font-medium text-[#1E5631]">
                      <GraduationCap className="h-3.5 w-3.5 text-[#1E5631]" />
                      <span>{payload.data.major}</span>
                    </div>
                    {payload.data.faculty && (
                      <span className="text-xs text-[#52665A]">{payload.data.faculty}</span>
                    )}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#4A5E52]">{payload.data.bio}</p>

                  <div className="mt-5">
                    <div className="text-[11px] font-semibold tracking-wider text-[#B07D32] uppercase">
                      Divisi
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#16241C]">{payload.data.division}</p>
                    {payload.data.programs.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {payload.data.programs.map((prog) => (
                          <span
                            key={prog}
                            className="rounded-full border border-[#16241C]/12 bg-[#F6F5F0] px-3 py-1 text-[11px] text-[#4A5E52]"
                          >
                            {prog}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
