import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ArrowRight,
  GraduationCap,
  UserPlus,
  ShoppingBag,
} from 'lucide-react';
import { EdupyeLogo } from '../../components/common/EdupyeLogo';
import { ThemeToggle } from '../../context/ThemeContext';

interface LandingNavbarProps {
  onOpenDemo: () => void;
}

export const LandingNavbar: React.FC<LandingNavbarProps> = ({ onOpenDemo }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
              className="px-3 py-2 rounded-xl hover:text-blue-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Course
            </Link>
            <button
              type="button"
              onClick={() => handleSectionOrRoute('#personalized-learning')}
              className="px-3 py-2 rounded-xl hover:text-blue-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              LMS
            </button>
            <Link
              to="/institution"
              className="px-3 py-2 rounded-xl hover:text-blue-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Institutions
            </Link>
            <button
              type="button"
              onClick={() => handleSectionOrRoute('#news-highlights')}
              className="px-3 py-2 rounded-xl hover:text-blue-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Research
            </button>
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
            <Link
              to="/tuition-mode"
              className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/40 dark:hover:bg-blue-900/40 text-blue-800 dark:text-blue-300 border border-blue-300/80 dark:border-blue-700/60 transition-colors"
            >
              <GraduationCap className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Tuition Mode</span>
            </Link>

            {/* EduPye Shop Button */}
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl bg-slate-100 hover:bg-amber-50 dark:bg-slate-800 dark:hover:bg-amber-950/40 text-slate-800 dark:text-slate-200 hover:text-amber-800 dark:hover:text-amber-300 border border-slate-200 dark:border-slate-700 hover:border-amber-300 dark:hover:border-amber-700 transition-colors"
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
            <button
              type="button"
              onClick={() => handleSectionOrRoute('#personalized-learning')}
              className="text-left px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              LMS
            </button>
            <Link
              to="/institution"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Institutions
            </Link>
            <button
              type="button"
              onClick={() => handleSectionOrRoute('#news-highlights')}
              className="text-left px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Research
            </button>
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
              <Link
                to="/tuition-mode"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 text-xs font-bold py-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-800 dark:text-blue-300 border border-blue-300 dark:border-blue-700"
              >
                <GraduationCap className="w-4 h-4 text-blue-600" />
                <span>Tuition Mode</span>
              </Link>
              <Link
                to="/courses"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 text-xs font-bold py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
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
  );
};
