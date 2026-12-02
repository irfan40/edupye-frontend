import React, { useState, useEffect } from 'react';
import {
  Flame,
  BookOpen,
  Sparkles,
  Cpu,
  Briefcase,
  ArrowRight,
  Clock,
  CheckCircle2,
  GraduationCap,
  Users,
  Calendar,
} from 'lucide-react';
import { LandingNavbar } from '../landing/LandingNavbar';
import { FinalCtaAndFooter } from '../landing/FinalCtaAndFooter';
import { DemoModal } from '../landing/DemoModal';

interface ProgramCardItem {
  title: string;
  subtitle: string;
  badge: string;
  duration: string;
  mode: string;
  eligibility?: string;
  highlights: string[];
}

const EXAM_CRACKER_PROGRAMS: ProgramCardItem[] = [
  {
    title: 'JEE Main & Advanced',
    subtitle: 'Rank-oriented Physics, Chemistry & Mathematics coaching with NTA pattern mock tests.',
    badge: 'Engineering Entrance',
    duration: '1-Year / 2-Year / Crash',
    mode: '1-on-1 & Micro-Batch',
    highlights: ['Daily Practice Problems (DPPs)', 'All-India CBT Test Series', '1:1 Doubt Solving'],
  },
  {
    title: 'NEET UG',
    subtitle: 'NCERT-first mastery for Medical aspirants with high-yield Biology, Physics & Chemistry drills.',
    badge: 'Medical Entrance',
    duration: '1-Year / 2-Year / Repeater',
    mode: '1-on-1 & Small Batch',
    highlights: ['Line-by-Line NCERT Coverage', '720-Mark Full Mock Exams', 'Error Log Analytics'],
  },
  {
    title: 'KEAM Crash & Regular',
    subtitle: 'Focused Kerala Engineering & Pharmacy entrance prep with speed-accuracy workshops.',
    badge: 'Kerala State Entrance',
    duration: '60-Day Crash / 1-Year',
    mode: 'Live Online SmartBoard',
    highlights: ['KEAM Previous 15-Yr PYQs', 'Time-Bound OMR/CBT Drills', 'Board + Entrance Sync'],
  },
  {
    title: 'CUET UG Preparation',
    subtitle: 'Domain subjects, General Test & Language preparation for Central Universities.',
    badge: 'Central University',
    duration: '4-Month / 8-Month',
    mode: '1-on-1 & Micro-Batch',
    highlights: ['Domain-Specific Mastery', 'Quant & Logical Reasoning', 'Mock Interviews & Forms'],
  },
  {
    title: 'CBSE / State Board Exam Cracker',
    subtitle: 'High-scoring board exam blueprints, sample paper marathons & answer-writing clinics.',
    badge: 'Grades 10 & 12 Boards',
    duration: 'Term / Full Academic Year',
    mode: '1-on-1 & Small Batch',
    highlights: ['Step-Marking Answer Keys', 'Chapter-wise Solved PYQs', 'Pre-Board Evaluation'],
  },
];

const SUBJECT_TUITION_PROGRAMS: ProgramCardItem[] = [
  {
    title: 'Mathematics',
    subtitle: 'Concept-to-Olympiad math mentoring from arithmetic foundations to Calculus & Vectors.',
    badge: 'Grades 1 – 12',
    duration: 'Flexible Monthly / Yearly',
    mode: '1-on-1 & Micro-Batch',
    highlights: ['Visual GeoGebra & LaTeX', 'Step-by-Step Proofs', 'Weekly Speed Quizzes'],
  },
  {
    title: 'Physics',
    subtitle: 'Intuitive derivations, numerical problem-solving & virtual lab simulations.',
    badge: 'Grades 6 – 12',
    duration: 'Full Year / Module-Wise',
    mode: '1-on-1 & Micro-Batch',
    highlights: ['Interactive Force Diagrams', 'Derivation Vault', 'Numerical Clinics'],
  },
  {
    title: 'Chemistry',
    subtitle: 'Master Organic mechanisms, Physical numericals & Inorganic periodic trends.',
    badge: 'Grades 6 – 12',
    duration: 'Full Year / Module-Wise',
    mode: '1-on-1 & Micro-Batch',
    highlights: ['Reaction Mechanism Maps', 'Equation Balancing Labs', 'NCERT Exam Drills'],
  },
  {
    title: 'Biology',
    subtitle: 'Diagram-rich Botany, Zoology & Genetics sessions tailored for board & NEET excellence.',
    badge: 'Grades 6 – 12',
    duration: 'Full Year / Module-Wise',
    mode: '1-on-1 & Micro-Batch',
    highlights: ['HD Annotated Diagrams', 'Mind-Map Flashcards', 'Case-Based Questions'],
  },
  {
    title: 'English & Communication',
    subtitle: 'Literature, grammar precision, creative writing & confident academic speaking.',
    badge: 'Grades 1 – 12',
    duration: 'Flexible Monthly / Yearly',
    mode: '1-on-1 & Micro-Batch',
    highlights: ['Reading Comprehension', 'Essay & Letter Clinics', 'Vocabulary Builder'],
  },
  {
    title: 'Computer Science',
    subtitle: 'Python, SQL, Data Structures & CBSE/ICSE/IGCSE practical coding labs.',
    badge: 'Grades 6 – 12',
    duration: 'Term / Full Academic Year',
    mode: '1-on-1 Live Coding',
    highlights: ['Live IDE Screen Share', 'SQL & Python Projects', 'Board Practical Prep'],
  },
  {
    title: 'Social Studies & Languages',
    subtitle: 'History, Geography, Civics, Economics plus Malayalam, Hindi, Arabic & French.',
    badge: 'Grades 1 – 12',
    duration: 'Flexible Monthly / Yearly',
    mode: '1-on-1 & Micro-Batch',
    highlights: ['Timeline & Map Mastery', 'Native Language Mentors', 'Structured Notes'],
  },
];

