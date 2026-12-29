import { useEffect, useState } from 'react';
import { Menu, Search, SlidersHorizontal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { FilterCategory, NavItem, SiteConfig } from '../types/kkm';

interface NavbarProps {
  site: SiteConfig;
  navItems: NavItem[];
  activeSection: string;
  searchQuery: string;
  activeFilter: FilterCategory;
  isSearchOpen: boolean;
  onSearchChange: (val: string) => void;
  onSearchFocus: () => void;
  onToggleFilter: () => void;
  onNavigate: (id: string) => void;
}

export function Navbar({
  site,
  navItems,
  activeSection,
  searchQuery,
  activeFilter,
  isSearchOpen,
  onSearchChange,
  onSearchFocus,
  onToggleFilter,
  onNavigate,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  const handleMobileSearchClick = () => {
    setMobileMenuOpen(false);
    onSearchFocus();
  };

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[#16241C]/10 bg-[#F6F5F0]/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand + Nav links */}
        <div className="flex items-center gap-7 lg:gap-10">
          <button
            type="button"
            onClick={() => handleNavClick('beranda')}
            className="flex cursor-pointer items-center gap-2.5 text-left transition hover:opacity-90"
            aria-label={`Kembali ke beranda ${site.brandShort}`}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#1E5631]/15 bg-white shadow-xs sm:h-10 sm:w-10">
              <img
                src="/images/logo/logo.jpeg"
                alt={`Logo ${site.brandShort}`}
                draggable={false}
                className="h-full w-full scale-[1.46] object-cover"
              />
            </span>
            <span className="font-display text-[1.35rem] font-semibold tracking-tight text-[#1E5631] sm:text-[1.45rem]">
              {site.brandShort}
            </span>
          </button>

          <nav className="hidden items-center gap-6 md:flex lg:gap-7" aria-label="Navigasi utama">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative cursor-pointer py-1 text-sm transition-colors ${
                    isActive
                      ? 'font-semibold text-[#16241C]'
                      : 'font-medium text-[#4A5E52] hover:text-[#16241C]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute -bottom-1.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#1E5631]"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right: Search + Filter + Mobile Trigger */}
        <div className="flex items-center gap-2.5">
          <div className="relative hidden sm:block">
            <input
              type="text"
              value={searchQuery}
              onFocus={onSearchFocus}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari program atau UMKM..."
              aria-label="Cari program, potensi, atau anggota"
              className="h-9 w-52 rounded-full border border-[#16241C]/12 bg-white pl-4 pr-9 text-xs text-[#16241C] placeholder:text-[#7A8E82] shadow-xs outline-none transition focus:border-[#1E5631] focus:ring-2 focus:ring-[#1E5631]/15 lg:w-64"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-[#7A8E82] hover:text-[#16241C]"
                aria-label="Hapus pencarian"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <Search className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7A8E82]" />
            )}
          </div>

          <button
            type="button"
            onClick={onToggleFilter}
            aria-label="Buka pencarian dan filter kategori"
            className={`relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border shadow-xs transition ${
              isSearchOpen || activeFilter !== 'semua'
                ? 'border-[#1E5631] bg-[#EAEFE9] text-[#1E5631]'
                : 'border-[#16241C]/12 bg-white text-[#4A5E52] hover:border-[#1E5631]/40 hover:bg-[#EAEFE9] hover:text-[#16241C]'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            {activeFilter !== 'semua' && (
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#B07D32]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#16241C]/12 bg-white text-[#4A5E52] shadow-xs transition hover:border-[#1E5631]/40 hover:bg-[#EAEFE9] hover:text-[#16241C] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer — positioned absolutely so opening/closing never shifts page layout or cancels scroll */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            aria-label="Navigasi seluler"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="absolute left-0 right-0 top-full z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-[#16241C]/12 bg-[#F6F5F0] shadow-lg md:hidden"
          >
            <div className="space-y-3 px-4 py-4">
              <button
                type="button"
                onClick={handleMobileSearchClick}
                aria-label="Cari program, potensi, atau anggota"
                className="relative flex h-10 w-full cursor-pointer touch-manipulation items-center rounded-full border border-[#16241C]/12 bg-white pl-4 pr-10 text-left text-sm shadow-xs transition active:border-[#1E5631]"
              >
                <span className={`truncate ${searchQuery ? 'text-[#16241C]' : 'text-[#7A8E82]'}`}>
                  {searchQuery || 'Cari program atau UMKM...'}
                </span>
                <Search className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A8E82]" />
              </button>

              <div className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`flex w-full cursor-pointer touch-manipulation items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition ${
                        isActive
                          ? 'bg-[#EAEFE9] font-semibold text-[#1E5631]'
                          : 'font-medium text-[#4A5E52] hover:bg-white hover:text-[#16241C] active:bg-[#EAEFE9]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#1E5631]" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      </header>

      {/* Click-outside backdrop for mobile drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
            className="fixed inset-x-0 bottom-0 top-16 z-30 bg-[#16241C]/20 backdrop-blur-[1px] md:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}
