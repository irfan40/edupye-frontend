import React, { useState } from 'react';
import {
  Newspaper,
  ArrowRight,
  Award,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../../context/SiteContentContext';

interface PersonalizedSectionProps {
  onOpenDemo: () => void;
}

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Skill & Pace Check',
    desc: 'Quick baseline check to understand your child’s strengths and learning style.',
    pastel: 'bg-sky-50 dark:bg-sky-950/30 border-sky-200/80 dark:border-sky-800/60',
    numColor: 'text-blue-600/80 dark:text-sky-400',
    illustration: (
      <svg viewBox="0 0 80 60" className="w-16 h-12" aria-hidden="true">
        <circle cx="40" cy="30" r="22" fill="#BAE6FD" />
        <circle cx="40" cy="30" r="14" fill="#0284C7" />
        <circle cx="40" cy="30" r="6" fill="#F59E0B" />
      </svg>
    ),
  },
  {
    step: '02',
    title: 'Dedicated Mentor Match',
    desc: 'Paired with a screened subject specialist suited to your board & language.',
    pastel: 'bg-amber-50 dark:bg-amber-950/30 border-amber-200/80 dark:border-amber-800/60',
    numColor: 'text-orange-500/85 dark:text-amber-400',
    illustration: (
      <svg viewBox="0 0 80 60" className="w-16 h-12" aria-hidden="true">
        <circle cx="28" cy="24" r="11" fill="#F59E0B" />
        <circle cx="52" cy="24" r="11" fill="#2563EB" />
        <path d="M12 52 C12 40, 44 40, 44 52" fill="#FBBF24" />
        <path d="M36 52 C36 40, 68 40, 68 52" fill="#38BDF8" />
      </svg>
    ),
  },
  {
    step: '03',
    title: 'Live 1-on-1 SmartBoard',
    desc: 'Zero distractions—real-time whiteboard solving and instant doubt clearing.',
    pastel: 'bg-indigo-50 dark:bg-indigo-950/30 border-indigo-200/80 dark:border-indigo-800/60',
    numColor: 'text-indigo-600/80 dark:text-indigo-400',
    illustration: (
      <svg viewBox="0 0 80 60" className="w-16 h-12" aria-hidden="true">
        <rect x="8" y="10" width="64" height="40" rx="8" fill="#1E3A8A" />
        <rect x="14" y="16" width="52" height="28" rx="4" fill="#E0F2FE" />
        <path d="M22 34 L34 24 L44 31 L58 21" stroke="#F97316" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    step: '04',
    title: 'Parent Pulse & Replays',
    desc: 'Weekly progress reports plus 365-day HD recordings for effortless revision.',
    pastel: 'bg-orange-50 dark:bg-orange-950/30 border-orange-200/80 dark:border-orange-800/60',
    numColor: 'text-orange-600/80 dark:text-orange-400',
    illustration: (
      <svg viewBox="0 0 80 60" className="w-16 h-12" aria-hidden="true">
        <rect x="14" y="34" width="12" height="18" rx="3" fill="#38BDF8" />
        <rect x="34" y="22" width="12" height="30" rx="3" fill="#2563EB" />
        <rect x="54" y="10" width="12" height="42" rx="3" fill="#F59E0B" />
      </svg>
    ),
  },
];

const COMPARISON_ROWS = [
  {
    aspect: 'Learning Pace',
    group: 'Fixed speed — fast learners wait, others fall behind',
    edupye: 'Adaptive pacing calibrated to your child every week',
  },
  {
    aspect: 'Teacher Focus',
    group: '1 tutor split across 40–60 students',
    edupye: 'Undivided 1-on-1 focus with a top 5% mentor',
  },
  {
    aspect: 'Doubt Solving',
    group: 'Students hesitate to ask in front of peers',
    edupye: 'Instant SmartBoard doubt clearing with zero hesitation',
  },
  {
    aspect: 'Continuity',
    group: 'Rigid batch timings; missed classes stay missed',
    edupye: 'Flexible global slots + 365-day replays & AI LMS',
  },
];

