import React, { useRef, useState } from 'react';
import {
  Play,
  Star,
  ChevronLeft,
  ChevronRight,
  Award,
  CheckCircle2,
  X,
  Quote,
} from 'lucide-react';

interface VideoReview {
  id: string;
  studentName: string;
  parentName: string;
  location: string;
  program: string;
  quote: string;
  duration: string;
  initials: string;
}

interface PhotoReview {
  id: string;
  studentName: string;
  scoreBadge: string;
  exam: string;
  location: string;
  review: string;
  initials: string;
}

interface GoogleReview {
  name: string;
  role: string;
  timeAgo: string;
  text: string;
}

const VIDEO_TESTIMONIALS: VideoReview[] = [
  {
    id: 'vid-1',
    studentName: 'Ananya Nair',
    parentName: 'Suresh Nair (Parent)',
    location: 'Kochi, Kerala',
    program: 'CBSE Class 10 Math & Science',
    quote: 'How 1-on-1 SmartBoard sessions lifted Ananya from 71% to 97% in Boards.',
    duration: '01:45',
    initials: 'AN',
  },
  {
    id: 'vid-2',
    studentName: 'Mohammed Rayyan',
    parentName: 'Fathima K. (Parent)',
    location: 'Dubai, UAE',
    program: 'NEET UG Foundation',
    quote: 'Flexible GST evening timings and daily NCERT revision capsules.',
    duration: '02:10',
    initials: 'MR',
  },
  {
    id: 'vid-3',
    studentName: 'Diya Thomas',
    parentName: 'Raju Thomas (Parent)',
    location: 'Trivandrum, Kerala',
    program: 'Genius Kid Phonics & Math',
    quote: 'My 5-year-old reads storybooks independently after 12 weeks!',
    duration: '01:30',
    initials: 'DT',
  },
  {
    id: 'vid-4',
    studentName: 'Rohan Varma',
    parentName: 'Meera Varma (Parent)',
    location: 'Doha, Qatar',
    program: 'Techno Kid Python & AI',
    quote: 'Built his first AI image classifier project in Grade 8 with live mentor support.',
    duration: '02:05',
    initials: 'RV',
  },
];

const PHOTO_TESTIMONIALS: PhotoReview[] = [
  {
    id: 'ph-1',
    studentName: 'Karthik Menon',
    scoreBadge: '98.4% in Class 12 CBSE',
    exam: 'Physics 99/100 • Math 98/100',
    location: 'Thrissur, Kerala',
    review: 'The 365-day recorded SmartBoard replays helped me revise every derivation before pre-boards.',
    initials: 'KM',
  },
  {
    id: 'ph-2',
    studentName: 'Neha Krishnan',
    scoreBadge: '665 / 720 in NEET UG',
    exam: 'Exam Cracker 1-on-1 Batch',
    location: 'Kozhikode, Kerala',
    review: 'Line-by-line NCERT quizzes and error log tracking eliminated silly mistakes completely.',
    initials: 'NK',
  },
  {
    id: 'ph-3',
    studentName: 'Zaid Al-Mansoor',
    scoreBadge: 'A* in IGCSE Physics & Math',
    exam: 'Abroad 1-on-1 Tuition',
    location: 'Riyadh, Saudi Arabia',
    review: 'EduPye matched me with a mentor who knew Cambridge past-paper marking schemes inside out.',
    initials: 'ZM',
  },
  {
    id: 'ph-4',
    studentName: 'Sneha Joseph',
    scoreBadge: 'CA Foundation Cleared (1st Attempt)',
    exam: 'Commerce CA Track',
    location: 'Kottayam, Kerala',
    review: 'Daily Accounts practice and evaluated mock tests gave me rock-solid confidence.',
    initials: 'SJ',
  },
];

const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    name: 'Pradeep Kumar',
    role: 'Parent • Ernakulam',
    timeAgo: '2 weeks ago',
    text: 'Best 1-on-1 online tuition experience for my son in Class 9. The SmartBoard clarity and weekly parent reports are unmatched.',
  },
  {
    name: 'Shabana Riyas',
    role: 'Parent • Abu Dhabi, UAE',
    timeAgo: '1 month ago',
    text: 'We tried 3 platforms before EduPye. The personal attention and Gulf time-zone flexibility made all the difference.',
  },
  {
    name: 'Arjun S. Pillai',
    role: 'Student • JEE Exam Cracker',
    timeAgo: '3 weeks ago',
    text: 'My mentor breaks down tough Calculus & Mechanics problems visually on the SmartBoard. Never felt hesitant to ask doubts.',
  },
];

