import {Code2, Megaphone, TrendingUp, Video} from 'lucide-react';
import {motion} from 'motion/react';
import {EDUCATION_LIST, SERVICES, type ServiceItem} from '../data/portfolioData';

function ServiceIcon({iconKey}: {iconKey: ServiceItem['iconKey']}) {
  const cls = 'w-5 h-5';
  switch (iconKey) {
    case 'megaphone':
      return <Megaphone className={cls} />;
    case 'video':
      return <Video className={cls} />;
    case 'trending':
      return <TrendingUp className={cls} />;
    case 'code':
      return <Code2 className={cls} />;
  }
}

export default function ServicesAndEducation() {
  return (
    <>
      {/* SERVICES SECTION */}
      <section
        id="services"
        className="py-20 lg:py-24 border-b border-slate-200 dark:border-white/10"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="mb-12">
            <span className="text-sm font-semibold text-amber-700 dark:text-[#f2b705]">
              Services
            </span>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white [text-wrap:balance]">
              What I can do for you
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((svc, idx) => (
              <motion.div
                key={svc.id}
                initial={{opacity: 0, y: 18}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-40px'}}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group bg-white dark:bg-[#0c1423] border border-slate-200 dark:border-white/10 rounded-2xl p-6 hover:border-amber-600/50 dark:hover:border-[#f2b705]/45 transition-colors duration-200 flex flex-col justify-between shadow-sm dark:shadow-none"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-amber-500/15 dark:bg-[#f2b705]/12 border border-amber-600/25 dark:border-[#f2b705]/25 text-amber-700 dark:text-[#f2b705] flex items-center justify-center group-hover:bg-[#f2b705] group-hover:text-[#0b1220] group-hover:border-[#f2b705] transition-colors duration-200">
                      <ServiceIcon iconKey={svc.iconKey} />
                    </div>
                    <span className="font-mono-tabular text-xs text-slate-500 dark:text-[#9aa9c4]">
                      {svc.number}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {svc.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 dark:text-[#a9b8d1] leading-relaxed">
                    {svc.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section
        id="education"
        className="py-20 lg:py-24 border-b border-slate-200 dark:border-white/10 bg-slate-100/70 dark:bg-[#080e1a] transition-colors duration-200"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="mb-10">
            <span className="text-sm font-semibold text-amber-700 dark:text-[#f2b705]">
              Academic Background
            </span>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white [text-wrap:balance]">
              Education
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EDUCATION_LIST.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-40px'}}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-white dark:bg-[#0c1423] border border-slate-200 dark:border-white/10 rounded-2xl p-6 hover:border-amber-600/45 dark:hover:border-[#f2b705]/40 transition-colors duration-200 shadow-sm dark:shadow-none"
              >
                <div className="font-mono-tabular text-xs text-amber-700 dark:text-[#f2b705] font-semibold">
                  {edu.period}
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {edu.degree}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-[#a9b8d1]">
                  {edu.institution}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
