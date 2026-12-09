import React from 'react';
import { Link } from 'react-router-dom';
import {
  Flame,
  BookOpen,
  Sparkles,
  Cpu,
  Target,
  GraduationCap,
  Globe2,
  MessageSquare,
  ArrowRight,
} from 'lucide-react';

const PROGRAM_CARDS = [
  {
    id: 'exam-cracker',
    title: 'Exam Cracker (JEE & NEET)',
    desc: 'Rank-focused entrance prep with daily practice problems, CBT mock tests & 1:1 doubt clinics.',
    icon: Flame,
    href: '/programs#exam-cracker',
  },
  {
    id: 'subject-tuition',
    title: '1-on-1 Subject Tuition',
    desc: 'Dedicated Math, Physics, Chemistry, Biology & CS mentoring tailored to Grades 1–12.',
    icon: BookOpen,
    href: '/programs#subject-tuition',
    featured: true,
  },
  {
    id: 'genius-kid',
    title: 'Genius Kid (Ages 2.5–6)',
    desc: 'Playful Phonics, Little Math Explorers, Storytelling, Art & Kindergarten Readiness.',
    icon: Sparkles,
    href: '/programs#genius-kid',
  },
  {
    id: 'techno-kid',
    title: 'Techno Kid (AI & Robotics)',
    desc: 'Hands-on future-tech tracks in Robotics, Python/Scratch Coding & Artificial Intelligence.',
    icon: Cpu,
    href: '/programs#techno-kid',
  },
  {
    id: 'doubt-solving',
    title: '1-on-1 Doubt & Revision Labs',
    desc: 'Dedicated concept-clearing clinics, homework support & chapter revision before exams.',
    icon: Target,
    href: '/programs#subject-tuition',
  },
  {
    id: 'board-prep',
    title: 'CBSE & Kerala SCERT Boards',
    desc: 'Chapter-wise board exam blueprints, solved PYQs & step-marking answer writing clinics.',
    icon: GraduationCap,
    href: '/programs#exam-cracker',
  },
  {
    id: 'abroad-tuition',
    title: 'GCC & International Tuition',
    desc: 'Time-zone synced 1-on-1 classes for CBSE, IGCSE & IB learners in UAE, GCC, UK & US.',
    icon: Globe2,
    href: '/#locations',
  },
  {
    id: 'spoken-english',
    title: 'Languages & Spoken English',
    desc: 'Build fluent communication, essay mastery, Malayalam, Hindi, Arabic & French skills.',
    icon: MessageSquare,
    href: '/programs#subject-tuition',
  },
];

export const ProgramsOverviewSection: React.FC = () => {
  return (
    <section
      id="programs-overview"
      className="min-h-fit lg:min-h-screen flex flex-col justify-center py-20 lg:py-28 bg-[#F7F8FA] dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Minimalist Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-slate-950 dark:text-white tracking-tight leading-[1.15]">
            Explore Personalized
            <br />
            Online Tuition Programs
          </h2>

          {/* Clean Board Coverage Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            {['CBSE', 'ICSE', 'Kerala State SCERT', 'IGCSE', 'IB', 'GCC Boards'].map((board) => (
              <span
                key={board}
                className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-700 dark:text-slate-300"
              >
                {board}
              </span>
            ))}
          </div>
        </div>

        {/* Clean 4x2 Minimalist Card Grid with Crisp Offset Shadow on Featured/Hover */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROGRAM_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.id}
                to={card.href}
                className={`group rounded-xl bg-white dark:bg-slate-900 border p-6 transition-all duration-200 block ${
                  card.featured
                    ? 'border-slate-900 dark:border-amber-400 shadow-[5px_5px_0px_0px_#0F172A] dark:shadow-[5px_5px_0px_0px_#F59E0B] -translate-y-0.5'
                    : 'border-slate-300/90 dark:border-slate-800 hover:border-slate-900 dark:hover:border-sky-400 hover:shadow-[5px_5px_0px_0px_#0F172A] dark:hover:shadow-[5px_5px_0px_0px_#38BDF8] hover:-translate-y-0.5'
                }`}
              >
                <div className="mb-5">
                  <Icon
                    className="w-7 h-7 text-slate-800 dark:text-sky-400 group-hover:text-blue-600 dark:group-hover:text-amber-400 transition-colors"
                    strokeWidth={1.6}
                  />
                </div>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-950 dark:text-white tracking-tight">
                  {card.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                  {card.desc}
                </p>
              </Link>
            );
          })}
        </div>

        {/* Centered View All Programs CTA */}
        <div className="mt-10 text-center">
          <Link
            to="/programs"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-sm transition-all"
          >
            <span>View All Programs</span>
            <ArrowRight className="w-4 h-4 text-amber-300" />
          </Link>
        </div>
      </div>
    </section>
  );
};
