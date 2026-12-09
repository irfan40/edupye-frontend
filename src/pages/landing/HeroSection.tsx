import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, GraduationCap, Star, Sparkles } from 'lucide-react';
import type { HeroContent, LandingPageContentData } from '../../services/contentService';
import { useSiteContent } from '../../context/SiteContentContext';

interface HeroSectionProps {
  onOpenDemo: () => void;
  content?: HeroContent | LandingPageContentData['hero'];
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenDemo, content }) => {
  const navigate = useNavigate();
  const [imgError, setImgError] = useState(false);
  const cmsHero = useSiteContent('landing_hero', {
    badge: '',
    headlinePrefix: '',
    headlineHighlight: '',
    subtitle: '',
    primaryCtaText: '',
    secondaryCtaText: '',
    heroImage: '',
  });

  const tagBadge =
    cmsHero.badge ||
    (content as any)?.badgeText ||
    (content as any)?.tagBadge ||
    'Personalized 1-on-1 Online Tuition';
  const title = (content as any)?.title;
  const headlineLine1 =
    cmsHero.headlinePrefix ||
    (content as any)?.headlineLine1 ||
    (title ? title.split('.')[0] + (title.includes('.') ? '.' : '') : 'Personalized Learning.');
  const headlineLine2 =
    cmsHero.headlineHighlight ||
    (content as any)?.headlineLine2Gradient ||
    (title && title.includes('.') ? title.split('.').slice(1).join('.').trim() : title ? '' : 'Real Academic Results.');
  const subtitle =
    cmsHero.subtitle ||
    content?.subtitle ||
    'Live 1-on-1 and micro-batch tuition with top 5% verified mentors, Dual SmartBoard tools, and 365-day class recordings.';

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-76px)] flex flex-col justify-center bg-gradient-to-br from-sky-50 via-white to-amber-50/50 dark:from-[#090D16] dark:via-slate-950 dark:to-blue-950/30 text-slate-900 dark:text-slate-100 py-16 lg:py-24 border-b border-slate-200/80 dark:border-slate-800/80 overflow-hidden"
    >
      {/* Soft Sky Blue & Warm Amber Glows */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-sky-300/20 dark:bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-12 right-0 w-80 h-80 bg-amber-300/20 dark:bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Clean, Scannable Copy & CTAs (6 cols) */}
          <div className="lg:col-span-6 space-y-6 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-blue-950/60 border border-sky-200 dark:border-blue-800 text-blue-800 dark:text-sky-300 text-xs font-bold shadow-2xs">
              <span className="flex h-2 w-2 rounded-full bg-orange-500" />
              <span>{tagBadge}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.12]">
              {headlineLine1}{' '}
              <span className="bg-gradient-to-r from-blue-600 via-sky-500 to-orange-500 bg-clip-text text-transparent">
                {headlineLine2}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mx-auto md:mx-0">
              {subtitle}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3.5 justify-center md:justify-start">
              <button
                onClick={() => navigate('/signup')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-extrabold text-sm shadow-md shadow-orange-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Get Started Free</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => navigate('/programs')}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <GraduationCap className="w-4 h-4 text-amber-300" />
                <span>Explore Programs</span>
              </button>

              <button
                onClick={onOpenDemo}
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm transition-all cursor-pointer border border-slate-200 dark:border-slate-700"
              >
                Book Free Demo
              </button>
            </div>
          </div>

          {/* Right Column: Open, Friendly Student Photo + Max 2 Clean Floating Badges (6 cols) */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              {!imgError ? (
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=85"
                  alt="Smiling students learning together with EduPye 1-on-1 mentorship"
                  onError={() => setImgError(true)}
                  className="w-full h-[360px] sm:h-[420px] object-cover object-center rounded-3xl"
                />
              ) : (
                <div className="w-full h-[360px] sm:h-[420px] bg-gradient-to-br from-sky-100 to-amber-100 dark:from-blue-950 dark:to-slate-900 flex flex-col items-center justify-center p-8 text-center space-y-3 rounded-3xl">
                  <GraduationCap className="w-16 h-16 text-blue-600 dark:text-amber-400" />
                  <div className="text-xl font-extrabold text-slate-900 dark:text-white">
                    Live 1-on-1 Interactive Learning
                  </div>
                </div>
              )}
            </div>

            {/* Badge 1: Live 1:1 SmartBoard Class */}
            <div className="absolute -top-3 left-4 sm:left-6 inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white dark:bg-slate-900 shadow-lg border border-sky-100 dark:border-slate-700">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse" />
              <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                Live 1:1 SmartBoard Class
              </span>
            </div>

            {/* Badge 2: 4.9★ Parent Rating */}
            <div className="absolute -bottom-3 right-4 sm:right-6 inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white dark:bg-slate-900 shadow-lg border border-amber-100 dark:border-slate-700">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                4.9/5 Parent Rating
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
