import { useEffect, useMemo } from 'react';
import { Users, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { AnggotaTim } from '../types/kkm';
import { MemberIdCard } from './MemberIdCard';

interface AllMembersModalProps {
  isOpen: boolean;
  members: AnggotaTim[];
  divisionOrder: string[];
  dplName?: string;
  onClose: () => void;
  onSelectMember: (member: AnggotaTim) => void;
}

export function AllMembersModal({
  isOpen,
  members,
  divisionOrder,
  dplName,
  onClose,
  onSelectMember,
}: AllMembersModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const { orderedMembers, divisionCount } = useMemo(() => {
    const map = new Map<string, AnggotaTim[]>();

    for (const div of divisionOrder) {
      map.set(div, []);
    }

    for (const member of members) {
      const existing = map.get(member.division);
      if (existing) {
        existing.push(member);
      } else {
        map.set(member.division, [member]);
      }
    }

    const nonEmpty = Array.from(map.values()).filter((list) => list.length > 0);
    return {
      orderedMembers: nonEmpty.flat(),
      divisionCount: nonEmpty.length,
    };
  }, [members, divisionOrder]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#16241C]/45 p-3 backdrop-blur-xs sm:p-5"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Struktur lengkap tim dan divisi KKM"
            className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-[24px] border border-[#16241C]/12 bg-[#F6F5F0] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[#16241C]/10 bg-white/90 px-5 py-4 backdrop-blur-sm sm:px-7">
              <div>
                <div className="font-display flex items-center gap-2 text-lg font-semibold tracking-[-0.01em] text-[#16241C]">
                  <Users className="h-4 w-4 text-[#1E5631]" />
                  <span>Struktur Lengkap Tim KKM</span>
                </div>
                <p className="mt-0.5 font-sans text-xs text-[#52665A]">
                  {members.length} Mahasiswa · {divisionCount} Divisi
                  {dplName?.trim() ? ` · DPL ${dplName.trim()}` : ' · Gampong Kubu'}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup daftar anggota"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#16241C]/15 bg-[#F6F5F0] text-[#16241C] transition hover:bg-[#EAEFE9]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Responsive Full-Bleed ID Card Grid */}
            <div className="overflow-y-auto p-5 sm:p-6">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {orderedMembers.map((member) => (
                  <MemberIdCard
                    key={member.id}
                    member={member}
                    onSelect={(selected) => {
                      onClose();
                      onSelectMember(selected);
                    }}
                    className="w-full"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
