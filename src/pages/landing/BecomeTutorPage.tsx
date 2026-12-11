import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Clock,
  Video,
  DollarSign,
  Award,
  ArrowRight,
  Phone,
  BookOpen,
  AlertCircle,
} from 'lucide-react';
import { tuitionService } from '../../services/tuitionService';
import { LandingNavbar } from './LandingNavbar';
import { FinalCtaAndFooter } from './FinalCtaAndFooter';
import { DemoModal } from './DemoModal';
import { useSiteContent } from '../../context/SiteContentContext';

const POPULAR_SUBJECTS = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Computer Science',
  'English',
  'Economics',
  'Accountancy',
  'History',
  'General Science',
];

const GRADE_LEVELS = [
  'Class 6 - 8 (Middle)',
  'Class 9 - 10 (Secondary)',
  'Class 11 - 12 (Higher Secondary)',
  'JEE / NEET Competitive',
  'Undergraduate / College',
];

const COUNTRY_CODES = [
  { code: '+91', country: 'India' },
  { code: '+1', country: 'USA/Canada' },
  { code: '+44', country: 'UK' },
  { code: '+971', country: 'UAE' },
  { code: '+65', country: 'Singapore' },
  { code: '+61', country: 'Australia' },
];

const ONBOARDING_STEPS = [
  {
    num: '1',
    title: 'Submit Application',
    desc: 'Share your subjects, qualifications & contact details in 2 minutes.',
  },
  {
    num: '2',
    title: 'Complete Profile & Demo Check',
    desc: 'Our academic panel reviews your demo & schedules a short walkthrough.',
  },
  {
    num: '3',
    title: 'Get Verified TCH Code & Start Teaching',
    desc: 'Receive your permanent TCH-XXXXXX badge and launch 1-on-1 batches.',
  },
];