export const TestimonialsAndReviewsSection: React.FC = () => {
  const videoRowRef = useRef<HTMLDivElement>(null);
  const photoRowRef = useRef<HTMLDivElement>(null);
  const [activeVideo, setActiveVideo] = useState<VideoReview | null>(null);

  const scrollRow = (ref: React.RefObject<HTMLDivElement | null>, dir: 'left' | 'right') => {
    if (!ref.current) return;
    ref.current.scrollBy({ left: dir === 'left' ? -340 : 340, behavior: 'smooth' });
  };

  return (
    <section
      id="testimonials"
      className="py-16 bg-slate-50/80 dark:bg-slate-900/40 border-b border-slate-200/80 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Parent &amp; Student Stories</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
            Trusted by Families in Kerala &amp; Across the Globe
          </h2>
        </div>

        {/* Row 1: Video Testimonials Carousel */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              Video Testimonials
            </h3>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollRow(videoRowRef, 'left')}
                aria-label="Scroll video testimonials left"
                className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRow(videoRowRef, 'right')}
                aria-label="Scroll video testimonials right"
                className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={videoRowRef}
            className="flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide"
          >
            {VIDEO_TESTIMONIALS.map((vid) => (
              <div
                key={vid.id}
                onClick={() => setActiveVideo(vid)}
                className="min-w-[290px] sm:min-w-[330px] max-w-[330px] snap-start rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 overflow-hidden shadow-2xs hover:border-blue-500 transition-all cursor-pointer group shrink-0"
              >
                {/* Video Thumbnail Preview */}
                <div className="relative h-40 bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 p-4 flex flex-col justify-between text-white">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 text-[10px] font-extrabold">
                      {vid.program}
                    </span>
                    <span className="text-[11px] font-mono bg-slate-950/60 px-2 py-0.5 rounded">
                      {vid.duration}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-amber-400 group-hover:scale-110 transition-transform text-slate-950 flex items-center justify-center shadow-lg">
                      <Play className="w-5 h-5 fill-slate-950 ml-0.5" />
                    </div>
                    <div>
                      <div className="text-sm font-extrabold">{vid.studentName}</div>
                      <div className="text-[11px] text-blue-200">{vid.location}</div>
                    </div>
                  </div>
                </div>

                <div className="p-4 space-y-1.5">
                  <p className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                    &ldquo;{vid.quote}&rdquo;
                  </p>
                  <div className="text-[11px] font-bold text-blue-600 dark:text-blue-400">
                    {vid.parentName}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Photo Testimonials & Scorecards Carousel */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              Student Scorecards &amp; Parent Reviews
            </h3>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollRow(photoRowRef, 'left')}
                aria-label="Scroll photo testimonials left"
                className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-500 text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRow(photoRowRef, 'right')}
                aria-label="Scroll photo testimonials right"
                className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-500 text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={photoRowRef}
            className="flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide"
          >
            {PHOTO_TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="min-w-[290px] sm:min-w-[330px] max-w-[330px] snap-start rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-5 flex flex-col justify-between shadow-2xs shrink-0"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-sky-500 text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                      {item.initials}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-extrabold text-slate-950 dark:text-white truncate">
                        {item.studentName}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {item.location}
                      </div>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70">
                    <div className="text-xs font-extrabold text-amber-800 dark:text-amber-300">
                      {item.scoreBadge}
                    </div>
                    <div className="text-[11px] text-amber-700 dark:text-amber-400">
                      {item.exam}
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <Quote className="w-3.5 h-3.5 text-blue-500 inline mr-1" />
                    {item.review}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Google Reviews Strip (Directly below Testimonials) */}
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center font-black text-xl text-blue-600 dark:text-blue-400">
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
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-[10px] font-bold">
                    <CheckCircle2 className="w-3 h-3" /> Verified Google Rating
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Based on 1,240+ verified parent &amp; student Google reviews
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-6">
            {GOOGLE_REVIEWS.map((rev) => (
              <div
                key={rev.name}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 space-y-2"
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
                <div className="pt-1">
                  <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                    {rev.name}
                  </div>
                  <div className="text-[10px] text-slate-500">{rev.role}</div>
                </div>
              </div>
            ))}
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
                <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 uppercase">
                  {activeVideo.program}
                </span>
                <h4 className="text-lg font-extrabold text-slate-950 dark:text-white">
                  {activeVideo.studentName} &mdash; {activeVideo.location}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="rounded-2xl bg-slate-950 text-white p-8 text-center space-y-3 border border-slate-800">
              <div className="w-14 h-14 mx-auto rounded-full bg-amber-400 text-slate-950 flex items-center justify-center">
                <Play className="w-6 h-6 fill-slate-950 ml-0.5" />
              </div>
              <p className="text-sm font-semibold text-blue-100">
                &ldquo;{activeVideo.quote}&rdquo;
              </p>
              <div className="text-xs text-slate-400">
                {activeVideo.parentName} &bull; Duration {activeVideo.duration}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
