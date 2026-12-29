import { CheckCircle2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-[60]">
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto flex items-center gap-2.5 rounded-full bg-[#16241C] px-4 py-2.5 text-xs font-medium text-[#F6F5F0] shadow-lg"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4ade80]" />
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
