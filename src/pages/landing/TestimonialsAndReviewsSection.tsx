import React, { useRef, useState } from 'react';
import {
  Play,
  Star,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  X,
  ArrowRight,
  Quote,
} from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';

interface VideoSpotlightItem {
  id: string;
  name: string;
  subtitle: string;
  program: string;
  outcomeHook: string;
  quote: string;
  duration: string;
  platform: 'youtube' | 'instagram';
  photoUrl: string;
}

interface ParentStoryItem {
  id: string;
  studentName: string;
  gradeAndSubjects: string;
  location: string;
  story: string;
  photoUrl: string;
}

interface GoogleReview {
  name: string;
  role: string;
  timeAgo: string;
  text: string;
  avatarUrl: string;
}

const VIDEO_SPOTLIGHT: VideoSpotlightItem[] = [
  {
    id: 'vid-1',
    name: 'Gayathri Vishal',
    subtitle: 'Parent of Class 4 Student • Kochi',
    program: 'Genius Kid & Primary Math',
    outcomeHook: 'Loves her daily 1-on-1 classes',
    quote: 'My daughter looks forward to every 1-on-1 session. Her reading & math confidence soared!',
    duration: '0:45',
    platform: 'youtube',
    photoUrl: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'vid-2',
    name: 'Shilpa & Rahul',
    subtitle: 'Parents of Grade 7 Student • Dubai',
    program: 'Abroad 1-on-1 CBSE Tuition',
    outcomeHook: 'Topped Dubai CBSE Term 1',
    quote: 'Flexible GST evening batches and zero-lag SmartBoard classes saved our family routine.',
    duration: '1:12',
    platform: 'youtube',
    photoUrl: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'vid-3',
    name: 'Ananya Arun',
    subtitle: 'Parent of Class 10 Topper • Trivandrum',
    program: 'CBSE Board Exam Cracker',
    outcomeHook: 'Maths jumped from 68% to 94%',
    quote: 'From 68% to 94% in Class 10 Math & Science within one academic term on EduPye.',
    duration: '0:58',
    platform: 'youtube',
    photoUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'vid-4',
    name: 'Fathima Riyas',
    subtitle: 'Parent of Grade 5 Student • Doha',
    program: 'Techno Kid Coding & Math',
    outcomeHook: 'Built 1st Python app in Grade 5',
    quote: 'The 1-on-1 mentor patience and weekly parent progress reports are unmatched.',
    duration: '1:05',
    platform: 'instagram',
    photoUrl: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'vid-5',
    name: 'Meera Nair',
    subtitle: 'Parent of NEET Aspirant • Calicut',
    program: 'NEET UG 1-on-1 Mentorship',
    outcomeHook: 'Cleared NEET mock doubts fast',
    quote: 'Line-by-line NCERT drills and recorded SmartBoard replays made revision effortless.',
    duration: '0:52',
    platform: 'youtube',
    photoUrl: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=600&q=80',
  },
];

const PARENT_STORIES: ParentStoryItem[] = [
  {
    id: 'story-1',
    studentName: 'ABHINAV S.',
    gradeAndSubjects: '10th GRADE • Math, Science, Hindi',
    location: 'Ernakulam, Kerala',
    story:
      'Before joining EduPye, Abhinav hesitated to ask doubts in large batches. Within 3 months of 1-on-1 SmartBoard tuition, he started solving quadratic & trigonometry problems independently.',
    photoUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'story-2',
    studentName: 'ALIN MARIYA',
    gradeAndSubjects: '12th GRADE • Accountancy, Economics',
    location: 'Kozhikode, Kerala',
    story:
      "Hi, I'm Alin Mariya, a Class 12 student from Kozhikode. I've been studying with EduPye since 10th grade, and the teachers have always been supportive, clear, and deeply caring.",
    photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'story-3',
    studentName: 'AYISHA SAHADHIYA',
    gradeAndSubjects: '11th GRADE • Physics, Chemistry, Biology',
    location: 'Abu Dhabi, UAE',
    story:
      'Before joining EduPye, I felt stressed trying to balance school hours and NEET prep. My mentor customized my weekly timetable and broke every Physics derivation into clear steps.',
    photoUrl: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=700&q=80',
  },
];

