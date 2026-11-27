import {useEffect, useState} from 'react';
import {Menu, Moon, Sun, X} from 'lucide-react';
import {motion, useScroll, useSpring} from 'motion/react';
import {useTheme} from '../context/ThemeContext';

const NAV_ITEMS = [
  {id: 'results', label: 'Results'},
  {id: 'work', label: 'Work'},
  {id: 'studio', label: 'Studio'},
  {id: 'experience', label: 'Experience'},
  {id: 'contact', label: 'Contact'},
];

export default function Navbar() {
  const [activeId, setActiveId] = useState<string>('results');
  const [mobileOpen, setMobileOpen] = useState(false);
  const {theme, toggleTheme} = useTheme();

  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {rootMargin: '-38% 0px -52% 0px'},
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white/88 dark:bg-[#060b14]/88 backdrop-blur-md border-b border-slate-200 dark:border-white/10 transition-colors duration-200">
      {/* Compositor-only scroll progress indicator */}
      <motion.div
        style={{scaleX, transformOrigin: '0% 50%'}}
        className="h-[2px] w-full bg-[#f2b705] absolute top-0 left-0 right-0"
        aria-hidden="true"
      />

      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white hover:text-amber-700 dark:hover:text-[#f2b705] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2b705] rounded-sm"
        >
          Aliza Wali
        </a>

        {/* Zone 2: Clean single-line text navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2b705] rounded-sm ${
                  isActive
                    ? 'text-slate-900 dark:text-white'
                    : 'text-slate-600 dark:text-[#9aa9c4] hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navUnderline"
                    transition={{type: 'spring', stiffness: 360, damping: 32}}
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-amber-600 dark:bg-[#f2b705]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + 1 Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-white/15 bg-slate-100/80 dark:bg-white/5 text-slate-700 dark:text-[#eef3fb] hover:border-amber-600/60 dark:hover:border-[#f2b705]/60 hover:text-amber-700 dark:hover:text-[#f2b705] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2b705]"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-[#0b1220] bg-[#f2b705] rounded-lg hover:bg-[#ffd038] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-white"
          >
            Work with me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 dark:border-white/10 text-slate-900 dark:text-[#eef3fb] hover:border-slate-400 dark:hover:border-white/25 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#060b14] px-6 py-4 space-y-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-base font-medium text-slate-700 dark:text-[#cbd5e1] hover:text-amber-700 dark:hover:text-[#f2b705] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-2 inline-flex w-full items-center justify-center px-4 py-2.5 text-sm font-semibold text-[#0b1220] bg-[#f2b705] rounded-lg"
          >
            Work with me
          </a>
        </div>
      )}
    </header>
  );
}
