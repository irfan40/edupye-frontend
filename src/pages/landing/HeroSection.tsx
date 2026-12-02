import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  GraduationCap,
  CheckCircle2,
  ShieldCheck,
  Video,
  Presentation,
  Star,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import type { HeroContent, LandingPageContentData } from '../../services/contentService';

interface HeroSectionProps {
  onOpenDemo: () => void;
  content?: HeroContent | LandingPageContentData['hero'];
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenDemo, content }) => {
  const navigate = useNavigate();

  const tagBadge =
    (content as any)?.badgeText ||
    (content as any)?.tagBadge ||
    'Personalized 1-on-1 & Small-Batch Online Tuition';
  const title = (content as any)?.title;
  const headlineLine1 =
    (content as any)?.headlineLine1 ||
    (title ? title.split('.')[0] + (title.includes('.') ? '.' : '') : 'Personalized Learning.');
  const headlineLine2 =
    (content as any)?.headlineLine2Gradient ||
    (title && title.includes('.') ? title.split('.').slice(1).join('.').trim() : title ? '' : 'Real Academic Results.');
  const subtitle =
    content?.subtitle ||
    "EduPye connects students across Kerala, India, and GCC/Abroad with top 5% verified subject mentors for live 1-on-1 and small-batch tuition — powered by Dual SmartBoard tools, adaptive LMS, and 365-day class recordings.";

  return (
    <section
      id="hero"
      className="relative bg-gradient-to-b from-blue-50/60 via-white to-white dark:from-slate-950 dark:via-slate-950 dark:to-slate-950 text-slate-900 dark:text-slate-100 pt-10 pb-16 md:pt-14 md:pb-20 border-b border-slate-200/80 dark:border-slate-800/80 overflow-hidden"
    >
      {/* Subtle Blue & Gold ambient accents */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500/10 dark:bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-12 right-0 w-80 h-80 bg-amber-400/10 dark:bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Top Trust Eyebrow Pill */}
        <div className="flex justify-center md:justify-start mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-300 text-xs font-bold shadow-2xs">
            <span className="flex h-2 w-2 rounded-full bg-amber-500" />
            <span>{tagBadge}</span>
            <span className="text-blue-300 dark:text-blue-700 hidden sm:inline">&bull;</span>
            <span className="hidden sm:inline font-medium text-amber-700 dark:text-amber-300">
              Individual Attention Guaranteed
            </span>
          </div>
        </div>

        {/* 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-center md:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.13]">
              {headlineLine1}{' '}
              <span className="bg-gradient-to-r from-blue-600 via-sky-500 to-amber-500 bg-clip-text text-transparent">
                {headlineLine2}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              {subtitle}
            </p>

            {/* Key Trust Checkmarks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span>100% Individualized Pace &amp; Attention</span>
              </div>
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Top 5% Screened Subject Specialist Mentors</span>
              </div>
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span>Dual-Dock SmartBoard &amp; Live Annotation</span>
              </div>
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                <span>1-Year Class Recordings &amp; AI Practice LMS</span>
              </div>
            </div>

            {/* CTAs: Get Started Free, Explore Programs -> /programs, Book Free Demo */}
            <div className="pt-3 flex flex-col sm:flex-row items-center gap-3 justify-center sm:justify-start">
              <button
                onClick={() => navigate('/signup')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-sm shadow-blue-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Get Started Free</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => navigate('/programs')}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 dark:hover:bg-amber-900/40 border border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-300 font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <GraduationCap className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>Explore Programs</span>
              </button>

              <button
                onClick={onOpenDemo}
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-slate-200 dark:border-slate-700"
              >
                <span>Book Free Demo</span>
              </button>
            </div>
          </div>

          {/* Right Column: Live 1:1 SmartBoard Session Card (5 cols) */}
          <div className="lg:col-span-5">
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-blue-200/80 dark:border-slate-800 p-6 shadow-lg shadow-blue-900/5 space-y-4">
              {/* Header pill */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    Live 1:1 SmartBoard Session
                  </span>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                  Active Classroom
                </span>
              </div>

              {/* Mentor Profile Preview */}
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-sky-500 text-white font-bold text-base flex items-center justify-center shrink-0 shadow-xs">
                  Dr
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      Dr. Priya Sundaram
                    </h3>
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    Senior Mathematics Specialist &bull; 9+ Yrs Exp
                  </p>
                  <div className="flex items-center gap-1 mt-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-3 h-3 fill-amber-400 text-amber-400" />
                    ))}
                    <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 ml-1">
                      5.0 (240+ Classes)
                    </span>
                  </div>
                </div>
              </div>

              {/* SmartBoard Derivation Snippet */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Presentation className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    Topic: Quadratic Equations &amp; Trajectories
                  </span>
                  <span className="text-[10px] text-amber-600 dark:text-amber-400 font-mono">LaTeX Sync</span>
                </div>
                <div className="bg-white dark:bg-slate-900 p-3 rounded-xl font-mono text-xs text-slate-800 dark:text-sky-300 border border-slate-200/80 dark:border-slate-800">
                  f(x) = ax² + bx + c = 0 &rarr; x = (-b &plusmn; &radic;(b² - 4ac)) / 2a
                </div>
                <div className="flex items-center gap-2 text-[10px] text-slate-600 dark:text-slate-400 pt-1">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-300 font-medium">
                    <Video className="w-3 h-3 text-blue-600 dark:text-blue-400" /> HD Two-Way Audio/Video
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-50 dark:bg-slate-800 text-amber-800 dark:text-amber-300 font-medium">
                    <BookOpen className="w-3 h-3 text-amber-500" /> Instant LMS Split-Screen
                  </span>
                </div>
              </div>

              {/* Student Feedback Quote */}
              <div className="text-xs text-slate-700 dark:text-slate-300 italic bg-amber-50/80 dark:bg-slate-950 p-3 rounded-xl border border-amber-200/70 dark:border-slate-800">
                &ldquo;My daughter went from 62% to 94% in CBSE Grade 10 Math within 3 months. The 1-on-1 focus and recorded sessions made all the difference.&rdquo;
                <div className="text-[10px] font-bold not-italic text-slate-900 dark:text-slate-200 mt-1">
                  — Rajesh K., Parent (Dubai, UAE)
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* High-Contrast EduPye Blue & Gold Trust & Impact Counter Bar */}
        <div className="mt-14 rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 dark:from-slate-900 dark:via-blue-950/90 dark:to-slate-900 border border-blue-800/60 p-5 sm:p-6 shadow-lg">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 text-center divide-y sm:divide-y-0 sm:divide-x divide-blue-800/50">
            <div className="px-2 py-1">
              <div className="text-2xl sm:text-3xl font-black text-amber-400">10,000+</div>
              <div className="text-xs font-bold text-white mt-0.5">Happy Learners</div>
              <div className="text-[11px] text-blue-200/80 mt-0.5">Across K-12 &amp; Entrance</div>
            </div>
            <div className="px-2 py-1">
              <div className="text-2xl sm:text-3xl font-black text-white">15+</div>
              <div className="text-xs font-bold text-amber-400 mt-0.5">Countries Reached</div>
              <div className="text-[11px] text-blue-200/80 mt-0.5">India, GCC, UK, US &amp; More</div>
            </div>
            <div className="px-2 py-1">
              <div className="text-2xl sm:text-3xl font-black text-amber-400">1,200+</div>
              <div className="text-xs font-bold text-white mt-0.5">Screened Tutors</div>
              <div className="text-[11px] text-blue-200/80 mt-0.5">Top 5% Subject Mentors</div>
            </div>
            <div className="px-2 py-1">
              <div className="text-2xl sm:text-3xl font-black text-white">4.9★</div>
              <div className="text-xs font-bold text-amber-400 mt-0.5">Parent Rating</div>
              <div className="text-[11px] text-blue-200/80 mt-0.5">1,240+ Verified Reviews</div>
            </div>
            <div className="px-2 py-1 col-span-2 sm:col-span-1">
              <div className="text-2xl sm:text-3xl font-black text-amber-400">1-on-1</div>
              <div className="text-xs font-bold text-white mt-0.5">Dedicated Mentorship</div>
              <div className="text-[11px] text-blue-200/80 mt-0.5">Dual SmartBoard + AI LMS</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