const GENIUS_KID_PROGRAMS: ProgramCardItem[] = [
  {
    title: 'Phonics & Early Reading',
    subtitle: 'Jolly-style sound blending, sight words & joyful story reading for young learners.',
    badge: 'Ages 2.5 – 6 Yrs',
    duration: '12-Week Levels',
    mode: 'Playful 1-on-1 Live',
    highlights: ['42 Letter Sounds', 'Interactive Storybooks', 'Pronunciation Games'],
  },
  {
    title: 'Little Math Explorers',
    subtitle: 'Number sense, shapes, patterns & finger-abacus fun without rote memorization.',
    badge: 'Ages 3 – 6 Yrs',
    duration: '12-Week Levels',
    mode: 'Playful 1-on-1 Live',
    highlights: ['Visual Counting Toys', 'Pattern Puzzles', 'Early Logic Building'],
  },
  {
    title: 'Storytelling & Spoken English',
    subtitle: 'Build stage confidence, clear articulation & expressive speaking through stories.',
    badge: 'Ages 3 – 6 Yrs',
    duration: '8-Week / 16-Week',
    mode: '1-on-1 & Tiny Pods',
    highlights: ['Puppet & Picture Prompts', 'Everyday Conversation', 'Show & Tell Practice'],
  },
  {
    title: 'Creative Art & Craft',
    subtitle: 'Guided drawing, origami, clay modeling & color exploration for fine motor skills.',
    badge: 'Ages 2.5 – 6 Yrs',
    duration: 'Monthly Creative Club',
    mode: 'Live Guided Studio',
    highlights: ['Fine Motor Development', 'Color & Shape Harmony', 'Weekly Showcase'],
  },
  {
    title: 'Brain Gym & Memory',
    subtitle: 'Attention-boosting puzzles, visual memory games & cognitive coordination exercises.',
    badge: 'Ages 3 – 6 Yrs',
    duration: '10-Week Program',
    mode: '1-on-1 Interactive',
    highlights: ['Focus & Observation', 'Memory Recall Games', 'Right-Left Brain Play'],
  },
  {
    title: 'Kindergarten Readiness',
    subtitle: 'Complete pre-primary bridge covering writing grip, social manners & school prep.',
    badge: 'Ages 4 – 6 Yrs',
    duration: '16-Week Bridge',
    mode: '1-on-1 & Tiny Pods',
    highlights: ['Pre-Writing Strokes', 'School Interview Prep', 'Parent Progress Notes'],
  },
];

const TECHNO_KID_PROGRAMS: ProgramCardItem[] = [
  {
    title: 'Robotics',
    subtitle: 'Hands-on sensors, circuits, Arduino/micro:bit logic & virtual robot simulation.',
    badge: 'Ages 7 – 16 Yrs',
    duration: '16-Week Modules',
    mode: 'Live Project-Based',
    highlights: ['Circuit & Sensor Labs', 'Autonomous Bot Logic', 'Demo Day Certificate'],
  },
  {
    title: 'Programming & Coding',
    subtitle: 'Progressive coding path from Scratch visual blocks to Python, Web & Game Dev.',
    badge: 'Ages 7 – 17 Yrs',
    duration: '12–24 Week Tracks',
    mode: '1-on-1 Live IDE',
    highlights: ['Build Real Games & Apps', 'Python & JavaScript', 'GitHub Portfolio'],
  },
  {
    title: 'Artificial Intelligence (AI)',
    subtitle: 'Understand Machine Learning, prompt engineering, computer vision & ethical AI.',
    badge: 'Ages 10 – 18 Yrs',
    duration: '12-Week Capstone',
    mode: '1-on-1 & Tech Pods',
    highlights: ['Train Image & Text Models', 'Safe AI & Prompt Craft', 'AI Mini-Project'],
  },
];

