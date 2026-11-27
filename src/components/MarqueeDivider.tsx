const MARQUEE_ITEMS = [
  'Selected Works',
  'Meta Paid Campaigns',
  'Pinterest Search SEO',
  'Short-Form Reels',
  'Content Calendars',
  'Responsive Front-End Web',
  'Analytics & Reporting',
];

export default function MarqueeDivider() {
  return (
    <div
      className="border-y border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#09101d] py-3.5 overflow-hidden select-none transition-colors duration-200"
      aria-hidden="true"
    >
      <div className="animate-marquee flex items-center gap-8">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-8 shrink-0">
            {MARQUEE_ITEMS.map((item, idx) => (
              <div key={`${dup}-${idx}`} className="flex items-center gap-8">
                <span className="text-sm font-medium tracking-wide text-slate-600 dark:text-[#9aa9c4] whitespace-nowrap">
                  {item}
                </span>
                <span className="text-amber-600 dark:text-[#f2b705] text-xs">·</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
