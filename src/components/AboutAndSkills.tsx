import {useState} from 'react';
import {motion} from 'motion/react';
import {QUICK_FACTS, SKILL_GROUPS} from '../data/portfolioData';

type SkillFilter = 'all' | 'marketing' | 'tech';

export default function AboutAndSkills() {
  const [skillFilter, setSkillFilter] = useState<SkillFilter>('all');

  const visibleSkills =
    skillFilter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.category === skillFilter);

  return (
    <>
      {/* ABOUT SECTION */}
      <section
        id="about"
        className="py-20 lg:py-24 border-b border-slate-200 dark:border-white/10"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <motion.div
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-50px'}}
              transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
              className="lg:col-span-7"
            >
              <span className="text-sm font-semibold text-amber-700 dark:text-[#f2b705]">
                Who I Am
              </span>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white [text-wrap:balance]">
                Technology background, marketing mindset.
              </h2>

              <div className="mt-6 space-y-4 text-base text-slate-700 dark:text-[#cbd5e1] leading-relaxed max-w-[65ch]">
                <p>
                  Hi, I&apos;m Aliza. I help brands show up consistently, sound like themselves,
                  and turn organic views and paid clicks into real enquiries.
                </p>
                <p>
                  I started with a Computer System Engineering degree and a front-end web
                  development internship, which taught me to think in systems and trust measurable
                  data. Today I apply that discipline to content calendars, Meta paid campaigns,
                  and channel analytics.
                </p>
                <p>
                  Right now I manage social media for FAJ Technical Services L.L.C, a Dubai
                  appliance repair company, across Facebook, Instagram, Pinterest, and short-form
                  video.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-50px'}}
              transition={{duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
              className="lg:col-span-5 bg-white dark:bg-[#0c1423] border border-slate-200 dark:border-white/10 rounded-2xl p-6 shadow-sm dark:shadow-none"
            >
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white pb-4 border-b border-slate-200 dark:border-white/10">
                Quick facts
              </h3>
              <dl className="divide-y divide-slate-200 dark:divide-white/10">
                {QUICK_FACTS.map((fact) => (
                  <div key={fact.label} className="py-3.5 first:pt-4 last:pb-1">
                    <dt className="text-xs font-medium text-amber-700 dark:text-[#f2b705]">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-sm text-slate-800 dark:text-[#eef3fb] leading-relaxed">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section
        id="skills"
        className="py-20 lg:py-24 border-b border-slate-200 dark:border-white/10 bg-slate-100/70 dark:bg-[#080e1a] transition-colors duration-200"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-sm font-semibold text-amber-700 dark:text-[#f2b705]">
                Capabilities
              </span>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white [text-wrap:balance]">
                Skills &amp; tools
              </h2>
              <p className="mt-2 text-base text-slate-600 dark:text-[#a9b8d1]">
                The creative, analytical, and engineering capabilities I bring to a team.
              </p>
            </div>

            {/* Interactive Segmented Filter */}
            <div
              role="tablist"
              aria-label="Filter skills"
              className="inline-flex items-center gap-1 p-1 bg-white dark:bg-[#0c1423] border border-slate-200 dark:border-white/10 rounded-xl self-start md:self-auto"
            >
              {(
                [
                  {id: 'all', label: 'All Skills'},
                  {id: 'marketing', label: 'Social & Marketing'},
                  {id: 'tech', label: 'Web & Tools'},
                ] as const
              ).map((tab) => {
                const active = skillFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSkillFilter(tab.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#f2b705] text-[#0b1220] shadow-xs'
                        : 'text-slate-600 dark:text-[#9aa9c4] hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleSkills.map((group) => (
              <motion.div
                layout
                key={group.id}
                initial={{opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-40px'}}
                transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
                className="bg-white dark:bg-[#0c1423] border border-slate-200 dark:border-white/10 rounded-2xl p-6 hover:border-amber-600/45 dark:hover:border-[#f2b705]/40 transition-colors duration-200 shadow-sm dark:shadow-none"
              >
                <h3 className="font-display text-lg font-bold text-amber-700 dark:text-[#f2b705]">
                  {group.title}
                </h3>
                {/* Zero-pill clean unboxed metadata list */}
                <p className="mt-3 text-sm text-slate-700 dark:text-[#dbe5f5] leading-relaxed">
                  {group.items.map((item, idx) => (
                    <span key={item}>
                      <span>{item}</span>
                      {idx < group.items.length - 1 && (
                        <span
                          className="mx-2 text-amber-600/80 dark:text-[#f2b705]/70"
                          aria-hidden="true"
                        >
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
