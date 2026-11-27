import {useRef, useState} from 'react';
import {Maximize2} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {CASE_STUDIES, type CaseStudy} from '../data/portfolioData';
import ImageWithFallback from './ImageWithFallback';
import LightboxModal from './LightboxModal';

const WORK_FILTERS = [
  'All Work',
  'Paid Campaign',
  'Organic SEO',
  'Short-Form Video',
  'Content Operations',
];

function InteractiveCaseCard({
  item,
  index,
  onOpen,
}: {
  item: CaseStudy;
  index: number;
  onOpen: (idx: number) => void;
}) {
  const [showNotes, setShowNotes] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  // Scroll-linked subtle parallax depth inside the image frame
  const {scrollYProgress} = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  // Interactive 3D tilt + cursor-following specular glint
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glintPctX = useMotionValue(50);
  const glintPctY = useMotionValue(50);

  const smoothX = useSpring(mouseX, {stiffness: 170, damping: 24});
  const smoothY = useSpring(mouseY, {stiffness: 170, damping: 24});
  const smoothGlintX = useSpring(glintPctX, {stiffness: 190, damping: 26});
  const smoothGlintY = useSpring(glintPctY, {stiffness: 190, damping: 26});

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const glintBackground = useMotionTemplate`radial-gradient(300px circle at ${smoothGlintX}% ${smoothGlintY}%, rgba(242, 183, 5, 0.22), transparent 65%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    mouseX.set(nx - 0.5);
    mouseY.set(ny - 0.5);
    glintPctX.set(nx * 100);
    glintPctY.set(ny * 100);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    glintPctX.set(50);
    glintPctY.set(50);
  };

  const isReversed = index % 2 === 1;
  const leadMetric = item.metrics[0];

  return (
    <motion.article
      layout
      initial={{opacity: 0, y: 24}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, margin: '-50px'}}
      transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center bg-white dark:bg-[#0c1423] border border-slate-200 dark:border-white/10 rounded-2xl p-6 sm:p-8 shadow-sm dark:shadow-none transition-colors duration-200"
    >
      {/* Animated Visual Showcase Frame */}
      <div ref={frameRef} className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
        <motion.button
          type="button"
          onClick={() => onOpen(index)}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          initial={{clipPath: 'inset(8% 0% 8% 0% round 12px)', opacity: 0.85}}
          whileInView={{clipPath: 'inset(0% 0% 0% 0% round 12px)', opacity: 1}}
          viewport={{once: true, margin: '-40px'}}
          transition={{duration: 0.75, ease: [0.16, 1, 0.3, 1]}}
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
          aria-label={`Inspect ${item.title} visual`}
          className="group relative block w-full text-left rounded-xl border border-slate-200 dark:border-white/15 bg-slate-100 dark:bg-[#070d18] overflow-hidden cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2b705] shadow-md dark:shadow-xl"
        >
          {/* Clean Browser-Style Top Frame Header */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#0b1322] text-xs text-slate-600 dark:text-[#9aa9c4]">
            <span className="font-mono-tabular truncate">{item.filename}</span>
            <span className="inline-flex items-center gap-1.5 text-amber-700 dark:text-[#f2b705] font-medium shrink-0">
              <Maximize2 className="w-3.5 h-3.5 transition-transform duration-200 group-hover:scale-110" />
              Inspect
            </span>
          </div>

          {/* Animated Image Surface with Scroll Parallax, Ken Burns Drift & Specular Glint */}
          <div className="relative aspect-[4/3] overflow-hidden image-sheen bg-slate-200 dark:bg-[#070d18]">
            <motion.div
              style={{y: imageParallaxY}}
              className="w-full h-full scale-[1.12]"
            >
              <ImageWithFallback
                src={item.image}
                alt={item.imageAlt}
                fallbackTitle={item.title}
                className="w-full h-full object-cover animate-ken-burns transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
            </motion.div>

            {/* Cursor-tracking golden spotlight glint */}
            <motion.div
              style={{background: glintBackground}}
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-screen"
              aria-hidden="true"
            />

            {/* Bottom contrast scrim + hover metric reveal */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#060b14]/75 via-[#060b14]/15 to-transparent opacity-65 group-hover:opacity-90 transition-opacity duration-300 pointer-events-none" />

            {leadMetric && (
              <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out">
                <span className="font-medium text-[#cbd5e1]">{item.channel}</span>
                <span className="font-mono-tabular font-semibold text-[#f2b705]">
                  {leadMetric.value} {leadMetric.label}
                </span>
              </div>
            )}
          </div>
        </motion.button>
      </div>

      {/* Content & Tabular Metrics */}
      <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : ''}`}>
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 dark:text-[#9aa9c4]">
          <span className="text-amber-700 dark:text-[#f2b705] font-semibold">{item.category}</span>
          <span aria-hidden="true">·</span>
          <span>{item.channel}</span>
        </div>

        <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white [text-wrap:balance]">
          {item.title}
        </h3>

        <p className="mt-3 text-base text-slate-600 dark:text-[#a9b8d1] leading-relaxed">
          {item.summary}
        </p>

        {/* Clean Hairline Metric Grid */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-slate-200 dark:border-white/10">
          {item.metrics.map((m) => (
            <div
              key={m.label}
              className="bg-slate-50 dark:bg-[#080f1c] border border-slate-200 dark:border-white/8 rounded-xl p-3"
            >
              <div className="font-mono-tabular text-lg font-semibold text-amber-700 dark:text-[#f2b705]">
                {m.value}
              </div>
              <div className="mt-0.5 text-xs text-slate-600 dark:text-[#9aa9c4]">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Interactive Strategy Breakdown Toggle */}
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setShowNotes((prev) => !prev)}
            className="px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-white/15 text-slate-800 dark:text-[#eef3fb] hover:border-amber-600 dark:hover:border-[#f2b705]/60 hover:text-amber-700 dark:hover:text-[#f2b705] transition-colors duration-200 whitespace-nowrap"
          >
            {showNotes ? 'Hide strategy notes' : 'View strategy notes'}
          </button>

          <button
            type="button"
            onClick={() => onOpen(index)}
            className="text-xs font-semibold text-amber-700 dark:text-[#f2b705] hover:underline whitespace-nowrap"
          >
            Open full visual →
          </button>
        </div>

        <AnimatePresence initial={false}>
          {showNotes && (
            <motion.ul
              initial={{opacity: 0, height: 0}}
              animate={{opacity: 1, height: 'auto'}}
              exit={{opacity: 0, height: 0}}
              transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
              className="overflow-hidden mt-4 pt-4 border-t border-slate-200 dark:border-white/10 space-y-2 text-sm text-slate-700 dark:text-[#cbd5e1]"
            >
              {item.highlights.map((note, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-amber-600 dark:bg-[#f2b705] shrink-0" />
                  <span>{note}</span>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

export default function WorkShowcase() {
  const [filter, setFilter] = useState<string>('All Work');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    filter === 'All Work'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === filter);

  return (
    <section id="work" className="py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-sm font-semibold text-amber-700 dark:text-[#f2b705]">
              Visual Case Studies
            </span>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white [text-wrap:balance]">
              Selected work
            </h2>
            <p className="mt-2 text-base text-slate-600 dark:text-[#a9b8d1] max-w-xl">
              Campaign visuals and live execution across paid ads, Pinterest search, reels, and
              weekly publishing. Click any visual to inspect full-screen.
            </p>
          </div>

          {/* Interactive Category Filter Control */}
          <div
            role="tablist"
            aria-label="Filter case studies"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-[#0c1423] border border-slate-200 dark:border-white/10 rounded-xl"
          >
            {WORK_FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#f2b705] text-[#0b1220] shadow-xs'
                      : 'text-slate-600 dark:text-[#9aa9c4] hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-8">
          {visibleItems.map((item) => {
            const globalIndex = CASE_STUDIES.findIndex((c) => c.id === item.id);
            return (
              <InteractiveCaseCard
                key={item.id}
                item={item}
                index={globalIndex}
                onOpen={(idx) => setLightboxIndex(idx)}
              />
            );
          })}
        </div>
      </div>

      <LightboxModal
        items={CASE_STUDIES}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(idx) => setLightboxIndex(idx)}
      />
    </section>
  );
}
