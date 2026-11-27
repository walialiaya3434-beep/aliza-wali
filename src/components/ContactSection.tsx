import {useState} from 'react';
import {Check, Copy, Mail, MessageCircle} from 'lucide-react';
import {motion} from 'motion/react';

const EMAIL = 'Walialiaya3434@gmail.com';
const PHONE = '0310-0977004';
const WHATSAPP_HREF =
  'https://wa.me/923100977004?text=Hi%20Aliza%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.';

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API unavailable in restricted frames
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-50px'}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="relative overflow-hidden rounded-3xl bg-[#0c1423] text-[#eef3fb] dark:bg-[#eef3fb] dark:text-[#0b1220] border border-slate-800 dark:border-transparent px-6 py-12 sm:px-12 sm:py-16 text-center shadow-2xl transition-colors duration-200"
        >
          <span className="text-sm font-semibold text-[#f2b705] dark:text-[#8c6400]">
            Get in Touch
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-white dark:text-[#0b1220] [text-wrap:balance]">
            Let&apos;s talk about your project
          </h2>
          <p className="mt-3 text-base text-[#cbd5e1] dark:text-[#3c4d6f] max-w-lg mx-auto">
            Based in Islamabad, Pakistan. Reach out directly by email or click my number to chat
            on WhatsApp.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0b1220] bg-[#f2b705] rounded-xl hover:bg-[#ffd038] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white dark:focus-visible:ring-[#0b1220]"
            >
              <Mail className="w-4 h-4" />
              {EMAIL}
            </a>

            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat on WhatsApp at ${PHONE}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white dark:text-[#0b1220] border border-white/25 dark:border-[#0b1220]/25 rounded-xl hover:bg-white hover:text-[#0b1220] dark:hover:bg-[#0b1220] dark:hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white dark:focus-visible:ring-[#0b1220]"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp · {PHONE}
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => handleCopy(EMAIL, 'email')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#cbd5e1] dark:text-[#3c4d6f] hover:text-white dark:hover:text-[#0b1220] border border-white/15 dark:border-[#0b1220]/15 rounded-lg transition-colors"
            >
              {copiedField === 'email' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-700" />
                  Email copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy email
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleCopy(PHONE, 'phone')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#cbd5e1] dark:text-[#3c4d6f] hover:text-white dark:hover:text-[#0b1220] border border-white/15 dark:border-[#0b1220]/15 rounded-lg transition-colors"
            >
              {copiedField === 'phone' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-700" />
                  Phone copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy phone
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