export const PersonalizedLearningSection: React.FC<PersonalizedSectionProps> = ({ onOpenDemo }) => {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section
      id="personalized-learning"
      className="min-h-fit lg:min-h-screen flex flex-col justify-center py-20 lg:py-28 bg-slate-50/80 dark:bg-slate-900/40 border-b border-slate-200/80 dark:border-slate-800 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Part A: 4-Step Large-Numbered Pastel Journey */}
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <div className="text-xs font-extrabold uppercase tracking-widest text-blue-600 dark:text-sky-400">
              How EduPye Works
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              A Simple 4-Step Path to{' '}
              <span className="text-blue-600 dark:text-sky-400">Measurable Confidence</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {JOURNEY_STEPS.map((item) => (
              <div
                key={item.step}
                className={`rounded-3xl border p-6 flex flex-col justify-between space-y-5 transition-all hover:shadow-md ${item.pastel}`}
              >
                <div className="flex items-start justify-between">
                  <span className={`text-4xl font-black font-mono leading-none ${item.numColor}`}>
                    {item.step}
                  </span>
                  {item.illustration}
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-extrabold text-slate-950 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part B: Warm Parent-and-Child Photo + Why 1-on-1 Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Warm Parent & Child Photo + Concise Heading */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl overflow-hidden shadow-lg border border-slate-200/80 dark:border-slate-800">
              {!photoError ? (
                <img
                  src="https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=800&q=80"
                  alt="Parent supporting child studying happily at home on EduPye"
                  onError={() => setPhotoError(true)}
                  className="w-full h-56 sm:h-64 object-cover"
                />
              ) : (
                <div className="w-full h-56 bg-gradient-to-br from-sky-100 to-amber-100 dark:from-blue-950 dark:to-slate-900" />
              )}
            </div>

            <div className="space-y-3">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white tracking-tight leading-tight">
                Why 1-on-1 on EduPye Beats{' '}
                <span className="text-blue-600 dark:text-sky-400">Crowded Batches</span>
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Every child thinks and learns differently. EduPye replaces noisy group calls with dedicated mentorship and SmartBoard clarity.
              </p>
              <div className="pt-1 flex flex-wrap gap-3">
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
                  Browse Programs
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Crisp Side-by-Side Comparison Card */}
          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="grid grid-cols-12 bg-slate-900 text-white text-xs font-extrabold uppercase tracking-wider">
              <div className="col-span-3 p-4 text-slate-300">Factor</div>
              <div className="col-span-4 p-4 text-slate-300 border-l border-slate-800">
                Crowded Batches
              </div>
              <div className="col-span-5 p-4 bg-blue-700 text-amber-300 border-l border-blue-600">
                EduPye 1-on-1
              </div>
            </div>

            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {COMPARISON_ROWS.map((row) => (
                <div key={row.aspect} className="grid grid-cols-12 text-xs sm:text-sm">
                  <div className="col-span-3 p-4 font-extrabold text-slate-900 dark:text-white bg-slate-50/70 dark:bg-slate-950/50 flex items-center">
                    {row.aspect}
                  </div>
                  <div className="col-span-4 p-4 text-slate-600 dark:text-slate-400 border-l border-slate-200 dark:border-slate-800 flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <span className="text-xs leading-relaxed">{row.group}</span>
                  </div>
                  <div className="col-span-5 p-4 text-slate-900 dark:text-slate-100 font-semibold bg-sky-50/50 dark:bg-blue-950/20 border-l border-slate-200 dark:border-slate-800 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0 mt-0.5" />
                    <span className="text-xs leading-relaxed">{row.edupye}</span>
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
  const blogsCms = useSiteContent('landing_blogs', {
    title: 'News, Media & Academic Highlights',
    items: [] as Array<{ id?: string; tag?: string; title?: string; summary?: string }>,
  });
  const defaultHighlights = [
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
  const highlights =
    Array.isArray(blogsCms.items) && blogsCms.items.length > 0
      ? blogsCms.items.map((item: { id?: string; tag?: string; title?: string; summary?: string }, i: number) => ({
          source: defaultHighlights[i]?.source || 'EduPye News',
          date: defaultHighlights[i]?.date || '2026 Edition',
          title: item.title || defaultHighlights[i]?.title || '',
          desc: item.summary || defaultHighlights[i]?.desc || '',
          badge: item.tag || defaultHighlights[i]?.badge || 'Highlight',
        }))
      : defaultHighlights;

  return (
    <section
      id="news-highlights"
      className="min-h-fit lg:min-h-screen flex flex-col justify-center py-20 lg:py-28 bg-white dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800 scroll-mt-20"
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
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-sky-400">
            <Award className="w-4 h-4 text-amber-500" />
            Recognized for Personalized EdTech Excellence
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item: { source: string; date: string; title: string; desc: string; badge: string }) => (
            <article
              key={item.title}
              className="rounded-2xl bg-slate-50/80 dark:bg-slate-900/70 border border-slate-200/90 dark:border-slate-800 p-6 flex flex-col justify-between hover:border-blue-400 dark:hover:border-blue-600 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-sky-300 font-bold">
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