const COMMERCE_PROGRAMS: ProgramCardItem[] = [
  {
    title: 'Chartered Accountancy (CA)',
    subtitle: 'Comprehensive Foundation, Intermediate & Final coaching with rank-holder faculty.',
    badge: 'CA Foundation • Inter • Final',
    duration: '6 – 12 Months / Level',
    mode: 'Live + Recorded LMS',
    eligibility: 'Class 12 / Graduates / Inter Pass',
    highlights: ['ICAI Module & RTP/MTP Coverage', 'Daily Accounts & Tax Practice', 'Mock Test Evaluation'],
  },
  {
    title: 'CMA India (ICMAI)',
    subtitle: 'Structured Foundation, Intermediate & Final prep focused on Costing, Law & Audit.',
    badge: 'CMA India Foundation • Inter • Final',
    duration: '6 – 10 Months / Level',
    mode: 'Live Online + Hybrid LMS',
    eligibility: 'Class 10/12 & Commerce Graduates',
    highlights: ['ICMAI Syllabus Mastery', 'Case Study & Costing Labs', '1-on-1 Doubt Clearing'],
  },
  {
    title: 'CMA USA (IMA)',
    subtitle: 'Global Management Accounting certification covering Part 1 & Part 2 in fast-track batches.',
    badge: 'CMA USA Part 1 & Part 2',
    duration: '6 – 9 Months Total',
    mode: 'Weekend & Weekday Live',
    eligibility: 'Graduates & Working Professionals',
    highlights: ['Gleim / Hock Pattern MCQs & Essays', 'Global Placement Guidance', 'Exam Window Mentoring'],
  },
];

const CATEGORY_TABS = [
  { id: 'exam-cracker', label: 'Exam Cracker', icon: Flame },
  { id: 'subject-tuition', label: 'Subject Tuition', icon: BookOpen },
  { id: 'genius-kid', label: 'Genius Kid', icon: Sparkles },
  { id: 'techno-kid', label: 'Techno Kid', icon: Cpu },
  { id: 'commerce', label: 'Commerce (CA / CMA)', icon: Briefcase },
];

