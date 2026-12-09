import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { authService } from '../../services/authService';
import { clearAllAuthStorage, isJwtExpiredOrMalformed } from '../../services/apiClient';
import { UserRole } from '../../types/auth';

interface ProtectedRouteProps {
  allowedRoles?: UserRole[];
  children?: React.ReactNode;
}

function getDashboardHomeForRole(role: string): string {
  switch (role) {
    case 'teacher':
      return '/teacher/dashboard';
    case 'tuition_provider':
      return '/tuition-mode';
    case 'provider':
      return '/provider/dashboard';
    case 'researcher':
      return '/research/dashboard';
    case 'institution':
    case 'company':
      return '/institution/portal/dashboard';
    case 'learner':
    case 'student':
    case 'personal':
    default:
      return '/student/dashboard';
  }
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRoles, children }) => {
  const location = useLocation();
  const currentUser = authService.getCurrentUser();
  const rawToken =
    (typeof localStorage !== 'undefined' ? localStorage.getItem('token') : null) ||
    (typeof localStorage !== 'undefined' ? localStorage.getItem('tuition_mode_token') : null);

  // Check for active Tuition Mode session
  let tuitionUser: any = null;
  let tuitionToken: string | null = null;
  if (typeof localStorage !== 'undefined') {
    tuitionToken = localStorage.getItem('tuition_mode_token');
    const tuitionSessionRaw = localStorage.getItem('tuition_mode_session');
    if (tuitionSessionRaw) {
      try {
        tuitionUser = JSON.parse(tuitionSessionRaw).user || null;
      } catch {
        tuitionUser = null;
      }
    }
  }

  const effectiveUser = currentUser || tuitionUser;
  const effectiveToken = rawToken || tuitionToken;

  // Reject missing, malformed, or expired JWTs immediately before rendering any dashboard shell
  if (!effectiveUser || !effectiveToken || isJwtExpiredOrMalformed(effectiveToken)) {
    clearAllAuthStorage();
    return <Navigate to="/" replace />;
  }

  // Role-based authorization enforcement
  if (allowedRoles && allowedRoles.length > 0 && effectiveUser) {
    const userRole = (
      effectiveUser.role ||
      (effectiveUser.studentCode ? 'student' : effectiveUser.teacherCode ? 'teacher' : 'student')
    ).toLowerCase() as UserRole;

    const isAuthorized = allowedRoles.some((allowed) => {
      if (allowed === userRole) return true;
      if (allowed === 'institution' && userRole === 'company') return true;
      if (allowed === 'company' && userRole === 'institution') return true;
      if (allowed === 'student' && (userRole === 'learner' || userRole === 'personal')) return true;
      if (allowed === 'learner' && (userRole === 'student' || userRole === 'personal')) return true;
      return false;
    });

    // Cross-role access attempt: immediately redirect to caller's own role home dashboard
    if (!isAuthorized) {
      return <Navigate to={getDashboardHomeForRole(userRole)} replace />;
    }

    // Block Standard/Institution Teachers from Tuition Mode routes
    if (location.pathname.startsWith('/tuition-mode')) {
      const isTeacherRole =
        userRole === 'teacher' ||
        (effectiveUser as any).userType === 'teacher' ||
        (Array.isArray((effectiveUser as any).roles) && (effectiveUser as any).roles.includes('teacher'));
      const isTuitionAuthorized = Boolean(
        (effectiveUser as any).isTuitionTeacher ||
          (effectiveUser as any).teachingGoal === 'tuition' ||
          effectiveUser.teacherCode ||
          effectiveUser.role === 'tuition_provider' ||
          effectiveUser.activeRole === 'tuition_provider'
      );
      if (isTeacherRole && !isTuitionAuthorized) {
        return <Navigate to="/teacher/classes" replace />;
      }
    }
  }

  return children ? <>{children}</> : <Outlet />;
};

export default ProtectedRoute;
