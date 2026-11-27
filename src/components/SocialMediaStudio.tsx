import {useEffect, useState} from 'react';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Layers,
  Play,
  RotateCcw,
  Sliders,
  Sparkles,
  Workflow,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {
  AUTOMATION_PIPELINES,
  FORMAT_PLAYBOOKS,
  PLATFORM_CHANNELS,
  WEEKLY_CALENDAR,
} from '../data/socialStudioData';

type StudioTab = 'calendar' | 'automation' | 'formats' | 'roi';
type GoalType = 'leads' | 'reach' | 'video';

export default function SocialMediaStudio() {
  const [activeTab, setActiveTab] = useState<StudioTab>('calendar');

  // Tab 1: Content Calendar state
  const [selectedDayId, setSelectedDayId] = useState<string>(WEEKLY_CALENDAR[0].id);
  const [calendarAutoOptimized, setCalendarAutoOptimized] = useState(false);

  // Tab 2: Automation Pipeline state
  const [selectedPipelineId, setSelectedPipelineId] = useState<string>(
    AUTOMATION_PIPELINES[0].id,
  );
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  // Tab 3: Creative Formats & Hook Lab state
  const [selectedPlaybookId, setSelectedPlaybookId] = useState<string>(FORMAT_PLAYBOOKS[0].id);
  const [slideIdx, setSlideIdx] = useState<number>(0);

  // Tab 4: ROI & Funnel Estimator state
  const [monthlyBudget, setMonthlyBudget] = useState<number>(500);
  const [goalType, setGoalType] = useState<GoalType>('leads');

  // Platform Matrix selection
  const [activePlatformId, setActivePlatformId] = useState<string>(PLATFORM_CHANNELS[0].id);

  const selectedDay =
    WEEKLY_CALENDAR.find((d) => d.id === selectedDayId) ?? WEEKLY_CALENDAR[0];
  const selectedPipeline =
    AUTOMATION_PIPELINES.find((p) => p.id === selectedPipelineId) ?? AUTOMATION_PIPELINES[0];
  const selectedPlaybook =
    FORMAT_PLAYBOOKS.find((f) => f.id === selectedPlaybookId) ?? FORMAT_PLAYBOOKS[0];
  const selectedPlatform =
    PLATFORM_CHANNELS.find((p) => p.id === activePlatformId) ?? PLATFORM_CHANNELS[0];

  // Run animated step-by-step workflow simulation
  useEffect(() => {
    if (!isSimulating) return;
    const timer = window.setInterval(() => {
      setActiveStepIdx((prev) => {
        if (prev >= selectedPipeline.steps.length - 1) {
          setIsSimulating(false);
          return prev;
        }
        return prev + 1;
      });
    }, 850);
    return () => window.clearInterval(timer);
  }, [isSimulating, selectedPipeline.steps.length]);

  const handleRunSimulation = () => {
    setActiveStepIdx(0);
    setIsSimulating(true);
  };

  // ROI Calculations grounded in Aliza's live Meta campaign benchmark (AED 97.97 -> 6,391 impr, 82 clicks, 32 profile visits)
  const goalMultiplier =
    goalType === 'leads'
      ? {impr: 65, clicks: 0.84, enquiries: 0.16, mix: 'Paid Ads + Stories + WhatsApp CTA'}
      : goalType === 'reach'
        ? {impr: 112, clicks: 0.55, enquiries: 0.09, mix: 'Pinterest SEO + Carousels + Boosted Posts'}
        : {impr: 92, clicks: 0.68, enquiries: 0.12, mix: 'Short-Form Reels + TikTok + Shorts'};

  const estImpressions = Math.round(monthlyBudget * goalMultiplier.impr);
  const estClicks = Math.round(monthlyBudget * goalMultiplier.clicks);
  const estEnquiries = Math.max(4, Math.round(monthlyBudget * goalMultiplier.enquiries));
  const estContentPieces = Math.round(20 + monthlyBudget / 120);

  return (
    <section
      id="studio"
      className="py-20 lg:py-24 border-y border-slate-200 dark:border-white/10 bg-slate-100/70 dark:bg-[#080e1a] transition-colors duration-200"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-sm font-semibold text-amber-700 dark:text-[#f2b705]">
              Full-Stack Social Media Operations
            </span>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white [text-wrap:balance]">
              Social media &amp; automation studio
            </h2>
            <p className="mt-2 text-base text-slate-600 dark:text-[#a9b8d1] max-w-2xl">
              Explore everything I manage in a real social media workflow—from weekly publishing
              calendars and automated DM-to-WhatsApp funnels to Reels hook frameworks and campaign
              ROI planning.
            </p>
          </div>

          {/* Interactive 4-Tab Studio Switcher */}
          <div
            role="tablist"
            aria-label="Social media workflow tools"
            className="flex flex-wrap items-center gap-1 p-1 bg-white dark:bg-[#0c1423] border border-slate-200 dark:border-white/10 rounded-xl"
          >
            {(
              [
                {id: 'calendar', label: 'Content Calendar', icon: Calendar},
                {id: 'automation', label: 'Automation Flows', icon: Workflow},
                {id: 'formats', label: 'Content & Hooks', icon: Layers},
                {id: 'roi', label: 'ROI Estimator', icon: Sliders},
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#f2b705] text-[#0b1220] shadow-xs'
                      : 'text-slate-600 dark:text-[#9aa9c4] hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Studio Interactive Panel */}
        <div className="bg-white dark:bg-[#0c1423] border border-slate-200 dark:border-white/10 rounded-2xl p-6 sm:p-8 shadow-sm dark:shadow-none">
          <AnimatePresence mode="wait">
            {/* TAB 1: WEEKLY CONTENT CALENDAR */}
            {activeTab === 'calendar' && (
              <motion.div
                key="calendar"
                initial={{opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -10}}
                transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-white/10">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      7-Day Multi-Platform Publishing Schedule
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-[#9aa9c4]">
                      Select any day to inspect the post format, hook, and conversion CTA.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setCalendarAutoOptimized((prev) => !prev)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-white/15 text-slate-800 dark:text-[#eef3fb] hover:border-amber-600 dark:hover:border-[#f2b705] hover:text-amber-700 dark:hover:text-[#f2b705] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-[#f2b705]" />
                    {calendarAutoOptimized ? 'Peak-Time Auto-Queue: On' : 'Optimize Peak Posting Times'}
                  </button>
                </div>

                {/* Day Selector Strip */}
                <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                  {WEEKLY_CALENDAR.map((slot, idx) => {
                    const isSelected = slot.id === selectedDayId;
                    return (
                      <motion.button
                        key={slot.id}
                        type="button"
                        layout
                        onClick={() => setSelectedDayId(slot.id)}
                        transition={{duration: 0.25, delay: calendarAutoOptimized ? idx * 0.03 : 0}}
                        className={`text-left rounded-xl p-3.5 border transition-colors duration-200 ${
                          isSelected
                            ? 'bg-[#f2b705] text-[#0b1220] border-[#f2b705]'
                            : 'bg-slate-50 dark:bg-[#080f1c] border-slate-200 dark:border-white/10 text-slate-900 dark:text-white hover:border-amber-600/50 dark:hover:border-[#f2b705]/45'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-bold">{slot.day}</span>
                          <span
                            className={`font-mono-tabular text-[11px] ${
                              isSelected
                                ? 'text-[#0b1220]/80'
                                : 'text-slate-500 dark:text-[#9aa9c4]'
                            }`}
                          >
                            {calendarAutoOptimized ? 'Peak' : slot.time}
                          </span>
                        </div>
                        <div
                          className={`mt-2 text-xs font-semibold truncate ${
                            isSelected
                              ? 'text-[#0b1220]'
                              : 'text-amber-700 dark:text-[#f2b705]'
                          }`}
                        >
                          {slot.format}
                        </div>
                        <div
                          className={`mt-1 text-xs line-clamp-2 ${
                            isSelected
                              ? 'text-[#0b1220]/85'
                              : 'text-slate-600 dark:text-[#9aa9c4]'
                          }`}
                        >
                          {slot.platform}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Selected Day Brief */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedDay.id}
                    initial={{opacity: 0, y: 10}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: -10}}
                    transition={{duration: 0.22}}
                    className="mt-6 rounded-xl bg-slate-50 dark:bg-[#080f1c] border border-slate-200 dark:border-white/10 p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
                  >
                    <div className="lg:col-span-8">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-[#9aa9c4]">
                        <span className="font-semibold text-amber-700 dark:text-[#f2b705]">
                          {selectedDay.day} · {selectedDay.time}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{selectedDay.platform}</span>
                        <span aria-hidden="true">·</span>
                        <span>{selectedDay.format}</span>
                      </div>
                      <h4 className="mt-2 font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                        {selectedDay.topic}
                      </h4>
                      <p className="mt-2 text-sm text-slate-700 dark:text-[#cbd5e1]">
                        <strong className="font-semibold text-slate-900 dark:text-white">
                          Hook:{' '}
                        </strong>
                        {selectedDay.hook}
                      </p>
                    </div>

                    <div className="lg:col-span-4 space-y-2.5 lg:border-l lg:border-slate-200 dark:lg:border-white/10 lg:pl-6">
                      <div>
                        <div className="text-xs text-slate-500 dark:text-[#9aa9c4]">
                          Primary Objective
                        </div>
                        <div className="text-sm font-semibold text-slate-900 dark:text-white">
                          {selectedDay.objective}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 dark:text-[#9aa9c4]">
                          Call to Action
                        </div>
                        <div className="text-sm font-medium text-amber-700 dark:text-[#f2b705]">
                          {selectedDay.cta}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            )}

            {/* TAB 2: WORKFLOW AUTOMATION PIPELINES */}
            {activeTab === 'automation' && (
              <motion.div
                key="automation"
                initial={{opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -10}}
                transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-white/10">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      Social Media Workflow Automations
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-[#9aa9c4]">
                      Automated DM capture, cross-platform repurposing, and ROI reporting loops.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleRunSimulation}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0b1220] bg-[#f2b705] rounded-lg hover:bg-[#ffd038] transition-colors whitespace-nowrap"
                    >
                      <Play className="w-3.5 h-3.5" />
                      {isSimulating ? 'Running Flow...' : 'Run Flow Simulation'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsSimulating(false);
                        setActiveStepIdx(0);
                      }}
                      aria-label="Reset workflow simulation"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-white/15 text-slate-700 dark:text-[#eef3fb] hover:border-amber-600 dark:hover:border-[#f2b705] transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Pipeline Selector Buttons */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {AUTOMATION_PIPELINES.map((pipe) => {
                    const active = pipe.id === selectedPipelineId;
                    return (
                      <button
                        key={pipe.id}
                        type="button"
                        onClick={() => {
                          setSelectedPipelineId(pipe.id);
                          setIsSimulating(false);
                          setActiveStepIdx(0);
                        }}
                        className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-[#0b1220] dark:border-white'
                            : 'bg-slate-50 dark:bg-[#080f1c] text-slate-700 dark:text-[#cbd5e1] border-slate-200 dark:border-white/10 hover:border-amber-600/50 dark:hover:border-[#f2b705]/45'
                        }`}
                      >
                        {pipe.name}
                      </button>
                    );
                  })}
                </div>

                {/* Trigger -> Outcome Metadata Row */}
                <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-[#9aa9c4]">
                  <span>
                    <strong className="text-slate-900 dark:text-white">Trigger:</strong>{' '}
                    {selectedPipeline.trigger}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    <strong className="text-slate-900 dark:text-white">Outcome:</strong>{' '}
                    {selectedPipeline.outcome}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular font-semibold text-amber-700 dark:text-[#f2b705]">
                    Saves ~{selectedPipeline.timeSaved}
                  </span>
                </div>

                {/* Animated 4-Step Pipeline Grid */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {selectedPipeline.steps.map((step, idx) => {
                    const isActiveStep = idx === activeStepIdx;
                    const isCompleted = idx < activeStepIdx;

                    return (
                      <motion.button
                        key={step.stepNumber}
                        type="button"
                        onClick={() => {
                          setIsSimulating(false);
                          setActiveStepIdx(idx);
                        }}
                        animate={{
                          y: isActiveStep ? -4 : 0,
                        }}
                        transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
                        className={`relative text-left rounded-xl p-5 border transition-colors duration-200 ${
                          isActiveStep
                            ? 'bg-amber-50/70 dark:bg-[#131f36] border-amber-600 dark:border-[#f2b705]'
                            : isCompleted
                              ? 'bg-slate-50 dark:bg-[#091221] border-amber-600/35 dark:border-[#f2b705]/35'
                              : 'bg-slate-50 dark:bg-[#080f1c] border-slate-200 dark:border-white/10'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono-tabular text-xs font-semibold text-amber-700 dark:text-[#f2b705]">
                            Step {step.stepNumber}
                          </span>
                          {idx < selectedPipeline.steps.length - 1 && (
                            <ArrowRight
                              className={`hidden lg:block w-3.5 h-3.5 ${
                                isActiveStep
                                  ? 'text-amber-700 dark:text-[#f2b705]'
                                  : 'text-slate-400 dark:text-white/25'
                              }`}
                            />
                          )}
                        </div>
                        <h4 className="mt-2 font-display text-base font-bold text-slate-900 dark:text-white">
                          {step.title}
                        </h4>
                        <p className="mt-1.5 text-xs text-slate-600 dark:text-[#a9b8d1] leading-relaxed">
                          {step.detail}
                        </p>
                        <div className="mt-3 pt-2.5 border-t border-slate-200 dark:border-white/10 text-[11px] font-medium text-slate-500 dark:text-[#9aa9c4]">
                          {step.tool}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* TAB 3: CREATIVE FORMATS & HOOK LAB */}
            {activeTab === 'formats' && (
              <motion.div
                key="formats"
                initial={{opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -10}}
                transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-white/10">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      Content Formats &amp; Hook Architecture
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-[#9aa9c4]">
                      Switch formats and step through the exact story &amp; copy structure used on
                      client accounts.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {FORMAT_PLAYBOOKS.map((pb) => {
                      const active = pb.id === selectedPlaybookId;
                      return (
                        <button
                          key={pb.id}
                          type="button"
                          onClick={() => {
                            setSelectedPlaybookId(pb.id);
                            setSlideIdx(0);
                          }}
                          className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                            active
                              ? 'bg-[#f2b705] text-[#0b1220] border-[#f2b705]'
                              : 'bg-slate-50 dark:bg-[#080f1c] text-slate-700 dark:text-[#cbd5e1] border-slate-200 dark:border-white/10 hover:border-amber-600/50 dark:hover:border-[#f2b705]/45'
                          }`}
                        >
                          {pb.format}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Left Narrative */}
                  <div className="lg:col-span-5">
                    <div className="text-xs font-medium text-slate-600 dark:text-[#9aa9c4]">
                      <span className="text-amber-700 dark:text-[#f2b705] font-semibold">
                        {selectedPlaybook.platforms}
                      </span>
                      <span className="mx-2" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-mono-tabular">{selectedPlaybook.cadence}</span>
                    </div>
                    <h4 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white [text-wrap:balance]">
                      {selectedPlaybook.headline}
                    </h4>
                    <p className="mt-3 text-sm text-slate-600 dark:text-[#a9b8d1] leading-relaxed">
                      {selectedPlaybook.description}
                    </p>

                    <div className="mt-6 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIdx(
                            (prev) =>
                              (prev - 1 + selectedPlaybook.slides.length) %
                              selectedPlaybook.slides.length,
                          )
                        }
                        aria-label="Previous structure slide"
                        className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-white/15 text-slate-800 dark:text-white hover:border-amber-600 dark:hover:border-[#f2b705] transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIdx((prev) => (prev + 1) % selectedPlaybook.slides.length)
                        }
                        aria-label="Next structure slide"
                        className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-white/15 text-slate-800 dark:text-white hover:border-amber-600 dark:hover:border-[#f2b705] transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                      <span className="ml-2 font-mono-tabular text-xs text-slate-500 dark:text-[#9aa9c4]">
                        Slide {slideIdx + 1} of {selectedPlaybook.slides.length}
                      </span>
                    </div>
                  </div>

                  {/* Right Interactive Swipeable Card Stage */}
                  <div className="lg:col-span-7">
                    <div className="relative overflow-hidden rounded-2xl bg-slate-50 dark:bg-[#080f1c] border border-slate-200 dark:border-white/10 p-6 sm:p-8 min-h-[220px] flex flex-col justify-between">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`${selectedPlaybook.id}-${slideIdx}`}
                          initial={{opacity: 0, x: 24}}
                          animate={{opacity: 1, x: 0}}
                          exit={{opacity: 0, x: -24}}
                          transition={{duration: 0.26, ease: [0.16, 1, 0.3, 1]}}
                        >
                          <div className="font-mono-tabular text-xs font-semibold text-amber-700 dark:text-[#f2b705]">
                            {selectedPlaybook.slides[slideIdx].label}
                          </div>
                          <h5 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                            {selectedPlaybook.slides[slideIdx].title}
                          </h5>
                          <p className="mt-3 text-base text-slate-700 dark:text-[#cbd5e1] leading-relaxed">
                            {selectedPlaybook.slides[slideIdx].copy}
                          </p>
                        </motion.div>
                      </AnimatePresence>

                      {/* Progress indicators */}
                      <div className="mt-6 flex items-center gap-2">
                        {selectedPlaybook.slides.map((s, idx) => (
                          <button
                            key={s.label}
                            type="button"
                            onClick={() => setSlideIdx(idx)}
                            aria-label={`View ${s.label}`}
                            className={`h-1.5 rounded-full transition-all duration-200 ${
                              idx === slideIdx
                                ? 'w-8 bg-amber-600 dark:bg-[#f2b705]'
                                : 'w-3 bg-slate-300 dark:bg-white/20 hover:bg-slate-400'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 4: CAMPAIGN ROI & FUNNEL ESTIMATOR */}
            {activeTab === 'roi' && (
              <motion.div
                key="roi"
                initial={{opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -10}}
                transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
              >
                <div className="pb-6 border-b border-slate-200 dark:border-white/10">
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    Campaign Reach &amp; Enquiry Estimator
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-[#9aa9c4]">
                    Estimate monthly campaign output modeled on real Meta &amp; organic account
                    performance benchmarks.
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-6 space-y-6">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label
                          htmlFor="budgetSlider"
                          className="text-sm font-semibold text-slate-900 dark:text-white"
                        >
                          Monthly Ad Spend (AED)
                        </label>
                        <span className="font-mono-tabular text-lg font-semibold text-amber-700 dark:text-[#f2b705]">
                          AED {monthlyBudget}
                        </span>
                      </div>
                      <input
                        id="budgetSlider"
                        type="range"
                        min={100}
                        max={2500}
                        step={50}
                        value={monthlyBudget}
                        onChange={(e) => setMonthlyBudget(Number(e.target.value))}
                        className="w-full accent-[#f2b705] cursor-pointer"
                      />
                      <div className="mt-1 flex justify-between font-mono-tabular text-xs text-slate-500 dark:text-[#9aa9c4]">
                        <span>AED 100</span>
                        <span>AED 1,250</span>
                        <span>AED 2,500</span>
                      </div>
                    </div>

                    <div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white mb-2.5">
                        Primary Growth Objective
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {(
                          [
                            {id: 'leads', label: 'Lead Enquiries'},
                            {id: 'reach', label: 'Brand Reach'},
                            {id: 'video', label: 'Reels & Video'},
                          ] as const
                        ).map((goal) => {
                          const active = goalType === goal.id;
                          return (
                            <button
                              key={goal.id}
                              type="button"
                              onClick={() => setGoalType(goal.id)}
                              className={`px-3 py-2.5 text-xs font-semibold rounded-lg border transition-colors ${
                                active
                                  ? 'bg-[#f2b705] text-[#0b1220] border-[#f2b705]'
                                  : 'bg-slate-50 dark:bg-[#080f1c] text-slate-700 dark:text-[#cbd5e1] border-slate-200 dark:border-white/10'
                              }`}
                            >
                              {goal.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="text-xs text-slate-600 dark:text-[#9aa9c4]">
                      Recommended stack:{' '}
                      <strong className="text-slate-900 dark:text-white">
                        {goalMultiplier.mix}
                      </strong>
                    </div>
                  </div>

                  <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                    <div className="rounded-xl bg-slate-50 dark:bg-[#080f1c] border border-slate-200 dark:border-white/10 p-5">
                      <div className="text-xs text-slate-500 dark:text-[#9aa9c4]">
                        Projected Impressions
                      </div>
                      <div className="mt-1 font-mono-tabular text-2xl sm:text-3xl font-semibold text-amber-700 dark:text-[#f2b705]">
                        {estImpressions.toLocaleString()}
                      </div>
                    </div>
                    <div className="rounded-xl bg-slate-50 dark:bg-[#080f1c] border border-slate-200 dark:border-white/10 p-5">
                      <div className="text-xs text-slate-500 dark:text-[#9aa9c4]">
                        Estimated Link Clicks
                      </div>
                      <div className="mt-1 font-mono-tabular text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white">
                        {estClicks.toLocaleString()}
                      </div>
                    </div>
                    <div className="rounded-xl bg-slate-50 dark:bg-[#080f1c] border border-slate-200 dark:border-white/10 p-5">
                      <div className="text-xs text-slate-500 dark:text-[#9aa9c4]">
                        Direct Enquiries / DMs
                      </div>
                      <div className="mt-1 font-mono-tabular text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white">
                        {estEnquiries}+
                      </div>
                    </div>
                    <div className="rounded-xl bg-slate-50 dark:bg-[#080f1c] border border-slate-200 dark:border-white/10 p-5">
                      <div className="text-xs text-slate-500 dark:text-[#9aa9c4]">
                        Monthly Content Output
                      </div>
                      <div className="mt-1 font-mono-tabular text-2xl sm:text-3xl font-semibold text-amber-700 dark:text-[#f2b705]">
                        {estContentPieces} pieces
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 7-Platform Channel Matrix Strip */}
        <div className="mt-8 bg-white dark:bg-[#0c1423] border border-slate-200 dark:border-white/10 rounded-2xl p-6 shadow-sm dark:shadow-none">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-white/10">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                7-Platform Management Matrix
              </h3>
              <p className="text-xs text-slate-600 dark:text-[#9aa9c4] mt-0.5">
                Click any channel to inspect format strategy and target KPI.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {PLATFORM_CHANNELS.map((ch) => {
                const active = ch.id === activePlatformId;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setActivePlatformId(ch.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#f2b705] text-[#0b1220]'
                        : 'bg-slate-100 dark:bg-[#080f1c] text-slate-700 dark:text-[#cbd5e1] hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {ch.name}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedPlatform.id}
              initial={{opacity: 0, y: 6}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -6}}
              transition={{duration: 0.2}}
              className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            >
              <div>
                <div className="text-xs text-slate-500 dark:text-[#9aa9c4]">Channel Focus</div>
                <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {selectedPlatform.role}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-[#9aa9c4]">Primary Formats</div>
                <div className="mt-1 text-sm text-slate-700 dark:text-[#cbd5e1]">
                  {selectedPlatform.primaryFormat}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-[#9aa9c4]">
                  Publishing Cadence
                </div>
                <div className="mt-1 font-mono-tabular text-sm font-semibold text-amber-700 dark:text-[#f2b705]">
                  {selectedPlatform.cadence}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-[#9aa9c4]">North-Star KPI</div>
                <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {selectedPlatform.kpiFocus}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
