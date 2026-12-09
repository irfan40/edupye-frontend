import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ArrowRight,
  GraduationCap,
  UserPlus,
  ShoppingBag,
  Sparkles,
  UserCheck,
  KeyRound,
} from 'lucide-react';
import { EdupyeLogo } from '../../components/common/EdupyeLogo';
import { ThemeToggle } from '../../context/ThemeContext';
import { authService } from '../../services/authService';
import { isJwtExpiredOrMalformed } from '../../services/apiClient';

interface LandingNavbarProps {
  onOpenDemo: () => void;
}

export function hasActiveSession(): boolean {
  if (typeof localStorage === 'undefined') return false;
  const token =
    authService.getToken() ||
    localStorage.getItem('tuition_mode_token');
  if (!token || isJwtExpiredOrMalformed(token)) {
    return false;
  }
  const hasUser = Boolean(
    authService.getCurrentUser() ||
      localStorage.getItem('tuition_mode_session')
  );
  return hasUser;
}

export const LandingNavbar: React.FC<LandingNavbarProps> = ({ onOpenDemo }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tuitionModalOpen, setTuitionModalOpen] = useState(false);

  const handleTuitionModeClick = () => {
    setMobileMenuOpen(false);
    if (hasActiveSession()) {
      navigate('/tuition-mode');
    } else {
      setTuitionModalOpen(true);
    }
  };

  useEffect(() => {
    const onOpenTuitionAccess = () => {
      handleTuitionModeClick();
    };
    window.addEventListener('edupye:open-tuition-access', onOpenTuitionAccess);
    return () => {
      window.removeEventListener('edupye:open-tuition-access', onOpenTuitionAccess);
    };
  });

  const handleSectionOrRoute = (target: string) => {
    setMobileMenuOpen(false);
    if (target.startsWith('#')) {
      const id = target.slice(1);
      if (location.pathname === '/' || location.pathname === '/landing') {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      navigate(`/${target}`);
      return;
    }
    navigate(target);
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 shadow-2xs transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18">
            {/* Logo & Brand Tag */}
            <div className="flex items-center gap-3 shrink-0">
              <Link to="/" className="flex items-center gap-2">
                <div className="bg-white px-3 py-1.5 rounded-xl border border-slate-200/80 shadow-2xs">
                  <EdupyeLogo className="h-6 sm:h-7" />
                </div>
              </Link>
              <span className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 inline-block" />
                Online Tuition &amp; LMS
              </span>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 text-sm font-semibold text-slate-600 dark:text-slate-300">
              <Link
                to="/programs"
                className={`px-3 py-2 rounded-xl transition-colors ${
                  location.pathname === '/programs'
                    ? 'text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/50 font-bold'
                    : 'hover:text-blue-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                Programs
              </Link>
              <Link
                to="/courses"
                className={`px-3 py-2 rounded-xl transition-colors ${
                  location.pathname === '/courses'
                    ? 'text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/50 font-bold'
                    : 'hover:text-blue-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                Course
              </Link>
              <Link
                to="/lms"
                className={`px-3 py-2 rounded-xl transition-colors ${
                  location.pathname === '/lms'
                    ? 'text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/50 font-bold'
                    : 'hover:text-blue-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                LMS
              </Link>
              <Link
                to="/institutions"
                className={`px-3 py-2 rounded-xl transition-colors ${
                  location.pathname === '/institutions'
                    ? 'text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/50 font-bold'
                    : 'hover:text-blue-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                Institutions
              </Link>
              <Link
                to="/research"
                className={`px-3 py-2 rounded-xl transition-colors ${
                  location.pathname === '/research'
                    ? 'text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/50 font-bold'
                    : 'hover:text-blue-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                Research
              </Link>
            </nav>

            {/* Desktop Right Actions */}
            <div className="hidden lg:flex items-center gap-2">
              {/* Be Our Tutor Button */}
              <Link
                to="/become-a-tutor"
                className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 dark:hover:bg-amber-900/40 text-amber-800 dark:text-amber-300 border border-amber-300/80 dark:border-amber-700/60 transition-colors"
              >
                <UserPlus className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>Be Our Tutor</span>
              </Link>

              {/* Tuition Mode Button */}
              <button
                type="button"
                onClick={handleTuitionModeClick}
                className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/40 dark:hover:bg-blue-900/40 text-blue-800 dark:text-blue-300 border border-blue-300/80 dark:border-blue-700/60 transition-colors cursor-pointer"
              >
                <GraduationCap className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>Tuition Mode</span>
              </button>

              {/* EduPye Shop Button */}
              <Link
                to="/shop"
                className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl border transition-colors ${
                  location.pathname === '/shop'
                    ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-700'
                    : 'bg-slate-100 hover:bg-amber-50 dark:bg-slate-800 dark:hover:bg-amber-950/40 text-slate-800 dark:text-slate-200 hover:text-amber-800 dark:hover:text-amber-300 border-slate-200 dark:border-slate-700 hover:border-amber-300 dark:hover:border-amber-700'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>EduPye Shop</span>
              </Link>

              {/* Light / Dark Mode Toggle */}
              <ThemeToggle />

              {/* Sign In */}
              <button
                onClick={() => navigate('/login')}
                className="text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-white px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Sign In
              </button>

              {/* Primary Get Started CTA */}
              <button
                onClick={() => navigate('/signup')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-white px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 shadow-xs transition-colors cursor-pointer"
              >
                <span>Get Started</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Mobile Actions: Theme Toggle + Menu */}
            <div className="lg:hidden flex items-center gap-2">
              <ThemeToggle />
              <button
                onClick={() => navigate('/login')}
                className="text-xs font-bold text-slate-700 dark:text-slate-200 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800"
              >
                Sign In
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Toggle Navigation"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 pt-3 pb-6 space-y-3 shadow-lg">
            <nav className="flex flex-col space-y-1 text-sm font-semibold text-slate-700 dark:text-slate-200">
              <Link
                to="/programs"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Programs
              </Link>
              <Link
                to="/courses"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Course
              </Link>
              <Link
                to="/lms"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                LMS
              </Link>
              <Link
                to="/institutions"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Institutions
              </Link>
              <Link
                to="/research"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Research
              </Link>
            </nav>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2">
              <Link
                to="/become-a-tutor"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 text-xs font-bold py-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700"
              >
                <UserPlus className="w-4 h-4 text-amber-600" />
                <span>Be Our Tutor</span>
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleTuitionModeClick}
                  className="flex items-center justify-center gap-1.5 text-xs font-bold py-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-800 dark:text-blue-300 border border-blue-300 dark:border-blue-700 cursor-pointer"
                >
                  <GraduationCap className="w-4 h-4 text-blue-600" />
                  <span>Tuition Mode</span>
                </button>
                <Link
                  to="/shop"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-center gap-1.5 text-xs font-bold py-2.5 rounded-xl border ${
                    location.pathname === '/shop'
                      ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-700'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4 text-amber-600" />
                  <span>EduPye Shop</span>
                </Link>
              </div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDemo();
                }}
                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-xs"
              >
                Book Free Demo
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/signup');
                }}
                className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-xs"
              >
                Get Started Free
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Tuition Mode Public Access Modal (when visitor is logged out) */}
      {tuitionModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md"
          onClick={() => setTuitionModalOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-sky-300 text-[11px] font-bold uppercase tracking-wider border border-blue-200 dark:border-blue-800">
                  <GraduationCap className="w-3.5 h-3.5 text-amber-500" />
                  EduPye Tuition Mode
                </span>
                <h3 className="text-xl font-extrabold text-slate-950 dark:text-white mt-2">
                  Choose How to Enter Tuition Mode
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Sign in to access your live SmartBoard classroom, schedule, and study materials—or book a free trial.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTuitionModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  setTuitionModalOpen(false);
                  navigate('/login?mode=tuition&role=student');
                }}
                className="w-full p-4 rounded-2xl bg-sky-50 hover:bg-sky-100 dark:bg-blue-950/40 dark:hover:bg-blue-950/70 border border-sky-200 dark:border-blue-800 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-slate-950 dark:text-white">
                      Student / Parent Tuition Login
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-300">
                      Access your 1-on-1 batches, replays &amp; notes
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setTuitionModalOpen(false);
                  navigate('/login?mode=tuition&role=teacher');
                }}
                className="w-full p-4 rounded-2xl bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/30 dark:hover:bg-amber-950/50 border border-amber-200 dark:border-amber-800 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
                    <KeyRound className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-slate-950 dark:text-white">
                      Tutor TCH-Code Login
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-300">
                      Sign in with your verified TCH-XXXXXX mentor account
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setTuitionModalOpen(false);
                  onOpenDemo();
                }}
                className="w-full p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/70 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5 text-amber-400 dark:text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-slate-950 dark:text-white">
                      Book a Free Tuition Demo
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-300">
                      Try a complimentary 1-on-1 SmartBoard class
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
              </button>
            </div>

            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-center">
              <button
                type="button"
                onClick={() => {
                  setTuitionModalOpen(false);
                  navigate('/programs');
                }}
                className="text-xs font-bold text-blue-600 dark:text-sky-400 hover:underline cursor-pointer"
              >
                Explore All Tuition Programs &rarr;
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
