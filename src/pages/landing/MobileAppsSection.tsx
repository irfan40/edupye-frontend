import React, { useState } from 'react';
import {
  Video,
  BookOpen,
  TrendingUp,
  Home,
  Calendar,
  FileText,
  Wifi,
  Battery,
  Signal,
  Plus,
  ChevronDown,
} from 'lucide-react';
import { useToast } from '../../hooks/useToast';

export const MobileAppsSection: React.FC = () => {
  const toast = useToast();
  const [notified, setNotified] = useState<'android' | 'ios' | null>(null);

  const handleStoreClick = (store: 'android' | 'ios') => {
    setNotified(store);
    toast.info(
      `EduPye Mobile (${store === 'android' ? 'Google Play' : 'Apple App Store'}) is in final store review. You've been added to early-access alerts!`,
      'EduPye Mobile App'
    );
  };

  return (
    <section
      id="mobile-app"
      className="min-h-fit lg:min-h-screen flex flex-col justify-end pt-20 pb-0 lg:pt-28 bg-[#F7F8FA] dark:bg-[#090D16] relative overflow-hidden border-b border-slate-200/70 dark:border-slate-800/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Stacked 4-Word Tuition Mantra + Store Badges + Short Copy */}
          <div className="lg:col-span-6 pb-16 lg:pb-24 space-y-7">
            <h2 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              Learn.
              <br />
              Practice.
              <br />
              Revise.
              <br />
              <span className="bg-gradient-to-r from-blue-600 via-sky-500 to-orange-500 bg-clip-text text-transparent">
                Excel.
              </span>
            </h2>

            {/* App Store & Google Play Buttons */}
            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => handleStoreClick('ios')}
                className="inline-flex items-center gap-3 px-5 py-2.5 rounded-xl bg-black hover:bg-slate-900 text-white transition-all shadow-md hover:scale-[1.02] cursor-pointer border border-slate-800"
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current shrink-0" aria-hidden="true">
                  <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
                </svg>
                <div className="text-left">
                  <div className="text-[9px] uppercase tracking-wider font-semibold opacity-85">
                    Download on the
                  </div>
                  <div className="text-sm font-bold leading-tight">
                    {notified === 'ios' ? 'Requested!' : 'App Store'}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleStoreClick('android')}
                className="inline-flex items-center gap-3 px-5 py-2.5 rounded-xl bg-black hover:bg-slate-900 text-white transition-all shadow-md hover:scale-[1.02] cursor-pointer border border-slate-800"
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
                  <path fill="#34A853" d="M3.6 2.3c-.4.4-.6 1-.6 1.8v15.8c0 .8.2 1.4.6 1.8l.1.1 8.9-8.9v-.2L3.7 2.2l-.1.1z" />
                  <path fill="#FBBC04" d="M15.6 15.8l-3-3v-.2l3-3 .1.1 3.5 2c1 .6 1 1.5 0 2.1l-3.5 2-.1 0z" />
                  <path fill="#EA4335" d="M15.7 15.7l-3.1-3.1-9 9c.3.3.9.4 1.6 0l10.5-5.9z" />
                  <path fill="#4285F4" d="M15.7 8.3L5.2 2.4c-.7-.4-1.3-.3-1.6 0l9 9 3.1-3.1z" />
                </svg>
                <div className="text-left">
                  <div className="text-[9px] uppercase tracking-wider font-semibold opacity-85">
                    GET IT ON
                  </div>
                  <div className="text-sm font-bold leading-tight">
                    {notified === 'android' ? 'Requested!' : 'Google Play'}
                  </div>
                </div>
              </button>
            </div>

            {/* Clean Editorial Copy */}
            <div className="space-y-3 max-w-md pt-1">
              <p className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                A guided learner is a confident achiever.
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                EduPye is your shared hub for tracking every 1-on-1 tuition session, SmartBoard note, and weekly test.
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Students and parents stay effortlessly aligned—from live class reminders and 365-day replays to real-time mastery reports.
              </p>
            </div>
          </div>

          {/* Right Column: Playful Orange Sunburst + Student Doodle + Realistic Smartphone Showing EduPye Student Tuition Page */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end self-end">
            {/* Playful Orange Sunburst & Student Doodle peeking behind bottom-left of phone */}
            <svg
              viewBox="0 0 260 220"
              className="hidden sm:block absolute -left-8 lg:-left-10 bottom-0 w-56 h-48 pointer-events-none z-0"
              aria-hidden="true"
            >
              {/* Orange Sunburst Rays */}
              <g transform="translate(150, 190)">
                {[-75, -55, -35, -15, 5, 25, 45, 65].map((deg) => (
                  <rect
                    key={deg}
                    x="-11"
                    y="-125"
                    width="22"
                    height="125"
                    rx="11"
                    fill="#FF5A00"
                    transform={`rotate(${deg})`}
                  />
                ))}
              </g>
              {/* Cheerful Student Character Peeking */}
              <g transform="translate(46, 36)" stroke="#1E3A5F" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="42" cy="24" r="14" fill="#F8FAFC" />
                <path d="M32 16 C35 10, 48 10, 52 16" />
                <circle cx="37" cy="24" r="1.5" fill="#1E3A5F" />
                <circle cx="47" cy="24" r="1.5" fill="#1E3A5F" />
                <path d="M38 29 Q42 33 46 29" />
                {/* Waving arms */}
                <path d="M28 34 L12 22 L16 14" />
                <path d="M55 34 L72 26 L75 18" />
              </g>
            </svg>

            {/* Realistic Smartphone Frame (flush/anchored neatly at bottom like reference) */}
            <div className="relative z-10 w-full max-w-[310px] rounded-t-[2.8rem] bg-gradient-to-b from-slate-800 via-[#090D16] to-slate-900 p-3 pb-0 shadow-2xl border-t-2 border-x-2 border-slate-700/80">
              <div className="rounded-t-[2.2rem] bg-white dark:bg-slate-950 overflow-hidden border-t border-x border-slate-200 dark:border-slate-800">
                {/* Status Bar & Notch */}
                <div className="px-5 pt-2.5 pb-2 flex items-center justify-between text-[10px] font-bold text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-950">
                  <span>9:41</span>
                  <div className="w-24 h-4 rounded-full bg-black flex items-center justify-end px-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500/80" />
                  </div>
                  <div className="flex items-center gap-1">
                    <Signal className="w-3 h-3" />
                    <Wifi className="w-3 h-3" />
                    <Battery className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* EduPye Website Page Inside Phone: Student Tuition Dashboard */}
                <div className="px-4 pb-3 space-y-3 bg-[#F8FAFC] dark:bg-slate-950">
                  {/* Profile Header inside app */}
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-600 to-sky-500 text-white font-extrabold text-xs flex items-center justify-center shadow-xs">
                        AM
                      </div>
                      <div>
                        <div className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-1">
                          <span>Aarav</span>
                          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                        </div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400">
                          Class 10 &bull; CBSE Tuition
                        </div>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[10px] font-bold text-slate-700 dark:text-slate-200 shadow-2xs">
                      Today&apos;s Classes
                    </span>
                  </div>

                  {/* Card 1: Live Tuition (Sky Blue Header) */}
                  <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 overflow-hidden shadow-2xs">
                    <div className="bg-sky-100 dark:bg-blue-950/80 px-3.5 py-2 flex items-center justify-between">
                      <span className="text-xs font-extrabold text-slate-900 dark:text-sky-200">
                        Live Tuition
                      </span>
                      <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-xs">
                        <Plus className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <div className="p-3.5 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-sky-50 dark:bg-blue-950 text-blue-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                        <Video className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold text-slate-900 dark:text-white truncate">
                          Physics 1-on-1 Session
                        </div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400">
                          Starts in 15m &bull; Dr. Priya S.
                        </div>
                      </div>
                    </div>
                    <div className="py-1.5 border-t border-slate-100 dark:border-slate-800 text-center text-[10px] font-bold text-blue-600 dark:text-sky-400">
                      Join SmartBoard
                    </div>
                  </div>

                  {/* Card 2: Recordings & Notes (Warm Gold/Amber Header) */}
                  <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 overflow-hidden shadow-2xs">
                    <div className="bg-amber-100 dark:bg-amber-950/70 px-3.5 py-2 flex items-center justify-between">
                      <span className="text-xs font-extrabold text-slate-900 dark:text-amber-200">
                        Recordings &amp; Notes
                      </span>
                      <span className="w-6 h-6 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-xs">
                        <Plus className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <div className="p-3.5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                          <BookOpen className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-slate-900 dark:text-white truncate">
                            Quadratic Equations
                          </div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400">
                            48m HD replay &bull; 2 PDFs
                          </div>
                        </div>
                      </div>
                      <div className="text-base font-black text-slate-900 dark:text-white shrink-0">
                        12<span className="text-[10px] font-semibold text-slate-400 ml-0.5">docs</span>
                      </div>
                    </div>
                    <div className="py-1.5 border-t border-slate-100 dark:border-slate-800 text-center text-[10px] font-bold text-amber-700 dark:text-amber-400">
                      Open Study Library
                    </div>
                  </div>

                  {/* Card 3: Weekly Mastery (Soft Orange Header) */}
                  <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 overflow-hidden shadow-2xs">
                    <div className="bg-orange-100 dark:bg-orange-950/60 px-3.5 py-2 flex items-center justify-between">
                      <span className="text-xs font-extrabold text-slate-900 dark:text-orange-200">
                        Weekly Mastery
                      </span>
                      <span className="w-6 h-6 rounded-full bg-orange-500 text-white flex items-center justify-center shadow-xs">
                        <Plus className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <div className="px-3.5 py-2.5 flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-700 dark:text-slate-300">
                        94.5% Score &bull; 14-Day Streak
                      </span>
                      <TrendingUp className="w-4 h-4 text-orange-500" />
                    </div>
                  </div>
                </div>

                {/* Bottom App Tab Bar */}
                <div className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-5 py-2.5 flex items-center justify-between text-[9px] font-bold text-slate-500 dark:text-slate-400">
                  <div className="flex flex-col items-center gap-0.5 text-blue-600 dark:text-sky-400">
                    <Home className="w-4 h-4" />
                    <span>Home</span>
                  </div>
                  <div className="flex flex-col items-center gap-0.5">
                    <Calendar className="w-4 h-4" />
                    <span>Schedule</span>
                  </div>
                  <div className="flex flex-col items-center gap-0.5">
                    <TrendingUp className="w-4 h-4" />
                    <span>Progress</span>
                  </div>
                  <div className="flex flex-col items-center gap-0.5">
                    <FileText className="w-4 h-4" />
                    <span>Notes</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
