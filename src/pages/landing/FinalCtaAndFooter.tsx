import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Phone, X, MessageCircle } from 'lucide-react';
import { EdupyeLogo } from '../../components/common/EdupyeLogo';
import { FloatingWhatsAppButton } from '../../components/common/FloatingWhatsAppButton';
import { publicLinksConfig } from '../../config/publicLinks';
import { useSiteContent } from '../../context/SiteContentContext';
import footerLandscapeImg from '../../assets/footer-landscape.jpg';
import type { LandingPageContentData } from '../../services/contentService';

interface FinalCtaAndFooterProps {
  onOpenDemo: () => void;
  footerContact?: LandingPageContentData['footerContact'];
}

interface FooterInfoModalData {
  title: string;
  badge: string;
  description: string;
  ctaLabel: string;
  ctaAction: 'demo' | 'programs' | 'signup-teacher';
}

const FOOTER_INFO_PAGES: Record<string, FooterInfoModalData> = {
  Careers: {
    title: 'Careers at EduPye',
    badge: 'Join Our Team',
    description:
      'Help us build personalized 1-on-1 learning for students across India and the world. We are hiring Academic Counselors, Curriculum Designers, and Full-Stack Engineers.',
    ctaLabel: 'Connect With Our Team',
    ctaAction: 'demo',
  },
  'About us': {
    title: 'About EduPye',
    badge: 'Our Mission',
    description:
      'EduPye unites top 5% screened subject specialist mentors with Dual-Dock SmartBoard technology and AI LMS diagnostics so every student learns at their own pace.',
    ctaLabel: 'Explore Programs',
    ctaAction: 'programs',
  },
  Fumigation: {
    title: 'EduPye Fumigation & Foundation Bootcamp',
    badge: 'Academic Readiness',
    description:
      'Our diagnostic Fumigation bridge clears foundational concept gaps in Mathematics, Science, and Languages before students enter high-stakes board or entrance batches.',
    ctaLabel: 'Book Diagnostic Assessment',
    ctaAction: 'demo',
  },
  Blogs: {
    title: 'EduPye Learning Blog',
    badge: 'Study Guides & Tips',
    description:
      'Explore parent guides, board exam strategies for CBSE & Kerala SCERT, NEET/JEE study plans, and practical insights on personalized 1-on-1 education.',
    ctaLabel: 'Explore Programs & Guides',
    ctaAction: 'programs',
  },
  'News letters': {
    title: 'EduPye Weekly Academic Newsletter',
    badge: 'Stay Updated',
    description:
      'Receive exam date alerts, scholarship announcements, free revision worksheets, and parenting tips straight to your inbox every week.',
    ctaLabel: 'Subscribe via Free Demo Form',
    ctaAction: 'demo',
  },
  Geniuspie: {
    title: 'Geniuspie Early Learning',
    badge: 'Ages 2.5 – 6 Years',
    description:
      'Part of the EduPye Genius Kid ecosystem—playful phonics, number explorers, storytelling, and kindergarten readiness crafted by early-years educators.',
    ctaLabel: 'View Genius Kid Programs',
    ctaAction: 'programs',
  },
  Speakpo: {
    title: 'Speakpo Communication & Fluency',
    badge: 'Spoken English & Confidence',
    description:
      'Interactive 1-on-1 spoken English, public speaking, and presentation coaching designed to make students articulate and stage-confident.',
    ctaLabel: 'Book a Free Speaking Trial',
    ctaAction: 'demo',
  },
  Community: {
    title: 'EduPye Parent & Learner Community',
    badge: 'Global Network',
    description:
      'Connect with 10,000+ parents and students across Kerala, GCC, UK, and US for live study challenges, peer showcases, and academic webinars.',
    ctaLabel: 'Join EduPye Community',
    ctaAction: 'demo',
  },
};