const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    name: 'Pradeep Kumar',
    role: 'Parent • Ernakulam',
    timeAgo: '2 weeks ago',
    text: 'Best 1-on-1 online tuition experience for my son in Class 9. The SmartBoard clarity and weekly parent reports are unmatched.',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80',
  },
  {
    name: 'Shabana Riyas',
    role: 'Parent • Abu Dhabi, UAE',
    timeAgo: '1 month ago',
    text: 'We tried 3 platforms before EduPye. The personal attention and Gulf time-zone flexibility made all the difference.',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
  },
  {
    name: 'Arjun S. Pillai',
    role: 'Student • JEE Exam Cracker',
    timeAgo: '3 weeks ago',
    text: 'My mentor breaks down tough Calculus & Mechanics problems visually on the SmartBoard. Never felt hesitant to ask doubts.',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80',
  },
];

const AvatarImage: React.FC<{ src: string; name: string; className?: string }> = ({
  src,
  name,
  className = 'w-10 h-10',
}) => {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  if (failed) {
    return (
      <div
        className={`${className} rounded-full bg-gradient-to-br from-blue-600 to-sky-500 text-white font-extrabold text-xs flex items-center justify-center shrink-0`}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      onError={() => setFailed(true)}
      className={`${className} rounded-full object-cover border-2 border-white dark:border-slate-800 shadow-sm shrink-0`}
    />
  );
};

export const TestimonialsAndReviewsSection: React.FC = () => {
  const videoCarouselRef = useRef<HTMLDivElement>(null);
  const [activeVideo, setActiveVideo] = useState<VideoSpotlightItem | null>(null);
  const [activeVideoIndex, setActiveVideoIndex] = useState<number>(2);
  const [activeStoryIndex, setActiveStoryIndex] = useState<number>(1);
  const testimonialsCms = useSiteContent('landing_testimonials', {
    items: [] as Array<{ id?: string; name?: string; location?: string; quote?: string; duration?: string }>,
  });
  const spotlightVideos = VIDEO_SPOTLIGHT.map((v, idx) => {
    const ov = testimonialsCms.items?.[idx];
    return ov
      ? {
          ...v,
          name: ov.name || v.name,
          subtitle: ov.location || v.subtitle,
          quote: ov.quote || v.quote,
          duration: ov.duration || v.duration,
        }
      : v;
  });

  const scrollToVideo = (index: number) => {
    const clamped = (index + VIDEO_SPOTLIGHT.length) % VIDEO_SPOTLIGHT.length;
    setActiveVideoIndex(clamped);
    const container = videoCarouselRef.current;
    if (container && container.children[clamped]) {
      (container.children[clamped] as HTMLElement).scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  };

  const prevStoryIndex = (activeStoryIndex - 1 + PARENT_STORIES.length) % PARENT_STORIES.length;
  const nextStoryIndex = (activeStoryIndex + 1) % PARENT_STORIES.length;

  const handleNextStory = () => {
    setActiveStoryIndex((prev) => (prev + 1) % PARENT_STORIES.length);
  };

  const handlePrevStory = () => {
    setActiveStoryIndex((prev) => (prev - 1 + PARENT_STORIES.length) % PARENT_STORIES.length);
  };

  return (
    <section
      id="testimonials"
      className="border-b border-slate-200/80 dark:border-slate-800 scroll-mt-20 overflow-hidden"
    >
      {/* Part 1: Video Spotlight (Authentic Kerala & GCC Parent/Student Reels) */}
      <div className="min-h-fit lg:min-h-screen flex flex-col justify-center py-20 lg:py-28 bg-sky-50/60 dark:bg-slate-900/60 border-b border-slate-200/70 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2.5 max-w-2xl mx-auto">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-blue-600 dark:text-sky-400">
              Video Spotlight
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 dark:text-white tracking-tight">
              Parent &amp; Student Voices{' '}
              <span className="bg-gradient-to-r from-blue-600 via-sky-500 to-orange-500 bg-clip-text text-transparent">
                Talk About EduPye
              </span>
            </h2>
          </div>

          {/* Horizontal Scrollable / 5-Column Responsive Carousel Row */}
          <div
            ref={videoCarouselRef}
            className="flex lg:grid lg:grid-cols-5 gap-5 overflow-x-auto lg:overflow-visible pb-3 lg:pb-0 snap-x snap-mandatory scrollbar-hide items-center"
          >
            {spotlightVideos.map((vid, idx) => {
              const isHighlighted = idx === activeVideoIndex;
              return (
                <div
                  key={vid.id}
                  onClick={() => {
                    setActiveVideoIndex(idx);
                    setActiveVideo(vid);
                  }}
                  className={`min-w-[260px] sm:min-w-[270px] lg:min-w-0 snap-center relative h-[320px] sm:h-[340px] rounded-3xl overflow-hidden cursor-pointer group transition-all duration-300 ${
                    isHighlighted
                      ? 'lg:-translate-y-2 ring-2 ring-blue-500 shadow-2xl'
                      : 'border border-slate-200/90 dark:border-slate-800 shadow-md hover:-translate-y-1'
                  }`}
                >
                  <img
                    src={vid.photoUrl}
                    alt={vid.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Bottom dark gradient scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/10" />

                  {/* Top-left platform badge */}
                  <div className="absolute top-3.5 left-3.5 w-8 h-8 rounded-xl bg-black/55 backdrop-blur-xs border border-white/20 flex items-center justify-center text-white">
                    {vid.platform === 'youtube' ? (
                      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                        <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.2V8.8L15.4 12 10 15.2z" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
                        <rect x="3" y="3" width="18" height="18" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                      </svg>
                    )}
                  </div>

                  {/* Center Play Button + Duration Pill */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                    <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-black/45 backdrop-blur-md border border-white/40 text-white shadow-lg group-hover:scale-105 group-hover:bg-orange-500 group-hover:border-orange-400 transition-all">
                      <Play className="w-4 h-4 fill-white ml-0.5" />
                      <span className="text-[11px] font-extrabold font-mono">{vid.duration}</span>
                    </div>
                  </div>

                  {/* Bottom-left Outcome Hook + Name & City */}
                  <div className="absolute bottom-4 left-4 right-4 text-white space-y-1.5">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-extrabold shadow-xs">
                      &ldquo;{vid.outcomeHook}&rdquo;
                    </span>
                    <div>
                      <div className="text-sm font-extrabold leading-tight">{vid.name}</div>
                      <div className="text-[11px] text-slate-200/90 mt-0.5 line-clamp-1">
                        {vid.subtitle}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Carousel Navigation Arrows + Slide Indicator Dots */}
          <div className="flex items-center justify-center gap-4 pt-1">
            <button
              type="button"
              onClick={() => scrollToVideo(activeVideoIndex - 1)}
              aria-label="Previous video testimonial"
              className="p-2.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 text-slate-700 dark:text-slate-200 shadow-2xs cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {VIDEO_SPOTLIGHT.map((vid, idx) => (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => scrollToVideo(idx)}
                  aria-label={`Select video ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeVideoIndex
                      ? 'w-7 bg-blue-600 dark:bg-amber-400'
                      : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-blue-400'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollToVideo(activeVideoIndex + 1)}
              aria-label="Next video testimonial"
              className="p-2.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 text-slate-700 dark:text-slate-200 shadow-2xs cursor-pointer transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Part 2: "What the Parents Have To Say" Stacked 3-Card Showcase (Inspired by Reference 2) */}
      <div className="min-h-fit lg:min-h-screen flex flex-col justify-center py-20 lg:py-28 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & "View All ->" CTA */}
            <div className="lg:col-span-4 space-y-5">
              <div className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-blue-600 dark:text-sky-400">
                Testimonials
              </div>

              <div className="space-y-2">
                <h2 className="text-3xl sm:text-4xl font-black text-slate-950 dark:text-white tracking-tight leading-[1.15]">
                  What the Parents
                  <br />
                  Have To Say
                </h2>
                {/* Playful curved underline */}
                <svg viewBox="0 0 180 14" className="w-36 h-3" aria-hidden="true">
                  <path
                    d="M3 10 Q 90 1, 177 8"
                    fill="none"
                    stroke="url(#edupyeStroke)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="edupyeStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#2563EB" />
                      <stop offset="100%" stopColor="#F97316" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                At the heart of every child&apos;s growth is the support and trust of their parents. We take immense pride in hearing from families who have experienced the positive impact of EduPye.
              </p>

              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleNextStory}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-600/20 transition-all cursor-pointer"
                >
                  <span>Next Story</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handlePrevStory}
                  aria-label="Previous parent story"
                  className="p-3 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNextStory}
                  aria-label="Next parent story"
                  className="p-3 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right: Overlapping 3-Card Parent Story Carousel */}
            <div className="lg:col-span-8 relative flex items-center justify-center py-4">
              <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-4 w-full">
                {/* Left Background Card */}
                <div
                  onClick={() => setActiveStoryIndex(prevStoryIndex)}
                  className="hidden md:block md:col-span-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-3 shadow-md opacity-65 scale-95 hover:opacity-90 transition-all cursor-pointer"
                >
                  <div className="relative h-32 rounded-xl overflow-hidden">
                    <img
                      src={PARENT_STORIES[prevStoryIndex].photoUrl}
                      alt={PARENT_STORIES[prevStoryIndex].studentName}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute bottom-2 left-2.5 text-white text-[10px] font-extrabold">
                      {PARENT_STORIES[prevStoryIndex].studentName}
                    </div>
                  </div>
                  <p className="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400 line-clamp-4 leading-relaxed">
                    {PARENT_STORIES[prevStoryIndex].story}
                  </p>
                </div>

                {/* Center Foreground Highlighted Card */}
                <div className="md:col-span-6 relative z-20 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-2xl">
                  <div className="relative h-52 rounded-2xl overflow-hidden">
                    <img
                      src={PARENT_STORIES[activeStoryIndex].photoUrl}
                      alt={PARENT_STORIES[activeStoryIndex].studentName}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-14 text-white">
                      <div className="text-base font-black tracking-wide">
                        {PARENT_STORIES[activeStoryIndex].studentName}
                      </div>
                      <div className="text-[11px] font-semibold text-sky-200 mt-0.5">
                        {PARENT_STORIES[activeStoryIndex].gradeAndSubjects}
                      </div>
                    </div>
                    {/* Overlapping Quote Badge */}
                    <div className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-gradient-to-r from-blue-600 to-orange-500 text-white flex items-center justify-center shadow-lg">
                      <Quote className="w-4 h-4 fill-white" />
                    </div>
                  </div>

                  <div className="pt-4 space-y-3">
                    <div className="text-[11px] font-bold text-blue-600 dark:text-sky-400">
                      {PARENT_STORIES[activeStoryIndex].location}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {PARENT_STORIES[activeStoryIndex].story}
                    </p>
                    <div className="flex items-center gap-1 pt-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Background Card */}
                <div
                  onClick={() => setActiveStoryIndex(nextStoryIndex)}
                  className="hidden md:block md:col-span-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-3 shadow-md opacity-65 scale-95 hover:opacity-90 transition-all cursor-pointer"
                >
                  <div className="relative h-32 rounded-xl overflow-hidden">
                    <img
                      src={PARENT_STORIES[nextStoryIndex].photoUrl}
                      alt={PARENT_STORIES[nextStoryIndex].studentName}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute bottom-2 left-2.5 text-white text-[10px] font-extrabold">
                      {PARENT_STORIES[nextStoryIndex].studentName}
                    </div>
                  </div>
                  <p className="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400 line-clamp-4 leading-relaxed">
                    {PARENT_STORIES[nextStoryIndex].story}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Part 3: Verified Google Reviews Strip */}
          <div className="rounded-3xl bg-slate-50/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-950 border border-sky-200 dark:border-blue-800 flex items-center justify-center font-black text-xl text-blue-600 dark:text-sky-400 shadow-2xs">
                  G
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-black text-slate-950 dark:text-white">4.9</span>
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-100 dark:bg-blue-950 text-blue-700 dark:text-sky-300 text-[10px] font-bold">
                      <CheckCircle2 className="w-3 h-3" /> Verified Google Rating
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Based on 1,240+ verified parent &amp; student Google reviews
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
              {GOOGLE_REVIEWS.map((rev) => (
                <div
                  key={rev.name}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] text-slate-400">{rev.timeAgo}</span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                  <div className="pt-1 flex items-center gap-2.5">
                    <AvatarImage src={rev.avatarUrl} name={rev.name} className="w-8 h-8" />
                    <div>
                      <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                        {rev.name}
                      </div>
                      <div className="text-[10px] text-slate-500">{rev.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Video Testimonial Preview Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-orange-600 dark:text-amber-400 uppercase">
                  {activeVideo.program}
                </span>
                <h4 className="text-lg font-extrabold text-slate-950 dark:text-white">
                  {activeVideo.name}
                </h4>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {activeVideo.subtitle}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="rounded-2xl bg-[#090D16] text-white p-8 text-center space-y-3 border border-slate-800">
              <div className="w-14 h-14 mx-auto rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 flex items-center justify-center">
                <Play className="w-6 h-6 fill-slate-950 ml-0.5" />
              </div>
              <p className="text-sm font-semibold text-sky-100">
                &ldquo;{activeVideo.quote}&rdquo;
              </p>
              <div className="text-xs text-slate-400">Duration {activeVideo.duration}</div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
