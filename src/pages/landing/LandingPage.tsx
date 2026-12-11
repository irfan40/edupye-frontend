import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { LandingNavbar } from './LandingNavbar';
import { HeroSection } from './HeroSection';
import { ProgramsOverviewSection } from './ProgramsOverviewSection';
import { LocationsSection, StudyMaterialsSection } from './LocationsAndMaterialsSection';
import { TestimonialsAndReviewsSection } from './TestimonialsAndReviewsSection';
import { PersonalizedLearningSection, NewsAndHighlightsSection } from './PersonalizedAndNewsSection';
import { MobileAppsSection } from './MobileAppsSection';
import { FinalCtaAndFooter } from './FinalCtaAndFooter';
import { DemoModal } from './DemoModal';
import {
  contentService,
  DEFAULT_SITE_CONTENT,
  DEFAULT_LANDING_CONTENT,
  type SiteContentData,
  type LandingPageContentData,
} from '../../services/contentService';
import { Plus, Minus, CalendarCheck, Sparkles, ArrowRight } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';

interface CategorizedFaq {
  category: 'Online Tuition' | 'SmartBoard Classes' | 'Demo Trials' | 'Fees' | 'LMS Access';
  question: string;
  answer: string;
}

const CATEGORIZED_FAQS: CategorizedFaq[] = [
  {
    category: 'Online Tuition',
    question: 'How does EduPye match my child with the right 1-on-1 tutor?',
    answer:
      'Every student completes a brief academic baseline & board check (CBSE, Kerala State SCERT, ICSE, IGCSE, or IB). We match you with a top 5% screened subject mentor who teaches in your preferred language and time zone.',
  },
  {
    category: 'SmartBoard Classes',
    question: 'What makes the Dual-Dock SmartBoard different from regular Zoom/Meet calls?',
    answer:
      'EduPye runs a native WebRTC classroom with zero-lag LaTeX math rendering, dual-sided stylus annotation, split-screen PDF notes, and instant screen sharing — so tutor and student solve problems together in real time.',
  },
  {
    category: 'Demo Trials',
    question: 'Is the 1-on-1 Demo Class really free with zero obligation?',
    answer:
      'Yes! Your first live diagnostic SmartBoard demo session is 100% free. You can evaluate the tutor’s teaching style, clarity, and platform tools before choosing any monthly or annual plan.',
  },
  {
    category: 'Fees',
    question: 'How are tuition fees structured and are flexible monthly plans available?',
    answer:
      'We offer transparent monthly, term-wise, and annual packages tailored to 1-on-1 or micro-batch (max 4–6 students) formats, with sibling discounts and zero hidden charges.',
  },
  {
    category: 'LMS Access',
    question: 'Do students get recorded classes and study materials after each session?',
    answer:
      'Yes. Every live class is automatically archived in your EduPye LMS for 365 days alongside chapter-wise Kerala/Abroad study notes, solved PYQs, and AI practice quizzes.',
  },
  {
    category: 'Online Tuition',
    question: 'Can NRI students in UAE, Saudi Arabia, Qatar, UK or USA join flexible timings?',
    answer:
      'Absolutely. We run dedicated GST, GMT, and EST evening and weekend slots aligned with school calendars in the GCC, UK, US, and Australia.',
  },
];

