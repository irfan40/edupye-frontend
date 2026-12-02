import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, BookOpen, Sparkles, Cpu, Briefcase, ArrowRight } from 'lucide-react';

const PROGRAM_PILLARS = [
  {
    id: 'exam-cracker',
    title: 'Exam Cracker',
    tag: 'JEE • NEET • KEAM • CUET • Boards',
    desc: 'Rank-focused entrance & board exam prep with daily practice problems and CBT mock series.',
    icon: Flame,
    accent: 'blue',
  },
  {
    id: 'subject-tuition',
    title: 'Subject Tuition',
    tag: 'Grades 1–12 • All Boards',
    desc: '1-on-1 & micro-batch Math, Physics, Chemistry, Biology, English, CS & Languages.',
    icon: BookOpen,
    accent: 'amber',
  },
  {
    id: 'genius-kid',
    title: 'Genius Kid',
    tag: 'Ages 2.5 – 6 Years',
    desc: 'Playful Phonics, Little Math Explorers, Storytelling, Art & Kindergarten Readiness.',
    icon: Sparkles,
    accent: 'blue',
  },
  {
    id: 'techno-kid',
    title: 'Techno Kid',
    tag: 'Robotics • Coding • AI',
    desc: 'Future-tech tracks in Robotics, Python/Scratch Programming & Artificial Intelligence.',
    icon: Cpu,
    accent: 'amber',
  },
  {
    id: 'commerce',
    title: 'Commerce (CA / CMA)',
    tag: 'CA • CMA India • CMA USA',
    desc: 'Foundation, Intermediate & Final coaching with rank-holder faculty & mock evaluation.',
    icon: Briefcase,
    accent: 'blue',
  },
];

export const ProgramsOverviewSection: React.FC = () => {
  return (
    <section
      id="programs-overview"
      className="py-16 bg-white dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-xs font-bold uppercase tracking-wider">
              <span>5 Core Learning Pillars</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              Programs Tailored for Every Ambition
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              From early-years Genius Kid to JEE/NEET Exam Cracker and CA/CMA Commerce tracks.
            </p>
          </div>

          <Link
            to="/programs"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-xs transition-all shrink-0 self-start md:self-auto"
          >
            <span>View All Programs</span>
            <ArrowRight className="w-4 h-4 text-amber-300" />
          </Link>
        </div>

        {/* Board & Curriculum Coverage Strip */}
        <div className="mb-8 flex flex-wrap items-center gap-2 p-3.5 rounded-2xl bg-blue-50/70 dark:bg-slate-900/80 border border-blue-200/80 dark:border-slate-800">
          <span className="text-xs font-extrabold text-blue-900 dark:text-blue-300 mr-1 uppercase tracking-wider">
            Boards &amp; Curriculums Covered:
          </span>
          {['CBSE', 'ICSE', 'Kerala State SCERT', 'IGCSE', 'IB', 'GCC Boards'].map((board) => (
            <span
              key={board}
              className="px-3 py-1 rounded-full bg-white dark:bg-slate-950 border border-blue-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 shadow-2xs"
            >
              {board}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {PROGRAM_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            const isBlue = pillar.accent === 'blue';
            return (
              <Link
                key={pillar.id}
                to={`/programs#${pillar.id}`}
                className="group rounded-2xl bg-slate-50/80 dark:bg-slate-900/70 border border-slate-200/90 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 p-5 flex flex-col justify-between transition-all hover:shadow-md"
              >
                <div>
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${
                      isBlue
                        ? 'bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300'
                        : 'bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-[11px] font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wide">
                    {pillar.tag}
                  </div>
                  <h3 className="text-base font-extrabold text-slate-950 dark:text-white mt-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-blue-600 dark:text-blue-400">
                  <span>Explore Track</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
