import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileText,
  User,
  GraduationCap,
  Briefcase,
  Award,
  Video,
  Upload,
  ExternalLink,
  ChevronRight,
  ArrowLeft,
  X,
  Plus,
  Trash2,
  Copy,
  Check,
  Eye,
  FileCheck2,
  Sparkles,
  Info,
  Calendar,
  Building,
  BookOpen,
} from 'lucide-react';
import { tuitionService } from '../../services/tuitionService';
import { useToast } from '../../hooks/useToast';
import { Loader } from '../../components/ui/Loader';
import { TuitionIdCardModal } from '../../components/tuition/TuitionIdCardModal';

type SectionVerificationStatus = 'not_submitted' | 'pending_review' | 'verified' | 'rejected';

type SectionKey =
  | 'overview'
  | 'personalDetails'
  | 'identityKyc'
  | 'education'
  | 'experience'
  | 'skills'
  | 'introVideo';

export default function TuitionTeacherProfilePage() {
  const navigate = useNavigate();
  const toast = useToast();

  const [activeSection, setActiveSection] = useState<SectionKey>('overview');
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [uploading, setUploading] = useState<boolean>(false);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [isIdCardOpen, setIsIdCardOpen] = useState<boolean>(false);

  // Profile verification state from backend
  const [data, setData] = useState<any>(null);

  // Form states for each section
  const [personalForm, setPersonalForm] = useState({
    fullName: '',
    phone: '',
    whatsapp: '',
    city: '',
    state: '',
    bio: '',
    languagesSpoken: [] as string[],
    newLanguage: '',
    avatarUrl: '',
  });

  const [kycForm, setKycForm] = useState({
    idType: 'Aadhaar' as 'Aadhaar' | 'PAN' | 'Passport' | 'Driving License',
    idNumber: '',
    documentUrls: [] as string[],
  });

  const [educationEntries, setEducationEntries] = useState<
    Array<{
      degree: string;
      institution: string;
      fieldOfStudy: string;
      graduationYear: number;
      score: string;
      certificateUrl?: string;
    }>
  >([]);

  const [experienceForm, setExperienceForm] = useState({
    totalYears: 1,
    gradesTaught: [] as string[],
    subjects: [] as string[],
    entries: [] as Array<{
      role: string;
      organization: string;
      fromYear: number;
      toYear?: number;
      current: boolean;
      proofUrl?: string;
    }>,
  });

  const [skillsForm, setSkillsForm] = useState({
    tags: [] as string[],
    newTag: '',
    certifications: [] as Array<{
      title: string;
      issuer: string;
      year: number;
      certificateUrl?: string;
    }>,
  });

  const [videoForm, setVideoForm] = useState({
    videoUrl: '',
    durationNote: '',
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadTarget, setUploadTarget] = useState<{
    type: 'kyc' | 'education' | 'experience' | 'certification' | 'video' | 'avatar';
    index?: number;
  } | null>(null);

  const loadVerificationData = useCallback(async () => {
    try {
      setLoading(true);
      const res = await tuitionService.getTeacherVerificationProfile();
      setData(res);

      const sec = res.profile?.verificationSections || {};

      // Populate personalDetails
      const p = sec.personalDetails || {};
      setPersonalForm({
        fullName: p.fullName || res.profile?.fullName || res.user?.name || '',
        phone: p.phone || res.profile?.contactPhone || res.user?.phone || '',
        whatsapp: p.whatsapp || p.phone || res.user?.phone || '',
        city: p.city || res.profile?.location?.city || '',
        state: p.state || res.profile?.location?.state || '',
        bio: p.bio || res.profile?.bio || '',
        languagesSpoken: Array.isArray(p.languagesSpoken) ? p.languagesSpoken : ['English'],
        newLanguage: '',
        avatarUrl: p.avatarUrl || res.profile?.photoUrl || '',
      });

      // Populate KYC
      const k = sec.identityKyc || {};
      setKycForm({
        idType: k.idType || 'Aadhaar',
        idNumber: k.idNumber || '',
        documentUrls: Array.isArray(k.documentUrls) ? k.documentUrls : [],
      });

      // Populate Education
      const e = sec.education || {};
      if (Array.isArray(e.entries) && e.entries.length > 0) {
        setEducationEntries(e.entries);
      } else if (Array.isArray(res.profile?.education) && res.profile.education.length > 0) {
        setEducationEntries(
          res.profile.education.map((item: any) => ({
            degree: item.degree,
            institution: item.institution,
            fieldOfStudy: '',
            graduationYear: item.yearOfPassing || 2020,
            score: '',
            certificateUrl: '',
          }))
        );
      } else {
        setEducationEntries([
          {
            degree: 'Bachelor of Science (B.Sc)',
            institution: 'University of Delhi',
            fieldOfStudy: 'Physics / Mathematics',
            graduationYear: 2021,
            score: '84%',
            certificateUrl: '',
          },
        ]);
      }

      // Populate Experience
      const x = sec.experience || {};
      setExperienceForm({
        totalYears: x.totalYears ?? (res.profile?.experienceYears || 2),
        gradesTaught: Array.isArray(x.gradesTaught)
          ? x.gradesTaught
          : res.profile?.classesTaught || ['Class 11', 'Class 12'],
        subjects: Array.isArray(x.subjects)
          ? x.subjects
          : res.profile?.subjects || ['Physics', 'Mathematics'],
        entries: Array.isArray(x.entries) && x.entries.length > 0
          ? x.entries
          : [
              {
                role: 'Senior Tuition Tutor',
                organization: 'EduPye Academy & Independent Practice',
                fromYear: 2022,
                current: true,
                proofUrl: '',
              },
            ],
      });

      // Populate Skills
      const s = sec.skills || {};
      setSkillsForm({
        tags: Array.isArray(s.tags)
          ? s.tags
          : res.profile?.qualifications || ['CBSE Curriculum', 'Interactive Whiteboard', 'Problem Solving'],
        newTag: '',
        certifications: Array.isArray(s.certifications) ? s.certifications : [],
      });

      // Populate Video
      const v = sec.introVideo || {};
      setVideoForm({
        videoUrl: v.videoUrl || res.profile?.demoLink || '',
        durationNote: v.durationNote || '',
      });
    } catch (err: any) {
      console.error('Failed to load teacher verification data:', err);
      toast.error(err?.message || 'Failed to load verification profile', 'Error');
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    loadVerificationData();
  }, [loadVerificationData]);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    toast.success(`Tutor code ${code} copied to clipboard!`);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleSaveSection = async (section: SectionKey) => {
    if (section === 'overview') return;

    let payload: any = {};
    if (section === 'personalDetails') {
      if (!personalForm.fullName.trim()) {
        toast.error('Full Name is required', 'Validation Error');
        return;
      }
      payload = {
        fullName: personalForm.fullName.trim(),
        phone: personalForm.phone.trim(),
        whatsapp: personalForm.whatsapp.trim(),
        city: personalForm.city.trim(),
        state: personalForm.state.trim(),
        bio: personalForm.bio.trim(),
        languagesSpoken: personalForm.languagesSpoken,
        avatarUrl: personalForm.avatarUrl.trim(),
      };
    } else if (section === 'identityKyc') {
      if (!kycForm.idNumber.trim()) {
        toast.error('Government ID Number is required', 'Validation Error');
        return;
      }
      if (kycForm.documentUrls.length === 0) {
        toast.error('Please upload at least one ID document proof', 'Validation Error');
        return;
      }
      payload = {
        idType: kycForm.idType,
        idNumber: kycForm.idNumber.trim(),
        documentUrls: kycForm.documentUrls,
      };
    } else if (section === 'education') {
      if (educationEntries.length === 0) {
        toast.error('Please add at least one degree qualification', 'Validation Error');
        return;
      }
      payload = { entries: educationEntries };
    } else if (section === 'experience') {
      payload = {
        totalYears: Number(experienceForm.totalYears) || 0,
        gradesTaught: experienceForm.gradesTaught,
        subjects: experienceForm.subjects,
        entries: experienceForm.entries,
      };
    } else if (section === 'skills') {
      payload = {
        tags: skillsForm.tags,
        certifications: skillsForm.certifications,
      };
    } else if (section === 'introVideo') {
      payload = {
        videoUrl: videoForm.videoUrl.trim(),
        durationNote: videoForm.durationNote.trim(),
      };
    }

    try {
      setSaving(true);
      await tuitionService.updateTeacherVerificationSection(section, payload);
      toast.success(
        `Section '${section}' saved and submitted for verification review!`,
        'Submitted'
      );
      await loadVerificationData();
      setActiveSection('overview');
    } catch (err: any) {
      toast.error(err?.message || 'Failed to save section', 'Submission Error');
    } finally {
      setSaving(false);
    }
  };

  const triggerFileUpload = (target: {
    type: 'kyc' | 'education' | 'experience' | 'certification' | 'video' | 'avatar';
    index?: number;
  }) => {
    setUploadTarget(target);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
      fileInputRef.current.click();
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !uploadTarget) return;

    try {
      setUploading(true);
      toast.info(`Uploading ${file.name}...`, 'Upload');
      const res = await tuitionService.uploadVerificationDocument(file);
      toast.success('Document uploaded successfully!', 'Verified Asset');

      if (uploadTarget.type === 'kyc') {
        setKycForm((prev) => ({
          ...prev,
          documentUrls: [...prev.documentUrls, res.url],
        }));
      } else if (uploadTarget.type === 'education' && uploadTarget.index !== undefined) {
        setEducationEntries((prev) => {
          const next = [...prev];
          next[uploadTarget.index!] = {
            ...next[uploadTarget.index!],
            certificateUrl: res.url,
          };
          return next;
        });
      } else if (uploadTarget.type === 'experience' && uploadTarget.index !== undefined) {
        setExperienceForm((prev) => {
          const nextEntries = [...prev.entries];
          nextEntries[uploadTarget.index!] = {
            ...nextEntries[uploadTarget.index!],
            proofUrl: res.url,
          };
          return { ...prev, entries: nextEntries };
        });
      } else if (uploadTarget.type === 'certification' && uploadTarget.index !== undefined) {
        setSkillsForm((prev) => {
          const nextCerts = [...prev.certifications];
          nextCerts[uploadTarget.index!] = {
            ...nextCerts[uploadTarget.index!],
            certificateUrl: res.url,
          };
          return { ...prev, certifications: nextCerts };
        });
      } else if (uploadTarget.type === 'video') {
        setVideoForm((prev) => ({ ...prev, videoUrl: res.url }));
      } else if (uploadTarget.type === 'avatar') {
        setPersonalForm((prev) => ({ ...prev, avatarUrl: res.url }));
      }
    } catch (err: any) {
      toast.error(err?.message || 'File upload failed', 'Upload Error');
    } finally {
      setUploading(false);
      setUploadTarget(null);
    }
  };

  const metrics = data?.metrics || {
    profileCompletionPercent: 0,
    verificationPercent: 0,
    sectionCounts: { verified: 0, pending: 0, rejected: 0, notSubmitted: 6, totalDocuments: 0 },
    checklist: [],
  };

  const teacherCode = data?.teacherCode || data?.user?.teacherCode || 'TCH-PENDING';
  const teacherName = personalForm.fullName || data?.user?.name || 'Tuition Tutor';

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[500px] bg-slate-50 dark:bg-slate-950">
        <Loader label="Loading profile and verification checklist..." />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-[#fafcff] dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100">
      {/* Hidden file input for uploads */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept={
          uploadTarget?.type === 'video'
            ? 'video/mp4,video/webm,video/quicktime'
            : uploadTarget?.type === 'avatar'
            ? 'image/jpeg,image/png,image/webp'
            : '.pdf,image/jpeg,image/png,image/webp'
        }
      />

      {/* Top Header Rail */}
      <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 sm:px-8 z-10 flex-shrink-0 gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/tuition-mode')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 transition cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Tuition Mode</span>
          </button>
          <div className="h-4 w-px bg-slate-300 dark:bg-slate-700 hidden sm:block" />
          <h2 className="text-base font-extrabold text-[#1c3352] dark:text-white tracking-tight flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-amber-500" />
            <span>Tutor Profile & Verification Portal</span>
          </h2>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {teacherCode && (
            <button
              onClick={() => setIsIdCardOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-300/40 text-xs font-bold font-mono transition cursor-pointer"
            >
              <FileCheck2 className="w-3.5 h-3.5" />
              <span>{teacherCode}</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Workspace Layout */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left Section Navigation Rail */}
        <aside className="w-full md:w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-4 space-y-2 flex-shrink-0 overflow-y-auto">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 px-3 py-1">
            Verification Sections
          </div>

          {[
            { id: 'overview' as SectionKey, label: 'Overview & Checklist', icon: ShieldCheck },
            { id: 'personalDetails' as SectionKey, label: 'Personal & Contact', icon: User },
            { id: 'identityKyc' as SectionKey, label: 'Identity & KYC', icon: FileText },
            { id: 'education' as SectionKey, label: 'Education & Degrees', icon: GraduationCap },
            { id: 'experience' as SectionKey, label: 'Teaching Experience', icon: Briefcase },
            { id: 'skills' as SectionKey, label: 'Skills & Certificates', icon: Award },
            { id: 'introVideo' as SectionKey, label: 'Intro Video (Pitch)', icon: Video },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            const secStatus = (data?.profile?.verificationSections as any)?.[item.id]?.status;

            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                  isActive
                    ? 'bg-[#1c3352] text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>

                {item.id !== 'overview' && (
                  <span
                    className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-md ${
                      secStatus === 'verified'
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : secStatus === 'pending_review'
                        ? 'bg-amber-500/20 text-amber-400'
                        : secStatus === 'rejected'
                        ? 'bg-rose-500/20 text-rose-400'
                        : 'bg-slate-500/15 text-slate-400'
                    }`}
                  >
                    {secStatus === 'verified'
                      ? '✓'
                      : secStatus === 'pending_review'
                      ? '⌛'
                      : secStatus === 'rejected'
                      ? '!'
                      : '—'}
                  </span>
                )}
              </button>
            );
          })}
        </aside>

        {/* Right Active Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-8">
          {/* ========================================================================= */}
          {/* OVERVIEW DASHBOARD VIEW                                                   */}
          {/* ========================================================================= */}
          {activeSection === 'overview' && (
            <div className="max-w-6xl mx-auto space-y-8">
              {/* 1. Deep Navy Hero Banner with Gold/Amber Accents */}
              <section className="bg-gradient-to-r from-[#1c3352] via-[#234269] to-[#2b5182] rounded-3xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                <div className="space-y-3 z-10 max-w-xl">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/30 text-amber-300 text-xs font-bold font-mono">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{teacherCode}</span>
                    </span>

                    <button
                      onClick={() => handleCopyCode(teacherCode)}
                      className="p-1 text-slate-300 hover:text-white transition cursor-pointer"
                      title="Copy Tutor Code"
                    >
                      {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>

                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 font-bold uppercase tracking-wider text-[10px]">
                      {data?.user?.tuitionApprovalStatus || 'Active Tutor'}
                    </span>
                  </div>

                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    Welcome back, <span className="text-[#a8e6cf]">{teacherName}</span>! 👋
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
                    Complete your 6-step profile verification to unlock verified tutor status, direct student pairing, higher booking rates, and the official EduPye Verified Diamond Badge.
                  </p>

                  <div className="pt-2 flex items-center gap-3 flex-wrap">
                    <button
                      onClick={() => {
                        const firstPending = metrics.checklist.find((c: any) => c.status !== 'verified');
                        if (firstPending) setActiveSection(firstPending.key as SectionKey);
                        else setActiveSection('personalDetails');
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs transition-all shadow-sm cursor-pointer"
                    >
                      <span>Continue Profile Verification</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => setIsIdCardOpen(true)}
                      className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/15 transition cursor-pointer"
                    >
                      <FileCheck2 className="w-3.5 h-3.5 text-amber-300" />
                      <span>View Tutor ID Card</span>
                    </button>
                  </div>
                </div>

                {/* Dual Circular Gauge Displays */}
                <div className="flex items-center gap-6 z-10 bg-white/5 backdrop-blur-md border border-white/10 p-5 rounded-2xl">
                  {/* Gauge 1: Profile Completion % */}
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="relative w-20 h-20 flex items-center justify-center">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                        <path
                          className="text-white/15"
                          strokeWidth="3.5"
                          stroke="currentColor"
                          fill="none"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                        <path
                          className="text-amber-400 transition-all duration-700 ease-out"
                          strokeDasharray={`${metrics.profileCompletionPercent}, 100`}
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          stroke="currentColor"
                          fill="none"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                      </svg>
                      <span className="absolute text-sm font-black text-white">
                        {metrics.profileCompletionPercent}%
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-slate-200">Profile Filled</span>
                  </div>

                  {/* Gauge 2: Verification % */}
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="relative w-20 h-20 flex items-center justify-center">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                        <path
                          className="text-white/15"
                          strokeWidth="3.5"
                          stroke="currentColor"
                          fill="none"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                        <path
                          className="text-emerald-400 transition-all duration-700 ease-out"
                          strokeDasharray={`${metrics.verificationPercent}, 100`}
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          stroke="currentColor"
                          fill="none"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                      </svg>
                      <span className="absolute text-sm font-black text-white">
                        {metrics.verificationPercent}%
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-slate-200">Verified</span>
                  </div>
                </div>
              </section>

              {/* 2. Four KPI Metric Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 rounded-2xl shadow-2xs">
                  <div className="flex items-center justify-between text-emerald-600 mb-2">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Verified Sections</span>
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div className="text-2xl font-black text-slate-900 dark:text-white">
                    {metrics.sectionCounts.verified} <span className="text-xs font-semibold text-slate-400">/ 6</span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">Ready & certified credentials</div>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 rounded-2xl shadow-2xs">
                  <div className="flex items-center justify-between text-amber-500 mb-2">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Pending Review</span>
                    <Clock className="w-4 h-4" />
                  </div>
                  <div className="text-2xl font-black text-slate-900 dark:text-white">
                    {metrics.sectionCounts.pending}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">Submitted & queued for admin</div>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 rounded-2xl shadow-2xs">
                  <div className="flex items-center justify-between text-rose-500 mb-2">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Action Required</span>
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <div className="text-2xl font-black text-slate-900 dark:text-white">
                    {metrics.sectionCounts.rejected}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">Needs re-upload or update</div>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 rounded-2xl shadow-2xs">
                  <div className="flex items-center justify-between text-sky-600 mb-2">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Total Documents</span>
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="text-2xl font-black text-slate-900 dark:text-white">
                    {metrics.sectionCounts.totalDocuments}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">Certificates, ID & proofs</div>
                </div>
              </div>

              {/* 3. Interactive Verification Checklist */}
              <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-2xs space-y-6">
                <div>
                  <h3 className="text-base font-extrabold text-[#111827] dark:text-white tracking-tight flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <span>Profile & Credential Verification Checklist</span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Each section is reviewed by the EduPye Accreditation Team within 24 hours of submission.
                  </p>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {metrics.checklist.map((item: any, idx: number) => {
                    const statusConfigMap: Record<string, { label: string; bg: string; icon: any }> = {
                      verified: {
                        label: 'Verified',
                        bg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400',
                        icon: CheckCircle2,
                      },
                      pending_review: {
                        label: 'Pending Review',
                        bg: 'bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400',
                        icon: Clock,
                      },
                      rejected: {
                        label: 'Changes Requested',
                        bg: 'bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400',
                        icon: AlertTriangle,
                      },
                      not_submitted: {
                        label: 'Not Submitted',
                        bg: 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500',
                        icon: Info,
                      },
                    };
                    const statusConfig = statusConfigMap[item.status as SectionVerificationStatus] || {
                      label: 'Not Submitted',
                      bg: 'bg-slate-100 text-slate-500',
                      icon: Info,
                    };

                    const StatusIcon = statusConfig.icon;

                    return (
                      <div key={item.key} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                          <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-extrabold text-xs flex items-center justify-center shrink-0">
                            {idx + 1}
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                                {item.title}
                              </h4>
                              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                                • {item.category}
                              </span>
                            </div>

                            {item.status === 'rejected' && item.rejectionReason && (
                              <div className="p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 text-xs text-rose-700 dark:text-rose-300">
                                <strong>Reason for revision:</strong> {item.rejectionReason}
                              </div>
                            )}

                            {item.status === 'verified' && item.verifiedAt && (
                              <div className="text-[11px] text-slate-400 flex items-center gap-1">
                                <Check className="w-3 h-3 text-emerald-500" />
                                <span>Verified on {new Date(item.verifiedAt).toLocaleDateString()}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold ${statusConfig.bg}`}
                          >
                            <StatusIcon className="w-3.5 h-3.5" />
                            <span>{statusConfig.label}</span>
                          </span>

                          <button
                            onClick={() => setActiveSection(item.key as SectionKey)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#1c3352] hover:bg-[#25466f] text-white text-xs font-bold transition cursor-pointer shadow-2xs"
                          >
                            <span>{item.isComplete ? 'Edit & Verify' : 'Complete Section'}</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 4. Bottom Summary Cards (Experience & Education Previews) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Education Card Preview */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-purple-500" />
                      <span>Academic Degrees ({educationEntries.length})</span>
                    </h4>
                    <button
                      onClick={() => setActiveSection('education')}
                      className="text-xs font-bold text-sky-600 hover:text-sky-700 cursor-pointer"
                    >
                      Manage
                    </button>
                  </div>

                  <div className="space-y-3">
                    {educationEntries.map((edu, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs space-y-1">
                        <div className="font-bold text-slate-900 dark:text-white">{edu.degree}</div>
                        <div className="text-slate-500 dark:text-slate-400">
                          {edu.institution} {edu.graduationYear ? `• ${edu.graduationYear}` : ''}
                        </div>
                        {edu.certificateUrl && (
                          <a
                            href={edu.certificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-600 hover:underline pt-1"
                          >
                            <Eye className="w-3 h-3" /> View Certificate
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Video Pitch Preview */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                      <Video className="w-4 h-4 text-rose-500" />
                      <span>Tutor Intro Video</span>
                    </h4>
                    <button
                      onClick={() => setActiveSection('introVideo')}
                      className="text-xs font-bold text-sky-600 hover:text-sky-700 cursor-pointer"
                    >
                      {videoForm.videoUrl ? 'Replace' : 'Upload Video'}
                    </button>
                  </div>

                  {videoForm.videoUrl ? (
                    <div className="space-y-2">
                      <div className="rounded-xl overflow-hidden aspect-video bg-black flex items-center justify-center">
                        <video
                          src={videoForm.videoUrl}
                          controls
                          className="w-full h-full object-contain"
                        />
                      </div>
                      {videoForm.durationNote && (
                        <p className="text-[11px] text-slate-500 italic">"{videoForm.durationNote}"</p>
                      )}
                    </div>
                  ) : (
                    <div className="p-6 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-center space-y-2">
                      <Video className="w-8 h-8 text-slate-400" />
                      <p className="text-xs text-slate-500">
                        Record a 2-minute introductory video explaining your teaching approach.
                      </p>
                      <button
                        onClick={() => setActiveSection('introVideo')}
                        className="text-xs font-bold text-sky-600 hover:underline cursor-pointer"
                      >
                        Add Video Now
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* SECTION 1: PERSONAL & CONTACT                                            */}
          {/* ========================================================================= */}
          {activeSection === 'personalDetails' && (
            <div className="max-w-3xl mx-auto bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                    <User className="w-5 h-5 text-sky-600" />
                    <span>Personal & Contact Information</span>
                  </h3>
                  <p className="text-xs text-slate-500">Contact details and public tutor biography.</p>
                </div>
                <button
                  onClick={() => setActiveSection('overview')}
                  className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Full Legal Name *
                    </label>
                    <input
                      type="text"
                      value={personalForm.fullName}
                      onChange={(e) => setPersonalForm({ ...personalForm, fullName: e.target.value })}
                      placeholder="e.g. Dr. Rajesh Sharma"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-sky-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="text"
                      value={personalForm.phone}
                      onChange={(e) => setPersonalForm({ ...personalForm, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-sky-500 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      WhatsApp Number
                    </label>
                    <input
                      type="text"
                      value={personalForm.whatsapp}
                      onChange={(e) => setPersonalForm({ ...personalForm, whatsapp: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-sky-500 outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        City
                      </label>
                      <input
                        type="text"
                        value={personalForm.city}
                        onChange={(e) => setPersonalForm({ ...personalForm, city: e.target.value })}
                        placeholder="Bengaluru"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-sky-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        State
                      </label>
                      <input
                        type="text"
                        value={personalForm.state}
                        onChange={(e) => setPersonalForm({ ...personalForm, state: e.target.value })}
                        placeholder="Karnataka"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-sky-500 outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Bio & Teaching Philosophy
                  </label>
                  <textarea
                    rows={4}
                    value={personalForm.bio}
                    onChange={(e) => setPersonalForm({ ...personalForm, bio: e.target.value })}
                    placeholder="Describe your teaching pedagogy, specialized topics, and student success track record..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-sky-500 outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Languages Spoken
                  </label>
                  <div className="flex gap-2 mb-2 flex-wrap">
                    {personalForm.languagesSpoken.map((lang, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800 text-xs font-bold"
                      >
                        {lang}
                        <button
                          type="button"
                          onClick={() =>
                            setPersonalForm({
                              ...personalForm,
                              languagesSpoken: personalForm.languagesSpoken.filter((_, idx) => idx !== i),
                            })
                          }
                          className="hover:text-rose-500"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={personalForm.newLanguage}
                      onChange={(e) => setPersonalForm({ ...personalForm, newLanguage: e.target.value })}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && personalForm.newLanguage.trim()) {
                          e.preventDefault();
                          setPersonalForm({
                            ...personalForm,
                            languagesSpoken: [...personalForm.languagesSpoken, personalForm.newLanguage.trim()],
                            newLanguage: '',
                          });
                        }
                      }}
                      placeholder="Add language (e.g. Hindi, English, Tamil)..."
                      className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-sky-500 outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (personalForm.newLanguage.trim()) {
                          setPersonalForm({
                            ...personalForm,
                            languagesSpoken: [...personalForm.languagesSpoken, personalForm.newLanguage.trim()],
                            newLanguage: '',
                          });
                        }
                      }}
                      className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setActiveSection('overview')}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSaveSection('personalDetails')}
                  className="px-5 py-2.5 rounded-xl bg-[#1c3352] hover:bg-[#25466f] text-white text-xs font-bold transition shadow-sm cursor-pointer disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save & Submit Details'}
                </button>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* SECTION 2: IDENTITY & KYC                                                 */}
          {/* ========================================================================= */}
          {activeSection === 'identityKyc' && (
            <div className="max-w-3xl mx-auto bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                    <FileText className="w-5 h-5 text-amber-500" />
                    <span>Government Identity & KYC Verification</span>
                  </h3>
                  <p className="text-xs text-slate-500">Government ID details are stored encrypted and masked.</p>
                </div>
                <button
                  onClick={() => setActiveSection('overview')}
                  className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Identity Document Type *
                    </label>
                    <select
                      value={kycForm.idType}
                      onChange={(e: any) => setKycForm({ ...kycForm, idType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-sky-500 outline-none"
                    >
                      <option value="Aadhaar">Aadhaar Card</option>
                      <option value="PAN">PAN Card</option>
                      <option value="Passport">Passport</option>
                      <option value="Driving License">Driving License</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Document Identification Number *
                    </label>
                    <input
                      type="text"
                      value={kycForm.idNumber}
                      onChange={(e) => setKycForm({ ...kycForm, idNumber: e.target.value })}
                      placeholder="e.g. 5432 1098 7654 or ABCDE1234F"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-sky-500 outline-none"
                    />
                  </div>
                </div>

                {/* Uploaded Documents List */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                    Upload ID Proof Copies (Front & Back) *
                  </label>

                  <div className="space-y-2 mb-3">
                    {kycForm.documentUrls.map((url, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs"
                      >
                        <div className="flex items-center gap-2 truncate">
                          <FileText className="w-4 h-4 text-amber-500 shrink-0" />
                          <span className="truncate max-w-[250px] font-mono">{url}</span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <a
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1 text-sky-600 hover:text-sky-700"
                            title="Preview Document"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                          <button
                            type="button"
                            onClick={() =>
                              setKycForm({
                                ...kycForm,
                                documentUrls: kycForm.documentUrls.filter((_, idx) => idx !== i),
                              })
                            }
                            className="p-1 text-rose-500 hover:text-rose-700 cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    disabled={uploading}
                    onClick={() => triggerFileUpload({ type: 'kyc' })}
                    className="w-full py-6 border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-amber-400 rounded-2xl flex flex-col items-center justify-center gap-2 text-xs text-slate-500 hover:text-slate-800 dark:hover:text-white transition cursor-pointer"
                  >
                    <Upload className="w-6 h-6 text-slate-400" />
                    <span className="font-bold">
                      {uploading ? 'Uploading ID Proof...' : 'Click to Upload Aadhaar / PAN / Passport PDF or Image'}
                    </span>
                    <span className="text-[10px] text-slate-400">PDF, JPG, PNG up to 20MB</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setActiveSection('overview')}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSaveSection('identityKyc')}
                  className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs transition shadow-sm cursor-pointer disabled:opacity-50"
                >
                  {saving ? 'Submitting...' : 'Submit ID for Verification'}
                </button>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* SECTION 3: EDUCATION & DEGREES                                            */}
          {/* ========================================================================= */}
          {activeSection === 'education' && (
            <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-purple-500" />
                    <span>Education Qualifications & Degree Certificates</span>
                  </h3>
                  <p className="text-xs text-slate-500">Add bachelor's, master's, and doctorate degrees with certificates.</p>
                </div>
                <button
                  onClick={() => setActiveSection('overview')}
                  className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                {educationEntries.map((edu, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 space-y-4 relative"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-purple-600 uppercase tracking-wide">
                        Degree #{idx + 1}
                      </span>
                      {educationEntries.length > 1 && (
                        <button
                          type="button"
                          onClick={() => setEducationEntries(educationEntries.filter((_, i) => i !== idx))}
                          className="text-rose-500 hover:text-rose-700 text-xs flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Remove
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                          Degree / Course Title *
                        </label>
                        <input
                          type="text"
                          value={edu.degree}
                          onChange={(e) => {
                            const next = [...educationEntries];
                            next[idx].degree = e.target.value;
                            setEducationEntries(next);
                          }}
                          placeholder="e.g. M.Sc in Mathematics, B.Tech CS"
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                          University / Institution *
                        </label>
                        <input
                          type="text"
                          value={edu.institution}
                          onChange={(e) => {
                            const next = [...educationEntries];
                            next[idx].institution = e.target.value;
                            setEducationEntries(next);
                          }}
                          placeholder="e.g. University of Mumbai, IIT Delhi"
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                          Field of Study
                        </label>
                        <input
                          type="text"
                          value={edu.fieldOfStudy}
                          onChange={(e) => {
                            const next = [...educationEntries];
                            next[idx].fieldOfStudy = e.target.value;
                            setEducationEntries(next);
                          }}
                          placeholder="e.g. Pure Mathematics"
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                          Graduation Year
                        </label>
                        <input
                          type="number"
                          value={edu.graduationYear || ''}
                          onChange={(e) => {
                            const next = [...educationEntries];
                            next[idx].graduationYear = Number(e.target.value);
                            setEducationEntries(next);
                          }}
                          placeholder="2021"
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                          Percentage / CGPA
                        </label>
                        <input
                          type="text"
                          value={edu.score}
                          onChange={(e) => {
                            const next = [...educationEntries];
                            next[idx].score = e.target.value;
                            setEducationEntries(next);
                          }}
                          placeholder="8.9 CGPA / 85%"
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium outline-none"
                        />
                      </div>
                    </div>

                    {/* Certificate Attachment */}
                    <div className="pt-2">
                      <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Degree Certificate / Marksheet Proof
                      </label>
                      {edu.certificateUrl ? (
                        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 text-xs">
                          <FileCheck2 className="w-4 h-4 text-purple-600" />
                          <span className="font-mono text-[11px] truncate flex-1">{edu.certificateUrl}</span>
                          <a
                            href={edu.certificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-purple-600 hover:underline font-bold text-[11px]"
                          >
                            View
                          </a>
                          <button
                            type="button"
                            onClick={() => {
                              const next = [...educationEntries];
                              next[idx].certificateUrl = '';
                              setEducationEntries(next);
                            }}
                            className="text-rose-500 hover:text-rose-700"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => triggerFileUpload({ type: 'education', index: idx })}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
                        >
                          <Upload className="w-3.5 h-3.5 text-purple-500" />
                          <span>Attach Degree Certificate (PDF / Image)</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() =>
                    setEducationEntries([
                      ...educationEntries,
                      {
                        degree: '',
                        institution: '',
                        fieldOfStudy: '',
                        graduationYear: 2022,
                        score: '',
                        certificateUrl: '',
                      },
                    ])
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold transition cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Another Qualification</span>
                </button>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setActiveSection('overview')}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSaveSection('education')}
                  className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs transition shadow-sm cursor-pointer disabled:opacity-50"
                >
                  {saving ? 'Submitting...' : 'Save & Submit Education'}
                </button>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* SECTION 4: TEACHING EXPERIENCE                                           */}
          {/* ========================================================================= */}
          {activeSection === 'experience' && (
            <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-emerald-600" />
                    <span>Teaching Experience & Work History</span>
                  </h3>
                  <p className="text-xs text-slate-500">Record total experience years, grades, and school appointments.</p>
                </div>
                <button
                  onClick={() => setActiveSection('overview')}
                  className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Total Years of Teaching Experience *
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={experienceForm.totalYears}
                      onChange={(e) =>
                        setExperienceForm({ ...experienceForm, totalYears: Number(e.target.value) })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Grades Taught (e.g. Class 9-10, Class 11-12)
                    </label>
                    <input
                      type="text"
                      value={experienceForm.gradesTaught.join(', ')}
                      onChange={(e) =>
                        setExperienceForm({
                          ...experienceForm,
                          gradesTaught: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                        })
                      }
                      placeholder="Class 9, Class 10, Class 11, Class 12"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                  </div>
                </div>

                {/* Organization Entries */}
                <div className="space-y-3 pt-2">
                  <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Teaching Appointments & Experience Letters
                  </div>

                  {experienceForm.entries.map((entry, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-emerald-600">Position #{idx + 1}</span>
                        {experienceForm.entries.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setExperienceForm({
                                ...experienceForm,
                                entries: experienceForm.entries.filter((_, i) => i !== idx),
                              })
                            }
                            className="text-rose-500 text-xs flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Remove
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={entry.role}
                          onChange={(e) => {
                            const next = [...experienceForm.entries];
                            next[idx].role = e.target.value;
                            setExperienceForm({ ...experienceForm, entries: next });
                          }}
                          placeholder="Role (e.g. PGT Physics Teacher)"
                          className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs outline-none"
                        />
                        <input
                          type="text"
                          value={entry.organization}
                          onChange={(e) => {
                            const next = [...experienceForm.entries];
                            next[idx].organization = e.target.value;
                            setExperienceForm({ ...experienceForm, entries: next });
                          }}
                          placeholder="School / Organization / Coaching Center"
                          className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs outline-none"
                        />
                      </div>

                      <div className="flex items-center gap-3">
                        <input
                          type="number"
                          value={entry.fromYear}
                          onChange={(e) => {
                            const next = [...experienceForm.entries];
                            next[idx].fromYear = Number(e.target.value);
                            setExperienceForm({ ...experienceForm, entries: next });
                          }}
                          placeholder="From Year"
                          className="w-28 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs outline-none"
                        />
                        <span className="text-xs text-slate-400">to</span>
                        <input
                          type="number"
                          disabled={entry.current}
                          value={entry.toYear || ''}
                          onChange={(e) => {
                            const next = [...experienceForm.entries];
                            next[idx].toYear = Number(e.target.value);
                            setExperienceForm({ ...experienceForm, entries: next });
                          }}
                          placeholder="To Year"
                          className="w-28 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs outline-none disabled:opacity-40"
                        />
                        <label className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300 font-bold cursor-pointer">
                          <input
                            type="checkbox"
                            checked={entry.current}
                            onChange={(e) => {
                              const next = [...experienceForm.entries];
                              next[idx].current = e.target.checked;
                              setExperienceForm({ ...experienceForm, entries: next });
                            }}
                          />
                          <span>Present</span>
                        </label>
                      </div>

                      {entry.proofUrl ? (
                        <div className="flex items-center gap-2 p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-xs">
                          <FileCheck2 className="w-4 h-4 text-emerald-600" />
                          <span className="truncate flex-1 font-mono text-[11px]">{entry.proofUrl}</span>
                          <a href={entry.proofUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-700 font-bold">
                            View
                          </a>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => triggerFileUpload({ type: 'experience', index: idx })}
                          className="inline-flex items-center gap-1.5 text-xs text-emerald-600 font-bold hover:underline cursor-pointer"
                        >
                          <Upload className="w-3.5 h-3.5" /> Attach Experience Letter / Payslip
                        </button>
                      )}
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() =>
                      setExperienceForm({
                        ...experienceForm,
                        entries: [
                          ...experienceForm.entries,
                          {
                            role: '',
                            organization: '',
                            fromYear: 2022,
                            current: false,
                            proofUrl: '',
                          },
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold transition cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Add Experience Entry
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setActiveSection('overview')}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSaveSection('experience')}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition shadow-sm cursor-pointer disabled:opacity-50"
                >
                  {saving ? 'Submitting...' : 'Save & Submit Experience'}
                </button>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* SECTION 5: SKILLS & CERTIFICATIONS                                       */}
          {/* ========================================================================= */}
          {activeSection === 'skills' && (
            <div className="max-w-3xl mx-auto bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                    <Award className="w-5 h-5 text-indigo-500" />
                    <span>Skills, Badges & Certifications</span>
                  </h3>
                  <p className="text-xs text-slate-500">Showcase specialized tutoring skills and certificate credentials.</p>
                </div>
                <button
                  onClick={() => setActiveSection('overview')}
                  className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Specialized Competencies & Tags
                  </label>
                  <div className="flex gap-2 mb-2 flex-wrap">
                    {skillsForm.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-xs font-bold"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() =>
                            setSkillsForm({
                              ...skillsForm,
                              tags: skillsForm.tags.filter((_, idx) => idx !== i),
                            })
                          }
                          className="hover:text-rose-500"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={skillsForm.newTag}
                      onChange={(e) => setSkillsForm({ ...skillsForm, newTag: e.target.value })}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && skillsForm.newTag.trim()) {
                          e.preventDefault();
                          setSkillsForm({
                            ...skillsForm,
                            tags: [...skillsForm.tags, skillsForm.newTag.trim()],
                            newTag: '',
                          });
                        }
                      }}
                      placeholder="e.g. JEE Advanced Physics, Olympiad Mentorship..."
                      className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (skillsForm.newTag.trim()) {
                          setSkillsForm({
                            ...skillsForm,
                            tags: [...skillsForm.tags, skillsForm.newTag.trim()],
                            newTag: '',
                          });
                        }
                      }}
                      className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer"
                    >
                      Add Tag
                    </button>
                  </div>
                </div>

                {/* Certifications */}
                <div className="space-y-3 pt-3">
                  <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Professional Certifications
                  </div>

                  {skillsForm.certifications.map((cert, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-indigo-600">Certificate #{idx + 1}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setSkillsForm({
                              ...skillsForm,
                              certifications: skillsForm.certifications.filter((_, i) => i !== idx),
                            })
                          }
                          className="text-rose-500 text-xs"
                        >
                          Remove
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={cert.title}
                          onChange={(e) => {
                            const next = [...skillsForm.certifications];
                            next[idx].title = e.target.value;
                            setSkillsForm({ ...skillsForm, certifications: next });
                          }}
                          placeholder="Certificate Title (e.g. Cambridge Teaching Cert)"
                          className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                        />
                        <input
                          type="text"
                          value={cert.issuer}
                          onChange={(e) => {
                            const next = [...skillsForm.certifications];
                            next[idx].issuer = e.target.value;
                            setSkillsForm({ ...skillsForm, certifications: next });
                          }}
                          placeholder="Issuing Authority"
                          className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                        />
                      </div>

                      {cert.certificateUrl ? (
                        <div className="flex items-center gap-2 text-xs text-indigo-600">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span className="truncate flex-1 font-mono text-[11px]">{cert.certificateUrl}</span>
                          <a href={cert.certificateUrl} target="_blank" rel="noopener noreferrer" className="font-bold underline">
                            View
                          </a>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => triggerFileUpload({ type: 'certification', index: idx })}
                          className="text-xs font-bold text-indigo-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Upload className="w-3 h-3" /> Attach Certificate Copy
                        </button>
                      )}
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() =>
                      setSkillsForm({
                        ...skillsForm,
                        certifications: [
                          ...skillsForm.certifications,
                          { title: '', issuer: '', year: 2023, certificateUrl: '' },
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold transition cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Certificate
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setActiveSection('overview')}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSaveSection('skills')}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition shadow-sm cursor-pointer disabled:opacity-50"
                >
                  {saving ? 'Submitting...' : 'Save & Submit Skills'}
                </button>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* SECTION 6: INTRO VIDEO                                                    */}
          {/* ========================================================================= */}
          {activeSection === 'introVideo' && (
            <div className="max-w-3xl mx-auto bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                    <Video className="w-5 h-5 text-rose-500" />
                    <span>Tutor Introduction Video (Pitch)</span>
                  </h3>
                  <p className="text-xs text-slate-500">A short video greeting showcasing your teaching clarity and approach.</p>
                </div>
                <button
                  onClick={() => setActiveSection('overview')}
                  className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Video URL (Uploaded or YouTube / Google Drive Link)
                  </label>
                  <input
                    type="text"
                    value={videoForm.videoUrl}
                    onChange={(e) => setVideoForm({ ...videoForm, videoUrl: e.target.value })}
                    placeholder="https://youtu.be/... or /uploads/tuition_media/..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-rose-500 outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Or Upload MP4 / WebM File (up to 100MB)
                  </label>
                  <button
                    type="button"
                    disabled={uploading}
                    onClick={() => triggerFileUpload({ type: 'video' })}
                    className="w-full py-6 border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-rose-400 rounded-2xl flex flex-col items-center justify-center gap-2 text-xs text-slate-500 hover:text-slate-800 dark:hover:text-white transition cursor-pointer"
                  >
                    <Video className="w-6 h-6 text-slate-400" />
                    <span className="font-bold">
                      {uploading ? 'Uploading Video...' : 'Click to Select MP4 / WebM Video File'}
                    </span>
                    <span className="text-[10px] text-slate-400">1080p / 720p 2-minute teaching sample</span>
                  </button>
                </div>

                {videoForm.videoUrl && (
                  <div className="rounded-xl overflow-hidden aspect-video bg-black flex items-center justify-center">
                    <video
                      src={videoForm.videoUrl}
                      controls
                      className="w-full h-full object-contain"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Duration & Key Topic Covered
                  </label>
                  <input
                    type="text"
                    value={videoForm.durationNote}
                    onChange={(e) => setVideoForm({ ...videoForm, durationNote: e.target.value })}
                    placeholder="e.g. 2 min sample: Explaining Thermodynamics First Law"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-rose-500 outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setActiveSection('overview')}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSaveSection('introVideo')}
                  className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition shadow-sm cursor-pointer disabled:opacity-50"
                >
                  {saving ? 'Submitting...' : 'Save & Submit Video'}
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Tuition ID Card Modal */}
      {isIdCardOpen && (
        <TuitionIdCardModal
          isOpen={isIdCardOpen}
          onClose={() => setIsIdCardOpen(false)}
          user={{
            name: teacherName,
            role: 'teacher',
            code: teacherCode,
            email: data?.user?.email,
            phone: personalForm.phone || data?.user?.phone,
            subject: experienceForm.subjects.join(', ') || 'General Tuition',
            grade: experienceForm.gradesTaught.join(', ') || 'All Grades',
            status: data?.user?.tuitionApprovalStatus || 'Active',
            joinedAt: data?.user?.createdAt || new Date().toISOString(),
          }}
        />
      )}
    </div>
  );
}