export default function LandingPage() {
  const location = useLocation();
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [demoProgram, setDemoProgram] = useState<string | undefined>(undefined);
  const [siteContent, setSiteContent] = useState<SiteContentData>(DEFAULT_SITE_CONTENT);
  const [landingContent, setLandingContent] = useState<LandingPageContentData>(DEFAULT_LANDING_CONTENT);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const globalCms = useSiteContent('global_settings', {
    announcementText: '',
    announcementCta: '',
  });
  const faqsCms = useSiteContent('landing_faqs', {
    title: 'Questions, answered',
    subtitle: "Can't find what you're looking for? Our academic counsellors are a WhatsApp message away.",
    items: CATEGORIZED_FAQS,
  });
  const displayedFaqs =
    Array.isArray(faqsCms.items) && faqsCms.items.length > 0 ? faqsCms.items : CATEGORIZED_FAQS;

  useEffect(() => {
    Promise.all([
      contentService.getAllContent().then((data) => {
        if (data) setSiteContent(data);
      }),
      contentService.getLandingContent().then((data) => {
        if (data) setLandingContent(data);
      }),
    ]).catch(() => {
      // Defaults already loaded in initial state
    });
  }, []);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
  }, [location.hash]);

  const openDemoWithProgram = (programLabel?: string) => {
    setDemoProgram(programLabel);
    setIsDemoModalOpen(true);
  };

  const showAnnouncement = landingContent.announcementBanner?.enabled ?? siteContent.announcements?.active;
  const announcementText =
    globalCms.announcementText || landingContent.announcementBanner?.text || siteContent.announcements?.message;
  const announcementLinkText =
    globalCms.announcementCta || landingContent.announcementBanner?.linkText || siteContent.announcements?.linkText || 'Explore Programs';
  const announcementLinkUrl =
    landingContent.announcementBanner?.linkUrl || '/programs';

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white transition-colors">
      {/* Top Announcement Bar (EduPye Blue & Gold) */}
      {showAnnouncement && announcementText && (
        <div className="bg-blue-700 dark:bg-blue-900 text-white py-2 px-4 text-xs sm:text-sm text-center font-medium flex items-center justify-center gap-2 relative z-50 shadow-2xs">
          <span className="bg-amber-400 text-slate-950 font-extrabold px-2.5 py-0.5 rounded-full text-[11px]">
            {siteContent.announcements?.badge || 'New Term'}
          </span>
          <span>{announcementText}</span>
          {announcementLinkUrl && (
            <a
              href={announcementLinkUrl}
              onClick={(e) => {
                if (announcementLinkUrl.startsWith('/tuition-mode') || announcementLinkUrl.startsWith('/tuition')) {
                  e.preventDefault();
                  window.dispatchEvent(new CustomEvent('edupye:open-tuition-access'));
                }
              }}
              className="underline font-bold text-amber-300 hover:text-amber-200 transition-colors ml-1"
            >
              {announcementLinkText} &rarr;
            </a>
          )}
        </div>
      )}

      {/* Public Header Navigation */}
      <LandingNavbar onOpenDemo={() => openDemoWithProgram('1-on-1 Online Tuition')} />

      {/* Main 10-Section Homepage Flow */}
      <main className="flex-1">
        {/* Section 1 — Hero Section */}
        <HeroSection
          onOpenDemo={() => openDemoWithProgram('Free 1-on-1 SmartBoard Demo')}
          content={landingContent.hero || siteContent.hero}
        />

        {/* Section 2 — Programs Overview Strip */}
        <ProgramsOverviewSection />

        {/* Inline "Book Free Assessment" Conversion Strip */}
        <section className="py-5 bg-gradient-to-r from-blue-700 via-blue-600 to-sky-600 dark:from-blue-900 dark:via-blue-800 dark:to-slate-900 text-white border-b border-blue-500/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 hidden sm:flex shadow-xs">
                <CalendarCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm sm:text-base font-extrabold tracking-tight">
                  Not sure where to start? Schedule a 1-on-1 Academic Assessment
                </div>
                <div className="text-xs text-blue-100">
                  Get a complimentary skill evaluation, study roadmap, and live SmartBoard demo with an academic counselor.
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => openDemoWithProgram('1-on-1 Academic Assessment & Roadmap')}
              className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm shadow-sm transition-colors inline-flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <span>Book Free Assessment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Section 3 — Online Tuition by Location (Kerala & Abroad) */}
        <LocationsSection onBookTrial={(label) => openDemoWithProgram(label)} />

        {/* Section 4 — Study Materials Section (Right before Testimonials) */}
        <StudyMaterialsSection onBookTrial={(label) => openDemoWithProgram(label)} />

        {/* Section 5 — Dual-Row Testimonials Carousel & Google Reviews */}
        <TestimonialsAndReviewsSection />

        {/* Section 6 — Clean 2-Column Editorial FAQ Section */}
        <section
          id="faqs"
          className="min-h-fit lg:min-h-screen flex flex-col justify-center py-20 lg:py-28 bg-white dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Left Column */}
              <div className="lg:col-span-4 space-y-3 lg:sticky lg:top-24">
                <div className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                  FAQ
                </div>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-950 dark:text-white tracking-tight leading-[1.15]">
                  {faqsCms.title || 'Questions, answered'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
                  {faqsCms.subtitle}
                </p>
              </div>

              {/* Right Column: Clean Divider Accordion */}
              <div className="lg:col-span-8 border-t border-b border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800">
                {displayedFaqs.map((faq: any, index: number) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <div key={faq.question} className="py-5 sm:py-6">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                        className="w-full text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none group"
                      >
                        <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                          {faq.question}
                        </span>
                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                            isOpen
                              ? 'bg-blue-600 text-white shadow-xs'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 group-hover:border-blue-400'
                          }`}
                        >
                          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                        </span>
                      </button>
                      {isOpen && (
                        <div className="mt-3 pr-12 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Section 7 — Personalized 1-on-1 Learning Section */}
        <PersonalizedLearningSection onOpenDemo={() => openDemoWithProgram('Personalized 1-on-1 Tuition')} />

        {/* Section 8 — News, Media & Highlights */}
        <NewsAndHighlightsSection />

        {/* Section 9 — EduPye Mobile App Showcase */}
        <MobileAppsSection />
      </main>

      {/* Section 10 — Compact Cartoonic / Illustrated Footer */}
      <FinalCtaAndFooter
        onOpenDemo={() => openDemoWithProgram('Free 1-on-1 SmartBoard Demo')}
        footerContact={landingContent.footerContact}
      />

      {/* Floating Quick-Access Book Free Trial Pill (offset beside WhatsApp button) */}
      <button
        type="button"
        onClick={() => openDemoWithProgram('Free 1-on-1 SmartBoard Trial')}
        className="fixed bottom-6 right-22 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-blue-900/30 border border-amber-400/70 transition-all hover:scale-105 cursor-pointer"
      >
        <Sparkles className="w-4 h-4 text-amber-300" />
        <span>Book Free Trial</span>
      </button>

      {/* Demo Booking Modal */}
      <DemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
        defaultProgram={demoProgram}
      />
    </div>
  );
}
