import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  ClipboardList,
  FileText,
  FlaskConical,
  GitMerge,
  Kanban,
  Layers,
  Microscope,
  Presentation,
  Search,
  Sparkles,
  Users,
  Video,
  X,
  ZoomIn,
} from 'lucide-react';
import { LandingNavbar } from '../landing/LandingNavbar';
import { FinalCtaAndFooter } from '../landing/FinalCtaAndFooter';
import { DemoModal } from '../landing/DemoModal';
import { useSiteContent, resolveCmsAssetUrl } from '../../context/SiteContentContext';

export type ShowcaseVariant = 'lms' | 'institutions' | 'research';

interface CapabilityItem {
  title: string;
  routeHint: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface WorkflowStep {
  step: string;
  role: string;
  title: string;
  description: string;
}

interface ShowcaseConfig {
  id: ShowcaseVariant;
  badge: string;
  title: string;
  highlight: string;
  subtitle: string;
  screenshotPath: string;
  screenshotAlt: string;
  browserUrl: string;
  demoProgram: string;
  ctaPrimaryLabel: string;
  ctaPrimaryLink: string;
  capabilities: CapabilityItem[];
  workflowTitle: string;
  workflowSubtitle: string;
  workflowSteps: WorkflowStep[];
  fallbackPreview: {
    sidebarTitle: string;
    sidebarItems: string[];
    headerTitle: string;
    metrics: { label: string; value: string; accent: string }[];
    cards: { title: string; tag: string; detail: string }[];
  };
}

const SHOWCASE_CONFIGS: Record<ShowcaseVariant, ShowcaseConfig> = {
  lms: {
    id: 'lms',
    badge: 'EduPye Smart LMS & Tuition Mode',
    title: 'Interactive Learning Studio &',
    highlight: 'Dual-Dock SmartBoard',
    subtitle:
      'Built directly around our Student & Teacher workspaces—uniting WebRTC live classes, Tuition Mode, Exam Cracker drills, Study Analytics, Notebooks, and 3D STEM simulations in one connected portal.',
    screenshotPath: '/images/showcase/lms-preview.jpg',
    screenshotAlt: 'EduPye Smart LMS & Dual-Dock Classroom interface',
    browserUrl: 'https://app.edupye.com/student/dashboard',
    demoProgram: 'EduPye Smart LMS & Live Classroom',
    ctaPrimaryLabel: 'Get Started Free',
    ctaPrimaryLink: '/signup',
    capabilities: [
      {
        title: 'Live Classes & Dual-Dock SmartBoard',
        routeHint: '/student/live-classes • /tuition-mode',
        description:
          'Native WebRTC audio/video classrooms paired with a real-time synchronized SmartBoard, screen sharing, and dedicated 1-on-1 or micro-batch Tuition Mode.',
        icon: Presentation,
      },
      {
        title: 'Study Time & Quiz Analytics',
        routeHint: '/student/dashboard',
        description:
          'Tracks weekly study minutes across practice, reading, video, and note-taking alongside quiz averages, daily streaks, and upcoming homework.',
        icon: Video,
      },
      {
        title: 'Exam Cracker & Timed Tests',
        routeHint: '/student/exam-cracker • /student/tests',
        description:
          'Structured board & competitive exam practice tracks, question drills, and timed assessments with instant scorecards and revision insights.',
        icon: ClipboardList,
      },
      {
        title: 'Library, Notebook & Lecture Recorder',
        routeHint: '/student/library • /student/notebook • /student/record',
        description:
          'Centralized course materials, personal digital notebooks, lecture recording studio, and organized Bookshelf folders accessible anytime.',
        icon: BookOpen,
      },
      {
        title: '3D STEM Lab & Guided Projects',
        routeHint: '/student/3d-lab • /student/projects',
        description:
          'Interactive 3D science and engineering visualizers alongside structured project workspaces for hands-on concept mastery.',
        icon: Layers,
      },
      {
        title: 'Homework & Calendar Sync',
        routeHint: '/student/homework • /student/calendar',
        description:
          'Unified assignment submission tracker and live class timetable so students never miss an upcoming session or deadline.',
        icon: Calendar,
      },
    ],
    workflowTitle: 'How It Works in Practice',
    workflowSubtitle: 'A connected daily flow from live class instruction to measurable exam readiness.',
    workflowSteps: [
      {
        step: '01',
        role: 'Student & Tutor',
        title: 'Join Live Class or 1-on-1 Tuition Mode',
        description:
          'Launch NativeLiveClassroom directly from Live Classes or Tuition Mode with synchronized SmartBoard drawing, screen share, and instant doubt resolution.',
      },
      {
        step: '02',
        role: 'Student Workspace',
        title: 'Review Recordings, Notes & 3D Labs',
        description:
          'Revisit recorded classes in the Bookshelf, organize study notes in Notebook, and explore tough STEM concepts in the 3D Lab.',
      },
      {
        step: '03',
        role: 'Assessment Loop',
        title: 'Complete Homework & Exam Cracker Drills',
        description:
          'Submit assigned homework, take timed tests in Exam Cracker, and monitor weekly study minutes and quiz accuracy on the Dashboard.',
      },
    ],
    fallbackPreview: {
      sidebarTitle: 'Student LMS',
      sidebarItems: [
        'Home Dashboard',
        'Live Classes',
        'Tuition Mode',
        'Exam Cracker',
        'Notebook & Library',
        '3D Lab & Projects',
      ],
      headerTitle: 'Your Dashboard — Study Activity & Live Sessions',
      metrics: [
        { label: 'Weekly Study Time', value: '14h 20m', accent: 'text-sky-600' },
        { label: 'Quiz Average', value: '91%', accent: 'text-amber-600' },
        { label: 'Active Streak', value: '18 Days', accent: 'text-blue-600' },
      ],
      cards: [
        {
          title: 'Grade 10 Physics — Dual-Dock SmartBoard',
          tag: 'Live in Tuition Mode',
          detail: 'WebRTC 1-on-1 session with synchronized whiteboard & screen share.',
        },
        {
          title: 'Exam Cracker — Quadratic Equations Mock',
          tag: 'Timed Practice',
          detail: '25 questions completed • Instant solution breakdown saved to Notebook.',
        },
      ],
    },
  },
  institutions: {
    id: 'institutions',
    badge: 'EduPye Campus & School ERP Suite',
    title: 'Unified Campus Portal for',
    highlight: 'Schools, Colleges & Academies',
    subtitle:
      'Power your entire institution from one role-based command center—managing school and college portals, departments, faculty/trainer rosters, corporate programs, and embedded live classrooms.',
    screenshotPath: '/images/showcase/institutions-preview.png',
    screenshotAlt: 'EduPye Campus & School ERP Suite dashboard',
    browserUrl: 'https://app.edupye.com/institution/portal/dashboard',
    demoProgram: 'EduPye Institutions & Campus ERP',
    ctaPrimaryLabel: 'Create Institution Portal',
    ctaPrimaryLink: '/signup?role=institution',
    capabilities: [
      {
        title: 'Multi-Role Institution Portal',
        routeHint: '/institution/portal/dashboard',
        description:
          'Dedicated role permissions for Institution Admins, Sub-Admins, Trainers/Faculty, and Trainees/Students with real-time operational metrics.',
        icon: Building2,
      },
      {
        title: 'School & College ERP Containers',
        routeHint: '/institution/school • /institution/college',
        description:
          'Tailored academic structures for K-12 schools and higher-education colleges—organizing classes, sections, and academic terms cleanly.',
        icon: Layers,
      },
      {
        title: 'Departments & Program Management',
        routeHint: '/institution/portal/departments • /institution/portal/programs',
        description:
          'Create academic departments, assign department leads, and run structured learning or corporate training programs across cohorts.',
        icon: ClipboardList,
      },
      {
        title: 'Member Directory & Code-Based Joining',
        routeHint: '/institution/portal/members • /institution/join',
        description:
          'Onboard faculty and students in seconds via institutional join codes and manage active memberships from a central directory.',
        icon: Users,
      },
      {
        title: 'Embedded Teaching Workspace',
        routeHint: '/embed/workspace',
        description:
          'Launch EduPye’s live classroom, assignments, and course delivery directly inside your institution’s portal with zero external tools.',
        icon: Presentation,
      },
    ],
    workflowTitle: 'How It Works in Practice',
    workflowSubtitle: 'From institution setup to live campus-wide classroom delivery in three steps.',
    workflowSteps: [
      {
        step: '01',
        role: 'Institution Admin',
        title: 'Configure School, College or Corporate Portal',
        description:
          'Spin up your institution workspace, structure departments and programs, and generate secure onboarding links or join codes.',
      },
      {
        step: '02',
        role: 'Faculty & Trainers',
        title: 'Invite Cohorts & Launch Embedded Classes',
        description:
          'Faculty and trainers manage batch rosters, share course materials, and host live interactive SmartBoard classes inside the institution workspace.',
      },
      {
        step: '03',
        role: 'Leadership Oversight',
        title: 'Track Participation & Campus Metrics',
        description:
          'Monitor active members, department progress, and completion metrics from the unified Campus Dashboard.',
      },
    ],
    fallbackPreview: {
      sidebarTitle: 'Campus ERP',
      sidebarItems: [
        'Institution Dashboard',
        'School & College Portals',
        'Departments',
        'Member Directory',
        'Training Programs',
        'Embedded Workspace',
      ],
      headerTitle: 'Institution Command Center — Active Cohorts & Metrics',
      metrics: [
        { label: 'Active Members', value: '1,240', accent: 'text-sky-600' },
        { label: 'Departments', value: '14', accent: 'text-blue-600' },
        { label: 'Live Programs', value: '32', accent: 'text-amber-600' },
      ],
      cards: [
        {
          title: 'School & College Portal — Science & Commerce',
          tag: 'Admin & Sub-Admin',
          detail: 'Role-scoped access across faculty, trainers, and enrolled student batches.',
        },
        {
          title: 'Member Onboarding & Code Invite Active',
          tag: 'Instant Provisioning',
          detail: 'Students and staff join designated departments directly via /institution/join.',
        },
      ],
    },
  },
  research: {
    id: 'research',
    badge: 'EduPye Academic Research Studio',
    title: 'Literature Discovery, Synthesis &',
    highlight: 'Collaborative Writing',
    subtitle:
      'Purpose-built for scholars, faculty, and research teams—combining AI literature search, multi-paper synthesis, structured paper writing, citation management, and Kanban milestone tracking.',
    screenshotPath: '/images/showcase/research-preview.jpg',
    screenshotAlt: 'EduPye Academic Research Studio interface',
    browserUrl: 'https://app.edupye.com/research',
    demoProgram: 'EduPye Research & Assessment Studio',
    ctaPrimaryLabel: 'Launch Research Studio',
    ctaPrimaryLink: '/signup?role=researcher',
    capabilities: [
      {
        title: 'Literature Search & AI Research Q&A',
        routeHint: '/research/discover • /research/ask',
        description:
          'Discover relevant academic papers quickly and interrogate dense literature with AI-assisted research queries grounded in your library.',
        icon: Search,
      },
      {
        title: 'Paper Analyses & Multi-Paper Synthesize',
        routeHint: '/research/analyses • /research/synthesize',
        description:
          'Select multiple papers to run structured comparative analyses, extract key findings, and synthesize cross-study insights.',
        icon: GitMerge,
      },
      {
        title: 'Manuscript Writer, Notebook & Citations',
        routeHint: '/research/write • /research/notebook',
        description:
          'Draft academic manuscripts in a distraction-free editor backed by organized research notebooks, PDF uploads, and citation workflows.',
        icon: FileText,
      },
      {
        title: 'Kanban Board & Task Management',
        routeHint: '/research/kanban • /research/task-mgmt',
        description:
          'Track project tasks across stages with live task summary counts, overdue alerts, and active research project switching.',
        icon: Kanban,
      },
      {
        title: 'Milestones Calendar & Team Collaboration',
        routeHint: '/research/calendar • /research/collaboration',
        description:
          'Coordinate co-authors, manage shared project folders, and stay ahead of submission milestones with today and upcoming views.',
        icon: Calendar,
      },
    ],
    workflowTitle: 'How It Works in Practice',
    workflowSubtitle: 'Move seamlessly from literature discovery to publication-ready drafts.',
    workflowSteps: [
      {
        step: '01',
        role: 'Discover & Collect',
        title: 'Search Literature & Build Your Project Library',
        description:
          'Run targeted searches in Discover, upload reference PDFs, and organize sources inside your active Research Project folder.',
      },
      {
        step: '02',
        role: 'Analyze & Synthesize',
        title: 'Compare Papers & Query Findings with AI',
        description:
          'Select papers in Analyses & Synthesize to surface methodologies, gaps, and evidence tables without manual spreadsheet juggling.',
      },
      {
        step: '03',
        role: 'Write & Ship',
        title: 'Draft Manuscripts & Track Kanban Milestones',
        description:
          'Collaborate with co-researchers in Write, track deliverables on the Kanban board, and hit every calendar deadline.',
      },
    ],
    fallbackPreview: {
      sidebarTitle: 'Research Studio',
      sidebarItems: [
        'Research Home',
        'Search & AI Research',
        'Analyses & Synthesize',
        'Manuscript Writer',
        'Collaboration & Library',
        'Kanban & Calendar',
      ],
      headerTitle: 'Active Project — Literature Synthesis & Milestones',
      metrics: [
        { label: 'Indexed Papers', value: '86', accent: 'text-sky-600' },
        { label: 'Active Tasks', value: '14', accent: 'text-blue-600' },
        { label: 'Next Milestone', value: '3 Days', accent: 'text-amber-600' },
      ],
      cards: [
        {
          title: 'Multi-Paper Synthesis — Adaptive Tutoring Outcomes',
          tag: 'Synthesize Workspace',
          detail: 'Comparative matrix generated across 12 selected peer-reviewed papers.',
        },
        {
          title: 'Kanban & Milestone Tracker',
          tag: 'On Schedule',
          detail: 'Literature review complete • Draft methodology in collaborative review.',
        },
      ],
    },
  },
};

export const PlatformShowcasePage: React.FC<{ variant: ShowcaseVariant }> = ({ variant }) => {
  const baseConfig = SHOWCASE_CONFIGS[variant];
  const cmsOverride = useSiteContent(`showcase_${variant}`, {
    badge: baseConfig.badge,
    title: baseConfig.title,
    highlight: baseConfig.highlight,
    subtitle: baseConfig.subtitle,
    screenshotPath: baseConfig.screenshotPath,
  });
  const config = {
    ...baseConfig,
    badge: cmsOverride.badge || baseConfig.badge,
    title: cmsOverride.title || baseConfig.title,
    highlight: cmsOverride.highlight || baseConfig.highlight,
    subtitle: cmsOverride.subtitle || baseConfig.subtitle,
    screenshotPath: resolveCmsAssetUrl(cmsOverride.screenshotPath) || baseConfig.screenshotPath,
  };
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    setImgError(false);
    setIsLightboxOpen(false);
    window.scrollTo(0, 0);
  }, [variant]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen]);

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-[#090D16] dark:text-slate-100">
      <LandingNavbar onOpenDemo={() => setDemoModalOpen(true)} />

      <main>
        {/* Compact Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-sky-50/90 via-white to-white pb-12 pt-12 dark:from-[#0B1426] dark:via-[#090D16] dark:to-[#090D16] sm:pt-16">
          <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[780px] -translate-x-1/2 rounded-full bg-sky-200/35 blur-3xl dark:bg-sky-900/20" />
          <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-700 dark:border-sky-800/60 dark:bg-sky-950/50 dark:text-sky-300">
              {variant === 'lms' && <Sparkles className="h-3.5 w-3.5 text-amber-500" />}
              {variant === 'institutions' && <Building2 className="h-3.5 w-3.5 text-amber-500" />}
              {variant === 'research' && <Microscope className="h-3.5 w-3.5 text-amber-500" />}
              {config.badge}
            </span>

            <h1 className="mx-auto mt-5 max-w-4xl text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              {config.title}{' '}
              <span className="bg-gradient-to-r from-sky-600 via-blue-600 to-amber-500 bg-clip-text text-transparent">
                {config.highlight}
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {config.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                to={config.ctaPrimaryLink}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition-all hover:brightness-105"
              >
                {config.ctaPrimaryLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => setDemoModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-800 shadow-sm transition-all hover:border-sky-300 hover:bg-sky-50/50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-700"
              >
                Book Free Demo
              </button>
            </div>
          </div>
        </section>

        {/* Framed Product Screenshot Showcase */}
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/50">
            {/* Desktop Browser Frame Top Bar */}
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100/90 px-4 py-3 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-400" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>
              <div className="mx-4 flex-1 max-w-md truncate rounded-md border border-slate-200 bg-white px-3 py-1 text-center text-xs font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                {config.browserUrl}
              </div>
              {!imgError ? (
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition-colors hover:border-sky-300 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-600"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                  Inspect UI
                </button>
              ) : (
                <div className="w-14" />
              )}
            </div>

            {/* Screenshot Image with Automatic Rich UI Fallback */}
            {!imgError ? (
              <div
                className="group relative cursor-zoom-in bg-slate-50 dark:bg-slate-950"
                onClick={() => setIsLightboxOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setIsLightboxOpen(true);
                  }
                }}
                aria-label={`Inspect ${config.screenshotAlt} full screen`}
              >
                <img
                  src={config.screenshotPath}
                  alt={config.screenshotAlt}
                  onError={() => setImgError(true)}
                  className="aspect-[16/10] w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900/85 px-4 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur">
                    <ZoomIn className="h-3.5 w-3.5 text-amber-400" />
                    Click to zoom screenshot
                  </span>
                </div>
              </div>
            ) : (
              <div className="grid min-h-[420px] grid-cols-1 bg-slate-50 dark:bg-slate-950 md:grid-cols-12">
                {/* Mock Left Sidebar */}
                <aside className="border-b border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 md:col-span-3 md:border-b-0 md:border-r">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-sky-700 dark:text-sky-400">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                    {config.fallbackPreview.sidebarTitle}
                  </div>
                  <div className="mt-5 space-y-2">
                    {config.fallbackPreview.sidebarItems.map((item, idx) => (
                      <div
                        key={item}
                        className={`rounded-lg px-3 py-2 text-xs font-semibold ${
                          idx === 0
                            ? 'bg-sky-50 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </aside>

                {/* Mock Main Canvas */}
                <div className="p-6 md:col-span-9">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4 dark:border-slate-800">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {config.fallbackPreview.headerTitle}
                    </h3>
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
                      Workspace Preview
                    </span>
                  </div>

                  {/* KPI Row */}
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {config.fallbackPreview.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                      >
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {metric.label}
                        </p>
                        <p className={`mt-1 text-2xl font-extrabold ${metric.accent}`}>
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Feature Cards */}
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {config.fallbackPreview.cards.map((card) => (
                      <div
                        key={card.title}
                        className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                      >
                        <span className="inline-block rounded-md bg-sky-50 px-2.5 py-0.5 text-[11px] font-bold text-sky-700 dark:bg-sky-900/40 dark:text-sky-300">
                          {card.tag}
                        </span>
                        <h4 className="mt-2.5 text-sm font-bold text-slate-900 dark:text-white">
                          {card.title}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {card.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Core Capabilities Grid */}
        <section className="border-t border-slate-100 bg-slate-50/70 py-16 dark:border-slate-800/80 dark:bg-slate-900/40">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                Built-In Modules
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
                Core Capabilities Inside EduPye
              </h2>
              <p className="mx-auto mt-2.5 max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">
                Every module below runs natively inside your EduPye account—no third-party plugins or fragmented tools required.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {config.capabilities.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.title}
                    className="flex flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                        {cap.routeHint}
                      </span>
                    </div>
                    <h3 className="mt-4 flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
                      {cap.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {cap.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Role-Specific Workflow Summary ("How It Works in Practice") */}
        <section className="py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-[#0F172A] to-sky-950 p-8 text-white shadow-xl sm:p-12 dark:border-slate-800">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
                  <FlaskConical className="h-3.5 w-3.5" />
                  Role-Based Workflow
                </span>
                <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                  {config.workflowTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {config.workflowSubtitle}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                {config.workflowSteps.map((wf) => (
                  <div
                    key={wf.step}
                    className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-black text-amber-400">{wf.step}</span>
                      <span className="rounded-full bg-sky-500/20 px-2.5 py-0.5 text-[11px] font-bold text-sky-300">
                        {wf.role}
                      </span>
                    </div>
                    <h3 className="mt-4 flex items-center gap-2 text-base font-bold text-white">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
                      {wf.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {wf.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-7">
                <p className="text-sm text-slate-300">
                  Ready to explore this workspace live with our team or start right away?
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to={config.ctaPrimaryLink}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition-all hover:brightness-105"
                  >
                    {config.ctaPrimaryLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setDemoModalOpen(true)}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-white/20"
                  >
                    Book Free Demo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Lightbox Modal for Full-Screen Screenshot Inspection */}
      {isLightboxOpen && !imgError && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
          onClick={() => setIsLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={config.screenshotAlt}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
              <span className="text-xs font-semibold text-slate-300">{config.screenshotAlt}</span>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                aria-label="Close preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="max-h-[calc(92vh-52px)] overflow-auto bg-slate-950">
              <img
                src={config.screenshotPath}
                alt={config.screenshotAlt}
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}

      <FinalCtaAndFooter onOpenDemo={() => setDemoModalOpen(true)} />
      <DemoModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        defaultProgram={config.demoProgram}
      />
    </div>
  );
};

export default PlatformShowcasePage;