export const FinalCtaAndFooter: React.FC<FinalCtaAndFooterProps> = ({
  onOpenDemo,
  footerContact,
}) => {
  const navigate = useNavigate();
  const [infoModal, setInfoModal] = useState<FooterInfoModalData | null>(null);
  const globalCms = useSiteContent('global_settings', {
    supportEmail: '',
    primaryPhone: '',
    whatsappNumber: '',
    footerTagline: '',
  });

  const tagline =
    globalCms.footerTagline ||
    footerContact?.tagline ||
    'Personalized 1-on-1 & small-batch online tuition powered by Dual SmartBoard classrooms, AI LMS, and 365-day recordings.';
  const supportEmail = globalCms.supportEmail || footerContact?.supportEmail || publicLinksConfig.supportEmail;
  const supportPhone = globalCms.primaryPhone || footerContact?.supportPhone || publicLinksConfig.phoneNumbers[0];
  const copyrightText =
    footerContact?.copyrightText ||
    `© ${new Date().getFullYear()} EduPye Inc. All rights reserved.`;

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleLinkClick = (label: string, route?: string) => {
    if (label === 'Contact') {
      onOpenDemo();
      return;
    }
    if (route) {
      if (route.startsWith('/#')) {
        const id = route.slice(2);
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      navigate(route);
      return;
    }
    const info = FOOTER_INFO_PAGES[label];
    if (info) {
      setNewsletterSubscribed(false);
      setInfoModal(info);
    }
  };

  const columns: { title: string; items: { label: string; route?: string }[] }[] = [
    {
      title: 'Programs',
      items: [
        { label: 'Subject Tuition', route: '/programs#subject-tuition' },
        { label: 'Exam Cracker', route: '/programs#exam-cracker' },
        { label: 'Genius Kid', route: '/programs#genius-kid' },
        { label: 'Techno Kid', route: '/programs#techno-kid' },
        { label: 'Commerce (CA / ACCA / CMA)', route: '/courses#commerce' },
        { label: 'Mock tests', route: '/programs#exam-cracker' },
      ],
    },
    {
      title: 'Online tuition in',
      items: [
        { label: 'Kerala', route: '/#locations' },
        { label: 'UAE', route: '/#locations' },
        { label: 'Saudi Arabia', route: '/#locations' },
        { label: 'Qatar', route: '/#locations' },
        { label: 'Oman', route: '/#locations' },
        { label: 'UK & USA', route: '/#locations' },
      ],
    },
    {
      title: 'Company',
      items: [
        { label: 'About us' },
        { label: 'Careers' },
        { label: 'Become a tutor', route: '/become-a-tutor' },
        { label: 'Blogs' },
        { label: 'News letters' },
        { label: 'Community' },
      ],
    },
    {
      title: 'Explore',
      items: [
        { label: 'Geniuspie' },
        { label: 'Speakpo' },
        { label: 'Fumigation' },
        { label: 'Testimonials', route: '/#testimonials' },
        { label: 'FAQs', route: '/#faqs' },
        { label: 'Contact' },
      ],
    },
  ];

  const whatsappUrl = `https://wa.me/${globalCms.whatsappNumber || publicLinksConfig.whatsappNumber}`;

  return (
    <footer className="relative z-10 overflow-hidden text-white">
      <div className="relative min-h-[580px] sm:min-h-[640px] flex flex-col justify-between">
        {/* Decorative Background Illustration & Top Scrim (Non-interactive z-0) */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 z-0 bg-cover bg-bottom bg-no-repeat"
          style={{
            backgroundImage: `url(${footerLandscapeImg})`,
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 z-0 bg-gradient-to-b from-[#0A1436]/85 via-[#13255B]/45 to-transparent"
        />

        <div className="relative z-20 pointer-events-auto max-w-7xl w-full mx-auto px-5 sm:px-8 pt-14 sm:pt-16 pb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-x-8 gap-y-10">
            {/* Top-Left Brand + Contact */}
            <div className="col-span-2 md:col-span-4 lg:col-span-4 lg:pr-8">
              <Link to="/" className="inline-block">
                <div className="bg-white/95 px-3.5 py-2 rounded-2xl inline-block shadow-lg border border-white/50">
                  <EdupyeLogo className="h-7 sm:h-8" />
                </div>
              </Link>
              <p className="mt-4 text-sm text-sky-100/95 leading-relaxed max-w-sm drop-shadow-xs">
                {tagline}
              </p>

              <div className="mt-6 space-y-2.5 text-sm text-sky-100">
                {supportPhone && (
                  <a
                    href={`tel:${supportPhone.replace(/[^+\d]/g, '')}`}
                    className="flex items-center gap-3 hover:text-white transition-colors"
                  >
                    <span className="h-8 w-8 rounded-full bg-white/15 backdrop-blur-xs border border-white/20 flex items-center justify-center">
                      <Phone className="w-3.5 h-3.5 text-amber-300" />
                    </span>
                    <span>
                      <span className="block text-[11px] text-sky-200/80">Call us</span>
                      <span className="font-semibold text-white">{supportPhone}</span>
                    </span>
                  </a>
                )}
                {supportEmail && (
                  <a
                    href={`mailto:${supportEmail}`}
                    className="flex items-center gap-3 hover:text-white transition-colors"
                  >
                    <span className="h-8 w-8 rounded-full bg-white/15 backdrop-blur-xs border border-white/20 flex items-center justify-center">
                      <Mail className="w-3.5 h-3.5 text-amber-300" />
                    </span>
                    <span>
                      <span className="block text-[11px] text-sky-200/80">Email us</span>
                      <span className="font-semibold text-white">{supportEmail}</span>
                    </span>
                  </a>
                )}
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 px-5 py-2.5 text-xs sm:text-sm font-extrabold text-slate-950 shadow-lg transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Chat with us on WhatsApp
              </a>
            </div>

            {columns.map((col) => (
              <div key={col.title} className="lg:col-span-2">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  {col.title}
                </h4>
                <ul className="mt-4 space-y-2.5 text-sm font-medium text-white/95 drop-shadow-xs">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => handleLinkClick(item.label, item.route)}
                        className="text-left inline-block hover:text-amber-300 hover:translate-x-0.5 transition-all cursor-pointer"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Breathing space so the EduPye campus & landscape artwork are clearly visible */}
        <div className="h-32 sm:h-44" />

        {/* Bottom Floating White Copyright Pill Bar */}
        <div className="relative z-20 pointer-events-auto max-w-6xl w-full mx-auto px-4 sm:px-8 pb-5">
          <div className="rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md text-slate-700 dark:text-slate-300 px-5 sm:px-7 py-3.5 shadow-xl border border-white/60 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-3 text-xs sm:text-sm font-medium">
            <span>{copyrightText}</span>
            <div className="flex items-center gap-6">
              <Link to="/privacy" className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors">
                Privacy
              </Link>
              <Link to="/terms" className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors">
                Terms
              </Link>
              <Link to="/cookies" className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Footer Info Modal (Zero Dead Links) */}
      {infoModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
          onClick={() => setInfoModal(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-7 space-y-4 shadow-2xl text-slate-900 dark:text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 dark:bg-blue-950 text-blue-700 dark:text-sky-300 text-[11px] font-bold uppercase">
                  {infoModal.badge}
                </span>
                <h3 className="text-xl font-extrabold mt-2">{infoModal.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setInfoModal(null)}
                className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {infoModal.description}
            </p>
            {infoModal.title.includes('Newsletter') && (
              <div className="pt-1">
                {newsletterSubscribed ? (
                  <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    You&apos;re subscribed! Watch your inbox for weekly EduPye study guides.
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (newsletterEmail.trim()) setNewsletterSubscribed(true);
                    }}
                    className="flex gap-2"
                  >
                    <input
                      type="email"
                      required
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Enter your email address..."
                      className="flex-1 px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold cursor-pointer"
                    >
                      Subscribe
                    </button>
                  </form>
                )}
              </div>
            )}
            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setInfoModal(null)}
                className="px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const action = infoModal.ctaAction;
                  setInfoModal(null);
                  if (action === 'programs') navigate('/programs');
                  else if (action === 'signup-teacher') navigate('/signup?role=teacher');
                  else onOpenDemo();
                }}
                className="px-5 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
              >
                {infoModal.ctaLabel} &rarr;
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Public Floating WhatsApp Chat Button */}
      <FloatingWhatsAppButton />
    </footer>
  );
};