export default function BecomeTutorPage() {
  // Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [qualification, setQualification] = useState('');
  const [experienceYears, setExperienceYears] = useState('2');
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(['Mathematics']);
  const [selectedGrades, setSelectedGrades] = useState<string[]>(['Class 11 - 12 (Higher Secondary)']);
  const [customSubject, setCustomSubject] = useState('');
  const [bio, setBio] = useState('');
  const [demoLink, setDemoLink] = useState('');

  // UI State
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const tutorCms = useSiteContent('be_our_tutor', {
    headline: 'Be Our Tutor.',
    highlight: 'Teach Smart, Earn Transparently.',
    subtitle:
      'Deliver interactive 1:1 and small-group live sessions using our built-in WebRTC SmartBoard classroom, automatic attendance tracking, and guaranteed bi-weekly payouts.',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submissionSuccess, setSubmissionSuccess] = useState<boolean>(false);
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    phone: string;
    interviewStatus: string;
  } | null>(null);

  const toggleSubject = (sub: string) => {
    setSelectedSubjects((prev) =>
      prev.includes(sub) ? prev.filter((s) => s !== sub) : [...prev, sub]
    );
  };

  const handleAddCustomSubject = (e: React.KeyboardEvent | React.MouseEvent) => {
    if ('key' in e && e.key !== 'Enter') return;
    e.preventDefault();
    const clean = customSubject.trim();
    if (clean && !selectedSubjects.includes(clean)) {
      setSelectedSubjects((prev) => [...prev, clean]);
      setCustomSubject('');
    }
  };

  const toggleGrade = (grade: string) => {
    setSelectedGrades((prev) =>
      prev.includes(grade) ? prev.filter((g) => g !== grade) : [...prev, grade]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const cleanName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhoneDigits = phoneNumber.trim().replace(/\D/g, '');
    const cleanPhone = `${countryCode} ${cleanPhoneDigits}`;

    if (!cleanName) {
      setErrorMessage('Please enter your full legal name.');
      return;
    }
    if (!cleanEmail || !cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!cleanPhoneDigits || cleanPhoneDigits.length < 8) {
      setErrorMessage('Please provide a valid active phone number for interview scheduling.');
      return;
    }
    if (!password || password.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      return;
    }
    if (selectedSubjects.length === 0) {
      setErrorMessage('Please select at least one teaching subject.');
      return;
    }

    try {
      setIsLoading(true);
      const res = await tuitionService.applyForTutor({
        fullName: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        password,
        qualification: qualification.trim(),
        subjects: selectedSubjects,
        grades: selectedGrades,
        experienceYears: Number(experienceYears) || 0,
        bio: bio.trim(),
        demoLink: demoLink.trim(),
      });

      if (res && res.success) {
        setSubmittedData({
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          interviewStatus: 'pending_interview',
        });
        setSubmissionSuccess(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setErrorMessage(res?.message || 'Failed to submit application. Please check your details.');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Network error submitting application. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-colors';

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-slate-50 dark:from-[#090D16] dark:via-[#0F172A] dark:to-[#090D16] text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white transition-colors">
      {/* Shared Public Header & Theme Toggle */}
      <LandingNavbar onOpenDemo={() => setIsDemoOpen(true)} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {submissionSuccess && submittedData ? (
          /* ==========================================
             POST-SUBMISSION CONFIRMATION SCREEN
             ========================================== */
          <div className="max-w-2xl mx-auto">
            <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-6">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20">
                Application Received
              </span>

              <h1 className="mt-4 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Welcome to EduPye, {submittedData.name}!
              </h1>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto">
                Your tuition tutor profile has been recorded in our centralized registry. Our academic panel is reviewing your qualifications.
              </p>

              {/* Applicant Card */}
              <div className="mt-8 p-6 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-left space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Applicant Dossier
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-500 dark:text-slate-400">Full Name:</span>
                    <div className="font-semibold text-slate-900 dark:text-white mt-0.5">{submittedData.name}</div>
                  </div>
                  <div>
                    <span className="text-slate-500 dark:text-slate-400">Email:</span>
                    <div className="font-semibold text-slate-900 dark:text-white mt-0.5">{submittedData.email}</div>
                  </div>
                  <div>
                    <span className="text-slate-500 dark:text-slate-400">Phone for Interview:</span>
                    <div className="font-semibold text-blue-600 dark:text-sky-400 mt-0.5 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5" />
                      {submittedData.phone}
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-500 dark:text-slate-400">Interview Status:</span>
                    <div className="mt-0.5">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 dark:bg-amber-500/10 text-amber-800 dark:text-amber-400 border border-amber-200 dark:border-amber-500/20">
                        <Clock className="w-3 h-3" />
                        Under Review / Interview Pending
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Next Steps Roadmap */}
              <div className="mt-8 text-left space-y-4">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  What Happens Next?
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
                    <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      1
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">Academic Screening (24h)</div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                        Our subject coordinators review your subjects, demo link, and past teaching track record.
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
                    <div className="w-6 h-6 rounded-full bg-violet-100 dark:bg-purple-500/20 text-violet-700 dark:text-purple-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      2
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">Interactive Video Interview</div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                        You will receive an interview slot via WhatsApp/Phone and email for a 15-minute live platform walkthrough.
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      3
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">Permanent TCH-XXXXXX Code &amp; Program Launch</div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                        Upon interview verification, your permanent Teacher Code will be activated to access live classrooms and start teaching batches.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  to="/"
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-white transition-colors"
                >
                  Return to Home
                </Link>
                <Link
                  to="/login"
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-xs font-bold text-white transition-colors shadow-sm"
                >
                  Sign In to Your Teacher Account
                </Link>
              </div>
            </div>
          </div>
        ) : (
          /* ==========================================
             RECRUITMENT HERO + APPLICATION FORM
             ========================================== */
          <div className="space-y-14">
            {/* Hero Header */}
            <div className="text-center max-w-3xl mx-auto space-y-5">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-sky-300 border border-blue-200 dark:border-blue-800">
                <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                <span>Join the EduPye Tuition Faculty</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                {tutorCms.headline} <br />
                <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                  {tutorCms.highlight}
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                {tutorCms.subtitle}
              </p>
              <div className="pt-1">
                <a
                  href="#application-form"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-extrabold text-sm transition-all shadow-md shadow-orange-500/20"
                >
                  <span>Apply Now as a Tutor</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Clean, Modern 4-Card Benefit Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-all rounded-2xl p-6">
                <div className="w-11 h-11 rounded-xl bg-amber-100 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4">
                  <DollarSign className="w-5 h-5" />
                </div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-1.5">
                  Guaranteed Payouts
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Direct per-session earnings with zero hidden commissions and transparent disbursements.
                </p>
              </div>

              <div className="bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-all rounded-2xl p-6">
                <div className="w-11 h-11 rounded-xl bg-sky-100 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center mb-4">
                  <Video className="w-5 h-5" />
                </div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-1.5">
                  Dual-Dock SmartBoard
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Interactive pens, PDF annotator, HD WebRTC audio/video, and live quizzes built into your browser.
                </p>
              </div>

              <div className="bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-all rounded-2xl p-6">
                <div className="w-11 h-11 rounded-xl bg-emerald-100 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-1.5">
                  Permanent TCH Code
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Receive a permanent verified teacher code (TCH-XXXXXX) recognized across all enrolled student programs.
                </p>
              </div>

              <div className="bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-all rounded-2xl p-6">
                <div className="w-11 h-11 rounded-xl bg-violet-100 dark:bg-violet-500/15 text-violet-600 dark:text-violet-400 flex items-center justify-center mb-4">
                  <Clock className="w-5 h-5" />
                </div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-1.5">
                  Flexible Scheduling
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Choose morning, evening, or weekend batches that fit your personal teaching timetable.
                </p>
              </div>
            </div>

            {/* 3-Step Onboarding Strip */}
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {ONBOARDING_STEPS.map((step) => (
                  <div
                    key={step.num}
                    className="flex items-start gap-3.5 p-4 rounded-2xl bg-sky-50/80 dark:bg-slate-900/70 border border-sky-200/80 dark:border-slate-800"
                  >
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-black text-xs flex items-center justify-center shrink-0">
                      {step.num}
                    </div>
                    <div>
                      <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                        {step.title}
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Clean, Welcoming Tutor Application & Registration Form */}
            <div id="application-form" className="max-w-3xl mx-auto scroll-mt-24">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl rounded-3xl p-8 md:p-10 relative overflow-hidden">
                <div className="mb-8">
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    Tutor Application &amp; Registration
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Provide your contact information and academic background. Our academic operations team will reach out for a quick walkthrough.
                  </p>
                </div>

                {errorMessage && (
                  <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 text-red-700 dark:text-red-300 text-xs flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-500 dark:text-red-400" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Step 1: Personal Details */}
                  <div className="space-y-4">
                    <div className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-sky-400 flex items-center gap-1.5">
                      <GraduationCap className="w-4 h-4" />
                      <span>Step 1: Contact &amp; Identity</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                          Full Name (as per ID) *
                        </label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Dr. Rajesh Sharma"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="rajesh.sharma@example.com"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                          Active Phone Number (WhatsApp &amp; Call) *
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          <select
                            value={countryCode}
                            onChange={(e) => setCountryCode(e.target.value)}
                            className="col-span-1 px-2.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
                          >
                            {COUNTRY_CODES.map((c) => (
                              <option key={c.code} value={c.code}>
                                {c.code} ({c.country})
                              </option>
                            ))}
                          </select>
                          <input
                            type="tel"
                            required
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            placeholder="98765 43210"
                            className="col-span-2 px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                          Create Account Password *
                        </label>
                        <input
                          type="password"
                          required
                          minLength={6}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Minimum 6 characters"
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Step 2: Academic Background */}
                  <div className="space-y-4 pt-5 border-t border-slate-200 dark:border-slate-800">
                    <div className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-sky-400 flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4" />
                      <span>Step 2: Teaching Expertise &amp; Subjects</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                          Highest Qualification / Degree
                        </label>
                        <input
                          type="text"
                          value={qualification}
                          onChange={(e) => setQualification(e.target.value)}
                          placeholder="e.g. M.Sc Mathematics, B.Tech"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                          Teaching Experience (Years)
                        </label>
                        <select
                          value={experienceYears}
                          onChange={(e) => setExperienceYears(e.target.value)}
                          className={inputClass}
                        >
                          <option value="1">1 year or less</option>
                          <option value="2">2 - 3 years</option>
                          <option value="5">4 - 6 years</option>
                          <option value="8">7 - 10 years</option>
                          <option value="12">10+ years</option>
                        </select>
                      </div>
                    </div>

                    {/* Subjects Multi-select */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                        Select Subjects You Teach *
                      </label>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {POPULAR_SUBJECTS.map((sub) => {
                          const isSelected = selectedSubjects.includes(sub);
                          return (
                            <button
                              key={sub}
                              type="button"
                              onClick={() => toggleSubject(sub)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-blue-600 text-white shadow-xs'
                                  : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
                              }`}
                            >
                              {isSelected ? `✓ ${sub}` : `+ ${sub}`}
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={customSubject}
                          onChange={(e) => setCustomSubject(e.target.value)}
                          onKeyDown={handleAddCustomSubject}
                          placeholder="Add another subject (e.g. Vedic Math, French, Coding)..."
                          className="flex-1 px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-600"
                        />
                        <button
                          type="button"
                          onClick={handleAddCustomSubject}
                          className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-bold text-slate-900 dark:text-white transition-colors cursor-pointer"
                        >
                          Add
                        </button>
                      </div>
                    </div>

                    {/* Target Grades */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                        Preferred Student Grade Levels
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {GRADE_LEVELS.map((grade) => {
                          const isSelected = selectedGrades.includes(grade);
                          return (
                            <button
                              key={grade}
                              type="button"
                              onClick={() => toggleGrade(grade)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-amber-400 text-slate-950 shadow-xs'
                                  : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
                              }`}
                            >
                              {isSelected ? `✓ ${grade}` : `+ ${grade}`}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Bio & Demo Link */}
                  <div className="space-y-4 pt-5 border-t border-slate-200 dark:border-slate-800">
                    <div className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-sky-400 flex items-center gap-1.5">
                      <Video className="w-4 h-4" />
                      <span>Step 3: Bio &amp; Showcase</span>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                        Short Bio / Teaching Style
                      </label>
                      <textarea
                        rows={3}
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        placeholder="Tell students and our admissions panel about your pedagogical approach, key achievements, or student test scores..."
                        className={`${inputClass} resize-y`}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                        Sample Demo Class Link (Optional)
                      </label>
                      <input
                        type="url"
                        value={demoLink}
                        onChange={(e) => setDemoLink(e.target.value)}
                        placeholder="https://youtube.com/... or Google Drive / Loom link"
                        className={inputClass}
                      />
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 block">
                        Applicants with a sample video are prioritized for immediate interview scheduling.
                      </span>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-5 border-t border-slate-200 dark:border-slate-800">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-black text-sm tracking-wide transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                          <span>Submitting Application...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Tutor Application</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 text-center mt-3">
                      By submitting, you agree to the EduPye Tutor Code of Conduct. Your personal contact details are securely stored and used only for interview coordination.
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Shared EduPye Footer */}
      <FinalCtaAndFooter onOpenDemo={() => setIsDemoOpen(true)} />

      <DemoModal
        isOpen={isDemoOpen}
        onClose={() => setIsDemoOpen(false)}
        defaultProgram="Tutor Onboarding & Demo Inquiry"
      />
    </div>
  );
}
