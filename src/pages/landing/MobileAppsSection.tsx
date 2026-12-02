import React, { useState } from 'react';
import {
  Smartphone,
  CheckCircle2,
  Bell,
  Video,
  BookOpen,
  CalendarCheck,
  Sparkles,
  Download,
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
      id="mobile-apps"
      className="py-16 md:py-20 bg-slate-50 dark:bg-slate-950 relative border-b border-slate-200 dark:border-slate-800 overflow-hidden"
    >
      {/* Ambient EduPye Blue & Gold glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[300px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[260px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Copy & Badges (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-100 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-300 text-xs font-bold uppercase tracking-wider">
              <Smartphone className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>EduPye Mobile Companion</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight leading-tight">
              Your Entire Classroom &amp; Parent Dashboard in{' '}
              <span className="text-blue-600 dark:text-blue-400">One Pocket App</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Built for both students and busy parents. Join live 1-on-1 classes, get instant class alerts, watch 365-day HD recordings, and track daily homework progress on iOS and Android.
            </p>

            {/* Key Mobile Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {[
                {
                  icon: Bell,
                  title: 'Live Class & Attendance Alerts',
                  desc: 'Instant push reminders 15 mins before your scheduled 1-on-1 batch.',
                  color: 'text-amber-500',
                },
                {
                  icon: Video,
                  title: 'Recorded Class Replays',
                  desc: 'Stream SmartBoard lessons and tutor annotations anytime offline or on the go.',
                  color: 'text-blue-600 dark:text-blue-400',
                },
                {
                  icon: CalendarCheck,
                  title: 'Homework & Test Tracker',
                  desc: 'Submit assignments with a snap and view parent weekly progress reports.',
                  color: 'text-blue-600 dark:text-blue-400',
                },
                {
                  icon: BookOpen,
                  title: 'AI Revision & Flashcards',
                  desc: 'Quick chapter capsules, PYQs, and smart quizzes synced to your syllabus.',
                  color: 'text-amber-500',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 flex items-start gap-3 shadow-2xs"
                >
                  <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 shrink-0">
                    <item.icon className={`w-4 h-4 ${item.color}`} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">{item.title}</h4>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Store Download Badges */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleStoreClick('android')}
                className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 transition-all shadow-sm cursor-pointer"
              >
                <Download className="w-5 h-5 text-amber-400 dark:text-blue-600" />
                <div className="text-left">
                  <div className="text-[10px] uppercase tracking-wider opacity-80">Get it on</div>
                  <div className="text-xs font-extrabold">
                    {notified === 'android' ? 'Early Access Requested' : 'Google Play'}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleStoreClick('ios')}
                className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white transition-all shadow-sm cursor-pointer"
              >
                <Smartphone className="w-5 h-5 text-amber-300" />
                <div className="text-left">
                  <div className="text-[10px] uppercase tracking-wider opacity-90">Download on the</div>
                  <div className="text-xs font-extrabold">
                    {notified === 'ios' ? 'Early Access Requested' : 'App Store'}
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Right App Mockup Visuals (5 cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm">
              {/* Main Student & Parent Phone Frame */}
              <div className="rounded-[2.25rem] bg-slate-900 p-3 border-4 border-slate-800 shadow-2xl">
                <div className="rounded-[1.75rem] bg-white dark:bg-slate-950 overflow-hidden border border-slate-200 dark:border-slate-800">
                  {/* Top App Bar */}
                  <div className="bg-gradient-to-r from-blue-700 to-blue-600 p-5 text-white">
                    <div className="flex items-center justify-between text-[11px] opacity-90 mb-2">
                      <span className="font-bold flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-amber-300" /> EduPye App
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-extrabold text-[10px]">
                        Student &amp; Parent
                      </span>
                    </div>
                    <div className="text-base font-extrabold">Good Evening, Aarav!</div>
                    <div className="text-xs text-blue-100 mt-0.5">
                      Next Live Class: Physics at 6:00 PM
                    </div>
                  </div>

                  {/* App Body Preview */}
                  <div className="p-4 space-y-3">
                    {/* Weekly Score Card */}
                    <div className="p-3.5 rounded-2xl bg-blue-50 dark:bg-slate-900 border border-blue-200/80 dark:border-slate-800 flex items-center justify-between">
                      <div>
                        <div className="text-[11px] font-bold text-blue-800 dark:text-blue-300">
                          Weekly Mastery Score
                        </div>
                        <div className="text-xl font-black text-slate-950 dark:text-white mt-0.5">
                          94.5%
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-[11px] font-bold border border-amber-200 dark:border-amber-800">
                        +12% this month
                      </span>
                    </div>

                    {/* Quick Tiles */}
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                        <Video className="w-4 h-4 text-blue-600 dark:text-blue-400 mb-1" />
                        <div className="text-xs font-bold text-slate-900 dark:text-white">12 Replays</div>
                        <div className="text-[10px] text-slate-500">HD Recordings</div>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                        <CheckCircle2 className="w-4 h-4 text-amber-500 mb-1" />
                        <div className="text-xs font-bold text-slate-900 dark:text-white">4/4 Tasks</div>
                        <div className="text-[10px] text-slate-500">Homework Done</div>
                      </div>
                    </div>

                    {/* Parent Digest Bar */}
                    <div className="p-3 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 flex items-center justify-between">
                      <span className="text-[11px] font-bold text-amber-900 dark:text-amber-300">
                        Parent Sync Active
                      </span>
                      <span className="text-[10px] font-semibold text-amber-700 dark:text-amber-400">
                        Live Alerts On
                      </span>
                    </div>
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
