import React from 'react';
import {
  Target,
  UserCheck,
  Presentation,
  LineChart,
  Newspaper,
  Sparkles,
  ArrowRight,
  Award,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface PersonalizedSectionProps {
  onOpenDemo: () => void;
}

const JOURNEY_STEPS = [
  {
    step: '01',
    icon: Target,
    title: 'Diagnostic Skill & Learning-Style Check',
    desc: "We map your child's current concept strengths, pace, and learning preferences before day one.",
  },
  {
    step: '02',
    icon: UserCheck,
    title: 'Dedicated Mentor Matching',
    desc: "Paired with a screened subject specialist aligned to your child's board, language, and temperament.",
  },
  {
    step: '03',
    icon: Presentation,
    title: 'Interactive SmartBoard + 1-on-1 Live',
    desc: 'Zero classroom distractions—dual-dock whiteboard annotations, LaTeX math, and instant doubt resolution.',
  },
  {
    step: '04',
    icon: LineChart,
    title: 'Weekly Parent Pulse & 1-Year Replays',
    desc: 'Transparent mastery analytics, 365-day class recordings, and regular parent-mentor check-ins.',
  },
];

const COMPARISON_ROWS = [
  {
    aspect: 'Learning Pace',
    group: 'Fixed syllabus speed — fast students wait, others fall behind',
    edupye: '100% adaptive pacing calibrated to your child every week',
  },
  {
    aspect: 'Teacher Attention',
    group: '1 tutor split across 40–60 students in a noisy call',
    edupye: 'Undivided 1-on-1 focus with a top 5% screened mentor',
  },
  {
    aspect: 'Doubt Resolution',
    group: 'Students hesitate to ask questions in front of peers',
    edupye: 'Instant live SmartBoard doubt solving with zero hesitation',
  },
  {
    aspect: 'Schedule & Continuity',
    group: 'Rigid batch timings; missed classes mean missed concepts',
    edupye: 'Flexible IST/GCC/Global slots + 365-day HD replays & AI LMS',
  },
];

export const PersonalizedLearningSection: React.FC<PersonalizedSectionProps> = ({ onOpenDemo }) => {
  return (
    <section
      id="personalized-learning"
      className="py-16 bg-slate-50/80 dark:bg-slate-900/40 border-b border-slate-200/80 dark:border-slate-800 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Part A: 4-Step Parent & Student Journey */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>How EduPye&apos;s 1-on-1 Model Works</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              A Clear 4-Step Path to{' '}
              <span className="text-blue-600 dark:text-blue-400">Measurable Confidence</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              From initial skill diagnostics to weekly parent progress check-ins, every step is built around your child.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {JOURNEY_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs hover:border-blue-500 transition-all space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xl font-black text-amber-500/80 font-mono">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-950 dark:text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Part B: Personalized Philosophy + Side-by-Side Comparison Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-xs font-bold uppercase tracking-wider">
              <span>Why 1-on-1 Matters</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white tracking-tight leading-tight">
              Why 1-on-1 on EduPye Beats{' '}
              <span className="text-blue-600 dark:text-blue-400">Crowded Batches</span>
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Every child thinks, asks, and absorbs concepts differently. EduPye replaces one-size-fits-all lecture halls with dedicated mentorship, Dual SmartBoard collaboration, and AI LMS continuity.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenDemo}
                className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-xs transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Experience 1-on-1 Trial</span>
                <ArrowRight className="w-4 h-4 text-amber-300" />
              </button>
              <Link
                to="/programs"
                className="px-5 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs sm:text-sm hover:border-blue-500 transition-colors"
              >
                Browse All Programs
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="grid grid-cols-12 bg-slate-900 text-white text-xs font-extrabold uppercase tracking-wider">
              <div className="col-span-3 p-3.5 sm:p-4 text-slate-300">Factor</div>
              <div className="col-span-4 p-3.5 sm:p-4 text-slate-300 border-l border-slate-800">
                Crowded Group Tuitions
              </div>
              <div className="col-span-5 p-3.5 sm:p-4 bg-blue-700 text-amber-300 border-l border-blue-600">
                EduPye 1-on-1 Mentorship
              </div>
            </div>

            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {COMPARISON_ROWS.map((row) => (
                <div key={row.aspect} className="grid grid-cols-12 text-xs">
                  <div className="col-span-3 p-3.5 sm:p-4 font-extrabold text-slate-900 dark:text-white bg-slate-50/70 dark:bg-slate-950/50 flex items-center">
                    {row.aspect}
                  </div>
                  <div className="col-span-4 p-3.5 sm:p-4 text-slate-600 dark:text-slate-400 border-l border-slate-200 dark:border-slate-800 flex items-start gap-1.5">
                    <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                    <span>{row.group}</span>
                  </div>
                  <div className="col-span-5 p-3.5 sm:p-4 text-slate-900 dark:text-slate-100 font-semibold bg-blue-50/40 dark:bg-blue-950/20 border-l border-slate-200 dark:border-slate-800 flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <span>{row.edupye}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const NewsAndHighlightsSection: React.FC = () => {
  const highlights = [
    {
      source: 'Academic Milestone',
      date: '2026 Edition',
      title: 'EduPye Launches Dual-Dock SmartBoard 2.0 with Zero-Lag LaTeX & Screen Share',
      desc: 'Built natively for 1-on-1 STEM and Commerce mentoring across low-bandwidth and high-speed connections.',
      badge: 'Platform Update',
    },
    {
      source: 'Global Expansion',
      date: 'GCC & Kerala',
      title: 'Expanding Live 1-on-1 Tuition Across All 14 Kerala Districts & 6 GCC Nations',
      desc: 'Dedicated time-zone synchronized batches for CBSE, SCERT, ICSE, IGCSE, and IB learners.',
      badge: 'Press & Growth',
    },
    {
      source: 'Research & Innovation',
      date: 'AI + Human Mentor',
      title: 'How EduPye Combines AI Diagnostic Analytics with Top 5% Verified Tutors',
      desc: 'Published academic insight on closing foundational math & science gaps 2.4x faster with 1-on-1 feedback.',
      badge: 'EduPye Research',
    },
  ];

  return (
    <section
      id="news-highlights"
      className="py-16 bg-white dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-xs font-bold uppercase tracking-wider">
              <Newspaper className="w-3.5 h-3.5" />
              <span>News, Media &amp; Research Highlights</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              In the Spotlight
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400">
            <Award className="w-4 h-4 text-amber-500" />
            Recognized for Personalized EdTech Excellence
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl bg-slate-50/80 dark:bg-slate-900/70 border border-slate-200/90 dark:border-slate-800 p-6 flex flex-col justify-between hover:border-blue-400 dark:hover:border-blue-600 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 font-bold">
                    {item.badge}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 font-medium">{item.date}</span>
                </div>
                <h3 className="text-base font-extrabold text-slate-950 dark:text-white leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800 text-[11px] font-bold text-amber-700 dark:text-amber-400">
                {item.source}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