export default function ProgramsPage() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<string | undefined>(undefined);
  const [activeTab, setActiveTab] = useState<string>('exam-cracker');

  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.slice(1);
      setActiveTab(id);
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, []);

  const openEnquiry = (programTitle: string) => {
    setSelectedProgram(programTitle);
    setIsDemoOpen(true);
  };

  const scrollToSection = (id: string) => {
    setActiveTab(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors">
      {/* Top Announcement Bar (EduPye Blue & Gold) */}
      <div className="bg-blue-700 dark:bg-blue-900 text-white py-2 px-4 text-xs sm:text-sm text-center font-medium flex items-center justify-center gap-2 relative z-50">
        <span className="bg-amber-400 text-slate-950 font-extrabold px-2.5 py-0.5 rounded-full text-[11px]">
          Admissions Open
        </span>
        <span>2026–27 1-on-1 Tuition, Exam Cracker &amp; Commerce Batches Enrolling Now</span>
        <button
          type="button"
          onClick={() => openEnquiry('Free Academic Counseling & Demo')}
          className="underline font-bold text-amber-300 hover:text-amber-200 transition-colors ml-1 cursor-pointer"
        >
          Book Free Demo &rarr;
        </button>
      </div>

      <LandingNavbar onOpenDemo={() => openEnquiry('1-on-1 Online Tuition')} />

      {/* Page Hero Banner */}
      <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white py-14 sm:py-18 border-b border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-900/70 border border-blue-700 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>EduPye Academic Catalog</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Structured Programs for{' '}
              <span className="text-amber-400">Every Stage of Learning</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              From early childhood phonics in Genius Kid to JEE/NEET Exam Cracker, 1-on-1 Subject Tuition, future-ready AI &amp; Robotics, and professional CA / CMA Commerce tracks.
            </p>
          </div>

          {/* Category Jump Tabs */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {CATEGORY_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => scrollToSection(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-amber-400 text-slate-950 shadow-md'
                      : 'bg-slate-900/80 hover:bg-blue-900/70 text-slate-200 border border-slate-700'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-amber-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <main className="flex-1 divide-y divide-slate-200 dark:divide-slate-800">
        {/* 1. Exam Cracker */}
        <ProgramCategorySection
          id="exam-cracker"
          eyebrow="Competitive & Board Excellence"
          title="Exam Cracker"
          description="High-intensity rank & score booster programs with live SmartBoard problem solving, daily practice problems, and full-length mock tests."
          programs={EXAM_CRACKER_PROGRAMS}
          onEnquire={openEnquiry}
          accent="blue"
        />

        {/* 2. Subject Tuition */}
        <ProgramCategorySection
          id="subject-tuition"
          eyebrow="1-on-1 & Micro-Batch Mastery"
          title="Subject Tuition"
          description="Personalized individual subject tuition across CBSE, Kerala State SCERT, ICSE, IGCSE & IB with dedicated mentors."
          programs={SUBJECT_TUITION_PROGRAMS}
          onEnquire={openEnquiry}
          accent="amber"
        />

        {/* 3. Genius Kid */}
        <ProgramCategorySection
          id="genius-kid"
          eyebrow="Early Childhood Foundation (Ages 2.5 – 6 Years)"
          title="Genius Kid"
          description="Joyful, screen-safe interactive sessions crafted by early-years specialists to spark curiosity, reading fluency, and confidence."
          programs={GENIUS_KID_PROGRAMS}
          onEnquire={openEnquiry}
          accent="blue"
        />

        {/* 4. Techno Kid */}
        <ProgramCategorySection
          id="techno-kid"
          eyebrow="Future-Tech Skills"
          title="Techno Kid"
          description="Project-based technology tracks empowering school students to build robots, write real code, and create responsible AI projects."
          programs={TECHNO_KID_PROGRAMS}
          onEnquire={openEnquiry}
          accent="amber"
        />

        {/* 5. Commerce Programs */}
        <ProgramCategorySection
          id="commerce"
          eyebrow="Professional Accounting & Finance"
          title="Commerce Programs (CA & CMA)"
          description="Structured career-defining coaching for CA, CMA India, and CMA USA with rank-holder mentorship, case-study workshops, and exam evaluation."
          programs={COMMERCE_PROGRAMS}
          onEnquire={openEnquiry}
          accent="blue"
        />
      </main>

      <FinalCtaAndFooter onOpenDemo={() => openEnquiry('1-on-1 Online Tuition')} />

      <DemoModal
        isOpen={isDemoOpen}
        onClose={() => setIsDemoOpen(false)}
        defaultProgram={selectedProgram}
      />
    </div>
  );
}

interface ProgramCategorySectionProps {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  programs: ProgramCardItem[];
  onEnquire: (programTitle: string) => void;
  accent: 'blue' | 'amber';
}

const ProgramCategorySection: React.FC<ProgramCategorySectionProps> = ({
  id,
  eyebrow,
  title,
  description,
  programs,
  onEnquire,
  accent,
}) => {
  return (
    <section
      id={id}
      className="py-14 sm:py-18 bg-white dark:bg-slate-950 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 space-y-2">
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
              accent === 'blue'
                ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800'
                : 'bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800'
            }`}
          >
            <span>{eyebrow}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((prog) => (
            <div
              key={prog.title}
              className="rounded-2xl bg-slate-50/70 dark:bg-slate-900/70 border border-slate-200/90 dark:border-slate-800 p-6 flex flex-col justify-between hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-md transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-blue-300 text-[11px] font-bold">
                    {prog.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                    <Users className="w-3.5 h-3.5" />
                    {prog.mode}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-extrabold text-slate-950 dark:text-white">
                    {prog.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                    {prog.subtitle}
                  </p>
                </div>

                {/* Meta Tags */}
                <div className="flex flex-wrap gap-2 text-[11px] text-slate-600 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-medium">
                    <Clock className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                    {prog.duration}
                  </span>
                  {prog.eligibility && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-medium">
                      <Calendar className="w-3 h-3 text-amber-500" />
                      {prog.eligibility}
                    </span>
                  )}
                </div>

                {/* Highlights */}
                <ul className="space-y-1.5 pt-2 border-t border-slate-200/70 dark:border-slate-800">
                  {prog.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onEnquire(`${title} — ${prog.title}`)}
                className="mt-6 w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
              >
                <span>Enquire / Book Free Demo</span>
                <ArrowRight className="w-4 h-4 text-amber-300" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
