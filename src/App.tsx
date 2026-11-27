import {MotionConfig} from 'motion/react';
import AboutAndSkills from './components/AboutAndSkills';
import ContactSection from './components/ContactSection';
import ExperienceSection from './components/ExperienceSection';
import Hero from './components/Hero';
import MarqueeDivider from './components/MarqueeDivider';
import Navbar from './components/Navbar';
import ServicesAndEducation from './components/ServicesAndEducation';
import SocialMediaStudio from './components/SocialMediaStudio';
import WorkShowcase from './components/WorkShowcase';
import {ThemeProvider} from './context/ThemeContext';

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#060b14] dark:text-[#eef3fb] flex flex-col transition-colors duration-200">
          <Navbar />
          <main className="flex-1">
            <Hero />
            <MarqueeDivider />
            <WorkShowcase />
            <SocialMediaStudio />
            <AboutAndSkills />
            <ExperienceSection />
            <ServicesAndEducation />
            <ContactSection />
          </main>
          <footer className="border-t border-slate-200 dark:border-white/10 py-8 px-6 text-center text-sm text-slate-600 dark:text-[#9aa9c4] transition-colors duration-200">
            <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
              <span>© Aliza Wali</span>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <span>Social Media Manager · Digital Marketer · Front-End Web Developer</span>
                <span aria-hidden="true">·</span>
                <a
                  href="https://wa.me/923100977004?text=Hi%20Aliza%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-tabular text-amber-700 dark:text-[#f2b705] hover:underline"
                >
                  WhatsApp: 0310-0977004
                </a>
              </div>
            </div>
          </footer>
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}
