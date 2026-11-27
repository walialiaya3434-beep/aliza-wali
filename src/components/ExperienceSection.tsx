import {useRef} from 'react';
import {motion, useScroll, useSpring} from 'motion/react';
import {EXPERIENCE_LIST} from '../data/portfolioData';

export default function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const {scrollYProgress} = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="py-20 lg:py-24 border-b border-slate-200 dark:border-white/10 bg-slate-100/70 dark:bg-[#080e1a] transition-colors duration-200"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="mb-12">
          <span className="text-sm font-semibold text-amber-700 dark:text-[#f2b705]">
            Career Path
          </span>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white [text-wrap:balance]">
            Experience
          </h2>
          <p className="mt-2 text-base text-slate-600 dark:text-[#a9b8d1]">
            Where I have worked and the responsibilities I delivered.
          </p>
        </div>

        <div ref={containerRef} className="relative pl-8 sm:pl-10">
          {/* Background vertical rail */}
          <div
            className="absolute left-3 top-2 bottom-2 w-[2px] bg-slate-300 dark:bg-white/10 rounded-full"
            aria-hidden="true"
          />

          {/* Scroll-linked animated gold fill rail (compositor scaleY) */}
          <motion.div
            style={{scaleY, transformOrigin: '50% 0%'}}
            className="absolute left-3 top-2 bottom-2 w-[2px] bg-amber-600 dark:bg-[#f2b705] rounded-full"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {EXPERIENCE_LIST.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{opacity: 0, x: -16}}
                whileInView={{opacity: 1, x: 0}}
                viewport={{once: true, margin: '-50px'}}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative bg-white dark:bg-[#0c1423] border border-slate-200 dark:border-white/10 rounded-2xl p-6 sm:p-8 hover:border-amber-600/45 dark:hover:border-[#f2b705]/40 transition-colors duration-200 shadow-sm dark:shadow-none"
              >
                {/* Timeline node */}
                <span
                  className="absolute -left-[27px] sm:-left-[35px] top-8 w-3.5 h-3.5 rounded-full bg-slate-50 dark:bg-[#060b14] border-2 border-amber-600 dark:border-[#f2b705]"
                  aria-hidden="true"
                />

                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 dark:text-[#9aa9c4]">
                  <span className="font-mono-tabular text-amber-700 dark:text-[#f2b705] font-semibold">
                    {exp.period}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{exp.company}</span>
                  <span aria-hidden="true">·</span>
                  <span>{exp.location}</span>
                </div>

                <h3 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {exp.role}
                </h3>

                <ul className="mt-4 space-y-2.5 text-sm sm:text-base text-slate-700 dark:text-[#cbd5e1]">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-3">
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-amber-600 dark:bg-[#f2b705] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
