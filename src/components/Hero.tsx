import {useEffect, useRef, useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {PORTRAIT_IMAGE, RESULT_METRICS, ROLES, type ResultMetric} from '../data/portfolioData';
import ImageWithFallback from './ImageWithFallback';

function AnimatedCounter({metric}: {metric: ResultMetric}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, {once: true, margin: '-40px'});
  const [display, setDisplay] = useState<string>(
    metric.value.toFixed(metric.decimals) + metric.suffix,
  );

  useEffect(() => {
    if (!inView) return;
    const duration = 1100;
    const start = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = metric.value * eased;
      setDisplay(current.toFixed(metric.decimals) + metric.suffix);
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplay(metric.value.toFixed(metric.decimals) + metric.suffix);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, metric]);

  return (
    <motion.div
      ref={ref}
      initial={{opacity: 0, y: 18}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, margin: '-40px'}}
      transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
      className="group relative bg-white dark:bg-[#0c1423] border border-slate-200 dark:border-white/10 rounded-2xl p-5 hover:border-amber-600/50 dark:hover:border-[#f2b705]/45 transition-colors duration-200 flex flex-col justify-between shadow-sm dark:shadow-none"
    >
      <div>
        <div className="font-mono-tabular text-3xl font-semibold text-amber-700 dark:text-[#f2b705] tracking-tight">
          {display}
        </div>
        <div className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
          {metric.label}
        </div>
        <div className="mt-1 text-xs text-slate-600 dark:text-[#9aa9c4]">{metric.context}</div>
      </div>

      {/* Self-drawing SVG sparkline */}
      <svg
        viewBox="0 0 120 28"
        className="w-full h-7 mt-4 overflow-visible text-amber-600 dark:text-[#f2b705]"
        aria-hidden="true"
      >
        <motion.path
          d={metric.sparkPath}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{pathLength: 0, opacity: 0.3}}
          whileInView={{pathLength: 1, opacity: 1}}
          viewport={{once: true, margin: '-30px'}}
          transition={{duration: 1.15, ease: [0.16, 1, 0.3, 1], delay: 0.15}}
        />
      </svg>
    </motion.div>
  );
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const heroSectionRef = useRef<HTMLElement>(null);

  // Scroll-linked parallax depth on portrait
  const {scrollYProgress} = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  });
  const portraitScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const portraitScrollScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);

  // Interactive 3D tilt + cursor-following specular glint
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glintPctX = useMotionValue(50);
  const glintPctY = useMotionValue(50);

  const smoothX = useSpring(mouseX, {stiffness: 160, damping: 22});
  const smoothY = useSpring(mouseY, {stiffness: 160, damping: 22});
  const smoothGlintX = useSpring(glintPctX, {stiffness: 180, damping: 26});
  const smoothGlintY = useSpring(glintPctY, {stiffness: 180, damping: 26});

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const glintBackground = useMotionTemplate`radial-gradient(340px circle at ${smoothGlintX}% ${smoothGlintY}%, rgba(242, 183, 5, 0.24), transparent 65%)`;

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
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

  return (
    <section
      ref={heroSectionRef}
      id="top"
      className="relative overflow-hidden pt-12 pb-16 lg:pt-16 lg:pb-24"
    >
      {/* Subtle radial atmospheric glow */}
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] w-[560px] h-[560px] rounded-full bg-amber-400/12 dark:bg-[#f2b705]/10 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-32 -left-40 w-[480px] h-[480px] rounded-full bg-sky-400/10 dark:bg-[#38bdf8]/8 blur-[140px]"
        aria-hidden="true"
      />

      <div className="max-w-[1200px] mx-auto px-6">
        {/* Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
              className="flex flex-wrap items-center gap-2 text-sm text-slate-600 dark:text-[#9aa9c4]"
            >
              <span>Islamabad, Pakistan</span>
              <span aria-hidden="true">·</span>
              <span>Available for remote &amp; brand projects</span>
            </motion.div>

            <motion.h1
              initial={{opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
              className="mt-4 font-display font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.02] text-[clamp(2.85rem,6vw,4.75rem)] [text-wrap:balance]"
            >
              Aliza Wali
            </motion.h1>

            {/* Animated Role Switcher */}
            <div className="mt-4 h-8 flex items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={ROLES[roleIndex]}
                  initial={{opacity: 0, y: 12}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -12}}
                  transition={{duration: 0.32, ease: [0.16, 1, 0.3, 1]}}
                  className="text-lg font-semibold text-amber-700 dark:text-[#f2b705]"
                >
                  {ROLES[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <motion.h2
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1]}}
              className="mt-4 font-display text-2xl sm:text-3xl font-bold text-slate-800 dark:text-[#eef3fb] max-w-xl leading-snug [text-wrap:balance]"
            >
              I grow brands on social media and build responsive websites.
            </motion.h2>

            <motion.p
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1]}}
              className="mt-4 text-base text-slate-600 dark:text-[#a9b8d1] leading-relaxed max-w-[60ch]"
            >
              Social media manager and digital marketer from Islamabad. I plan content, run paid
              and organic campaigns, and read the numbers—backed by a Computer System Engineering
              degree and hands-on front-end web development.
            </motion.p>

            <motion.div
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1]}}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0b1220] bg-[#f2b705] rounded-lg hover:bg-[#ffd038] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-white"
              >
                Explore visual work
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#experience"
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-slate-800 dark:text-white border border-slate-300 dark:border-white/20 rounded-lg hover:border-amber-600 dark:hover:border-[#f2b705]/70 hover:text-amber-700 dark:hover:text-[#f2b705] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2b705]"
              >
                See my experience
              </a>
            </motion.div>
          </div>

          {/* Right Animated Portrait Stage with Curtain Reveal, Parallax, 3D Tilt & Specular Glint */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <motion.div
              initial={{opacity: 0, clipPath: 'inset(12% 0% 12% 0% round 16px)', scale: 0.96}}
              animate={{opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 16px)', scale: 1}}
              transition={{duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }}
              className="group relative w-full max-w-[420px] lg:h-full min-h-[420px] rounded-2xl border border-slate-200 dark:border-white/15 bg-slate-900 dark:bg-[#0c1423] overflow-hidden shadow-xl dark:shadow-2xl"
            >
              {/* Kinetic orbital ring behind portrait frame */}
              <motion.div
                animate={{rotate: 360}}
                transition={{duration: 28, repeat: Infinity, ease: 'linear'}}
                className="pointer-events-none absolute -inset-24 rounded-full border border-dashed border-[#f2b705]/25 z-0"
                aria-hidden="true"
              />

              <div className="relative w-full h-full overflow-hidden image-sheen z-10">
                {/* Scroll-linked parallax & Ken Burns drift */}
                <motion.div
                  style={{y: portraitScrollY, scale: portraitScrollScale}}
                  className="w-full h-full"
                >
                  <ImageWithFallback
                    src={PORTRAIT_IMAGE}
                    alt="Aliza Wali — Social Media Manager & Web Developer"
                    fallbackTitle="Aliza Wali"
                    className="w-full h-full object-cover object-top animate-ken-burns transition-transform duration-700 group-hover:scale-105"
                  />
                </motion.div>

                {/* Cursor-following warm golden specular glint */}
                <motion.div
                  style={{background: glintBackground}}
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-screen"
                  aria-hidden="true"
                />

                {/* Measured scrim ensuring 4.5:1 contrast for media caption */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#060b14]/90 via-[#060b14]/25 to-transparent pointer-events-none" />

                <div className="absolute bottom-0 inset-x-0 p-6 flex items-end justify-between gap-4">
                  <div>
                    <div className="text-xs font-medium text-[#f2b705]">
                      Active Client Lead
                    </div>
                    <div className="mt-0.5 text-base font-semibold text-white">
                      FAJ Technical Services L.L.C
                    </div>
                    <div className="text-xs text-[#cbd5e1] mt-0.5">
                      Dubai · 6+ Social Channels
                    </div>
                  </div>
                  <div className="font-mono-tabular text-xs text-[#f2b705] border border-[#f2b705]/30 rounded-md px-2.5 py-1 bg-[#060b14]/75">
                    2025–Now
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Full-Width Animated KPI Proof Strip below the Split */}
        <div id="results" className="mt-16 pt-12 border-t border-slate-200 dark:border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-sm font-semibold text-amber-700 dark:text-[#f2b705]">
                Verified account impact
              </span>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white [text-wrap:balance]">
                Real results from client accounts
              </h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-[#9aa9c4] max-w-md">
              Snapshot from FAJ Technical Services L.L.C (Dubai, appliance repair) across Meta,
              Instagram, and Pinterest.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {RESULT_METRICS.map((metric) => (
              <AnimatedCounter key={metric.id} metric={metric} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
