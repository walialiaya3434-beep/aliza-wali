import {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import type {CaseStudy} from '../data/portfolioData';
import ImageWithFallback from './ImageWithFallback';

interface LightboxModalProps {
  items: CaseStudy[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (newIndex: number) => void;
}

export default function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const [zoomed, setZoomed] = useState(false);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    setZoomed(false);
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.22}}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-50 bg-slate-950/88 dark:bg-[#040810]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{opacity: 0, scale: 0.94, y: 12}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.94, y: 12}}
            transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-white dark:bg-[#0c1423] border border-slate-200 dark:border-white/15 rounded-2xl overflow-hidden shadow-2xl"
          >
            {/* Top Toolbar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-white/10">
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-[#9aa9c4] truncate">
                <span className="text-amber-700 dark:text-[#f2b705] font-semibold">
                  {current.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{current.channel}</span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-white/10 text-slate-800 dark:text-[#eef3fb] hover:border-amber-600 dark:hover:border-[#f2b705] hover:text-amber-700 dark:hover:text-[#f2b705] transition-colors"
                >
                  {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close visual viewer"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-white/10 text-slate-800 dark:text-[#eef3fb] hover:bg-[#f2b705] hover:text-[#0b1220] hover:border-[#f2b705] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Image Stage */}
            <div className="relative bg-slate-100 dark:bg-[#060b14] overflow-hidden flex items-center justify-center h-[52vh] sm:h-[58vh]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{opacity: 0, x: 16}}
                  animate={{opacity: 1, x: 0}}
                  exit={{opacity: 0, x: -16}}
                  transition={{duration: 0.24}}
                  className="w-full h-full flex items-center justify-center p-4"
                >
                  <div
                    className={`w-full h-full transition-transform duration-300 ease-out ${
                      zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                    }`}
                    onClick={() => setZoomed((z) => !z)}
                  >
                    <ImageWithFallback
                      src={current.image}
                      alt={current.imageAlt}
                      fallbackTitle={current.title}
                      className="w-full h-full object-contain rounded-lg"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer Caption & Navigation */}
            <div className="px-5 py-4 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {current.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-[#a9b8d1] max-w-2xl">
                  {current.summary}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono-tabular text-xs text-slate-600 dark:text-[#9aa9c4] mr-2">
                  {activeIndex + 1} / {items.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onChangeIndex((activeIndex - 1 + items.length) % items.length)
                  }
                  aria-label="Previous visual"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-white/15 text-slate-900 dark:text-white hover:border-amber-600 dark:hover:border-[#f2b705] hover:text-amber-700 dark:hover:text-[#f2b705] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                  aria-label="Next visual"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-white/15 text-slate-900 dark:text-white hover:border-amber-600 dark:hover:border-[#f2b705] hover:text-amber-700 dark:hover:text-[#f2b705] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
