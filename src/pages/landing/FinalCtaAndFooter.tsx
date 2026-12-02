import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Mail,
  Phone,
  ArrowRight,
  GraduationCap,
} from 'lucide-react';
import { EdupyeLogo } from '../../components/common/EdupyeLogo';
import { FloatingWhatsAppButton } from '../../components/common/FloatingWhatsAppButton';
import { publicLinksConfig } from '../../config/publicLinks';
import type { LandingPageContentData } from '../../services/contentService';

interface FinalCtaAndFooterProps {
  onOpenDemo: () => void;
  footerContact?: LandingPageContentData['footerContact'];
}

export const FinalCtaAndFooter: React.FC<FinalCtaAndFooterProps> = ({
  onOpenDemo,
  footerContact,
}) => {
  const navigate = useNavigate();

  const tagline =
    footerContact?.tagline ||
    'Personalized 1-on-1 & small-batch online tuition powered by Dual SmartBoard classrooms, AI LMS, and 365-day recordings.';
  const supportEmail = footerContact?.supportEmail || publicLinksConfig.supportEmail;
  const supportPhone = footerContact?.supportPhone || publicLinksConfig.phoneNumbers[0];
  const copyrightText =
    footerContact?.copyrightText ||
    `© ${new Date().getFullYear()} EduPye Inc. All rights reserved.`;

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 relative overflow-hidden">
      {/* Compact Cartoonic / Educational Vector Illustration Strip (Interval-inspired in Blue & Gold) */}
      <div className="bg-gradient-to-b from-blue-50 via-sky-50/70 to-slate-950 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 pt-10 pb-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-blue-700 via-blue-600 to-sky-600 px-6 py-5 sm:px-8 sm:py-6 text-white shadow-lg flex flex-col lg:flex-row items-center justify-between gap-6 relative overflow-hidden">
            {/* Decorative vector illustration on the left/right */}
            <div className="flex items-center gap-5 relative z-10">
              <svg
                viewBox="0 0 120 96"
                className="w-24 h-20 shrink-0 hidden sm:block"
                aria-hidden="true"
              >
                {/* Open Book */}
                <path
                  d="M14 68 C14 58, 36 55, 58 63 L58 84 C36 77, 14 80, 14 88 Z"
                  fill="#ffffff"
                  opacity="0.95"
                />
                <path
                  d="M102 68 C102 58, 80 55, 58 63 L58 84 C80 77, 102 80, 102 88 Z"
                  fill="#e0f2fe"
                  opacity="0.95"
                />
                {/* Globe */}
                <circle cx="88" cy="34" r="16" fill="#f59e0b" />
                <ellipse
                  cx="88"
                  cy="34"
                  rx="7"
                  ry="16"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <line x1="72" y1="34" x2="104" y2="34" stroke="#ffffff" strokeWidth="2" />
                {/* Graduation Cap */}
                <polygon points="44,18 68,28 44,38 20,28" fill="#0f172a" />
                <path d="M30 33 L30 45 C30 50, 58 50, 58 45 L58 33" fill="#1e293b" />
                <line x1="65" y1="29" x2="65" y2="44" stroke="#fbbf24" strokeWidth="2.5" />
                <circle cx="65" cy="45" r="3" fill="#fbbf24" />
                {/* Sparkles */}
                <circle cx="18" cy="20" r="3" fill="#fde68a" />
                <circle cx="108" cy="18" r="2.5" fill="#fde68a" />
              </svg>

              <div className="text-center sm:text-left">
                <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  Start Learning With EduPye
                </div>
                <h3 className="text-lg sm:text-2xl font-extrabold tracking-tight mt-0.5">
                  Ready for 1-on-1 Personalized Tuition?
                </h3>
                <p className="text-xs sm:text-sm text-blue-100 mt-1 max-w-xl">
                  Book a free diagnostic SmartBoard demo or explore our complete K-12, Entrance &amp; Commerce catalog.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0 relative z-10">
              <button
                type="button"
                onClick={onOpenDemo}
                className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm transition-colors cursor-pointer shadow-xs"
              >
                Book Free Demo
              </button>
              <button
                type="button"
                onClick={() => navigate('/programs')}
                className="px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs sm:text-sm border border-white/25 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                <GraduationCap className="w-4 h-4 text-amber-300" />
                <span>Explore Programs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Compact Vedantu-style Multi-Column Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-7">
          {/* Brand Column (2 cols on lg) */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-2 space-y-3">
            <Link to="/" className="inline-block">
              <div className="bg-white px-2.5 py-1.5 rounded-xl inline-block shadow-2xs">
                <EdupyeLogo className="h-6" />
              </div>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs">{tagline}</p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {['LinkedIn', 'YouTube', 'Instagram', 'X'].map((social) => (
                <a
                  key={social}
                  href="#footer"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenDemo();
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-blue-900/50 border border-slate-800 text-[11px] font-semibold text-slate-300 hover:text-amber-300 transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Programs */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">Programs</h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>
                <Link to="/programs#exam-cracker" className="hover:text-white transition-colors">
                  Exam Cracker (JEE / NEET)
                </Link>
              </li>
              <li>
                <Link to="/programs#subject-tuition" className="hover:text-white transition-colors">
                  1-on-1 Subject Tuition
                </Link>
              </li>
              <li>
                <Link to="/programs#genius-kid" className="hover:text-white transition-colors">
                  Genius Kid (Ages 2.5–6)
                </Link>
              </li>
              <li>
                <Link to="/programs#techno-kid" className="hover:text-white transition-colors">
                  Techno Kid (AI &amp; Robotics)
                </Link>
              </li>
              <li>
                <Link to="/programs#commerce" className="hover:text-white transition-colors">
                  Commerce (CA / CMA)
                </Link>
              </li>
            </ul>
          </div>

          {/* Locations */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">Locations</h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>
                <a href="/#locations" className="hover:text-white transition-colors">
                  Online Tuition in Kerala
                </a>
              </li>
              <li>
                <a href="/#locations" className="hover:text-white transition-colors">
                  Online Tuition in UAE &amp; GCC
                </a>
              </li>
              <li>
                <a href="/#locations" className="hover:text-white transition-colors">
                  Online Tuition UK &amp; USA
                </a>
              </li>
              <li>
                <a href="/#study-materials" className="hover:text-white transition-colors">
                  Kerala &amp; Abroad Study Notes
                </a>
              </li>
            </ul>
          </div>

          {/* Ecosystem */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">Ecosystem</h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>
                <Link to="/tuition-mode" className="hover:text-white transition-colors">
                  Tuition Mode
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-white transition-colors">
                  EduPye Shop &amp; Courses
                </Link>
              </li>
              <li>
                <Link to="/institution" className="hover:text-white transition-colors">
                  Institutions &amp; Schools
                </Link>
              </li>
              <li>
                <Link to="/become-a-tutor" className="hover:text-amber-300 text-amber-400/90 font-semibold transition-colors">
                  Be Our Tutor
                </Link>
              </li>
              <li>
                <Link to="/help" className="hover:text-white transition-colors">
                  Help &amp; FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">Contact</h4>
            <div className="space-y-2 text-xs text-slate-400">
              {supportEmail && (
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <a href={`mailto:${supportEmail}`} className="hover:text-white truncate">
                    {supportEmail}
                  </a>
                </div>
              )}
              {supportPhone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <a href={`tel:${supportPhone}`} className="hover:text-white">
                    {supportPhone}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-6 mt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>{copyrightText}</span>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="hover:text-slate-300">
              Privacy Policy
            </Link>
            <span>&bull;</span>
            <Link to="/terms" className="hover:text-slate-300">
              Terms of Service
            </Link>
            <span>&bull;</span>
            <Link to="/cookies" className="hover:text-slate-300">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>

      {/* Global Public Floating WhatsApp Chat Button */}
      <FloatingWhatsAppButton />
    </footer>
  );
};
