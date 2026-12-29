import { useCallback, useEffect, useRef, useState } from 'react';
import { kkmData } from './data/kkmData';
import type { AnggotaTim, FilterCategory, PotensiUmkm, ProgramKerja } from './types/kkm';
import { Navbar } from './components/Navbar';
import { DynamicBackdrop } from './components/DynamicBackdrop';
import { HeroSection } from './components/HeroSection';
import { ProgramKerjaSection } from './components/ProgramKerjaSection';
import { PotensiUmkmSection } from './components/PotensiUmkmSection';
import { AnggotaSection } from './components/AnggotaSection';
import { PoskoSection } from './components/PoskoSection';
import { Footer } from './components/Footer';
import { SearchFilterOverlay } from './components/SearchFilterOverlay';
import { DetailModal, type ModalPayload } from './components/DetailModal';
import { AllMembersModal } from './components/AllMembersModal';
import { Toast } from './components/Toast';

export default function App() {
  const [activeSection, setActiveSection] = useState('beranda');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('semua');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAllMembersOpen, setIsAllMembersOpen] = useState(false);
  const [modalPayload, setModalPayload] = useState<ModalPayload>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Deterministic scroll-spy synchronized with Navbar and section positions
  useEffect(() => {
    const sectionIds = kkmData.navItems.map((item) => item.id);
    if (sectionIds.length === 0) return;

    let rafId: number | null = null;

    const updateActiveSection = () => {
      rafId = null;
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      let nextActive = sectionIds[0];

      if (scrollY < 40) {
        nextActive = 'beranda';
      } else if (scrollY + vh >= docHeight - 24) {
        nextActive = 'posko';
      } else {
        const anchorY = vh * 0.35;
        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (!el) continue;
          if (el.getBoundingClientRect().top <= anchorY) {
            nextActive = id;
          }
        }
      }

      setActiveSection((prev) => (prev === nextActive ? prev : nextActive));
    };

    const scheduleCheck = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
    };
  }, []);

  // Close search overlay with Escape
  useEffect(() => {
    if (!isSearchOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSearchOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isSearchOpen]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }, []);

  const handleNavigate = useCallback((id: string) => {
    setActiveSection(id);
    const target = document.getElementById(id);
    if (!target) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

    if (id === 'beranda') {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    const headerEl = document.querySelector('header');
    const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 64;
    const extraOffset = 16;
    const targetTop = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - headerHeight - extraOffset,
    );

    window.scrollTo({ top: targetTop, behavior });
  }, []);

  const handleSelectProgram = useCallback((program: ProgramKerja) => {
    setModalPayload({ type: 'proker', data: program });
  }, []);

  const handleSelectPotensi = useCallback((item: PotensiUmkm, preferMedia = false) => {
    setModalPayload({ type: 'potensi', data: item, preferMedia });
  }, []);

  const handleSelectMember = useCallback((member: AnggotaTim) => {
    setModalPayload({ type: 'anggota', data: member });
  }, []);

  return (
    <div className="relative isolate min-h-screen w-full text-[#16241C]">
      <DynamicBackdrop />

      <Navbar
        site={kkmData.site}
        navItems={kkmData.navItems}
        activeSection={activeSection}
        searchQuery={searchQuery}
        activeFilter={activeFilter}
        isSearchOpen={isSearchOpen}
        onSearchChange={(val) => {
          setSearchQuery(val);
          if (!isSearchOpen) setIsSearchOpen(true);
        }}
        onSearchFocus={() => setIsSearchOpen(true)}
        onToggleFilter={() => setIsSearchOpen((prev) => !prev)}
        onNavigate={handleNavigate}
      />

      <main className="relative z-10 w-full overflow-x-clip bg-transparent">
        <HeroSection
          site={kkmData.site}
          onExploreClick={() => handleNavigate('program-kerja')}
          onPoskoClick={() => handleNavigate('posko')}
        />

        <ProgramKerjaSection
          programs={kkmData.programKerja}
          onSelectProgram={handleSelectProgram}
        />

        <PotensiUmkmSection
          items={kkmData.potensiUmkm}
          bottomPillLabel={kkmData.site.bottomLocationPill}
          onSelectItem={handleSelectPotensi}
        />

        <AnggotaSection
          members={kkmData.anggota}
          totalMembers={kkmData.site.totalMembers}
          dplName={kkmData.site.dplName}
          isPaused={Boolean(modalPayload) || isAllMembersOpen}
          onSelectMember={handleSelectMember}
          onViewAllMembers={() => setIsAllMembersOpen(true)}
        />

        <PoskoSection posko={kkmData.posko} onCopySuccess={showToast} />
      </main>

      <Footer site={kkmData.site} />

      <SearchFilterOverlay
        isOpen={isSearchOpen}
        query={searchQuery}
        activeFilter={activeFilter}
        programs={kkmData.programKerja}
        potensi={kkmData.potensiUmkm}
        members={kkmData.anggota}
        onQueryChange={setSearchQuery}
        onFilterChange={setActiveFilter}
        onClose={() => setIsSearchOpen(false)}
        onSelectProgram={handleSelectProgram}
        onSelectPotensi={(item) => handleSelectPotensi(item, false)}
        onSelectMember={handleSelectMember}
      />

      <DetailModal
        payload={modalPayload}
        whatsappNumber={kkmData.posko.whatsappNumber}
        onNotify={showToast}
        onClose={() => setModalPayload(null)}
      />

      <AllMembersModal
        isOpen={isAllMembersOpen}
        members={kkmData.anggota}
        divisionOrder={kkmData.divisionOrder}
        dplName={kkmData.site.dplName}
        onClose={() => setIsAllMembersOpen(false)}
        onSelectMember={handleSelectMember}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
