const getApiBaseUrl = (): string => {
  const envUrl = (
    (import.meta.env.VITE_API_BASE_URL as string | undefined) ||
    (import.meta.env.VITE_API_URL as string | undefined)
  )?.trim();

  // If running locally in development or test preview on localhost, ensure we communicate with local backend
  if (
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ) {
    if (envUrl && envUrl.includes('onrender.com')) {
      return 'http://localhost:5000/api';
    }
  }

  if (!envUrl) {
    return '/api';
  }

  // Remove any trailing slashes
  const clean = envUrl.replace(/\/+$/, '');

  // If full HTTP/HTTPS URL provided without '/api' suffix, automatically append it
  if (/^https?:\/\//i.test(clean) && !clean.endsWith('/api')) {
    return `${clean}/api`;
  }

  return clean;
};

export const API_BASE_URL = getApiBaseUrl();

const AUTH_STORAGE_KEYS = [
  'token',
  'authToken',
  'edupye_token',
  'edupye_user',
  'edupye_email',
  'edupye_goal',
  'edupye_role',
  'edupye_lang',
  'edupye_student_profile_id',
  'teacherProfileId',
  'teacherProfileData',
  'researcherProfileId',
  'researcherProfileData',
  'tuition_mode_token',
  'tuition_mode_session',
  'user',
  'currentUser',
];

const PUBLIC_PATHS = [
  '/',
  '/landing',
  '/programs',
  '/courses',
  '/become-a-tutor',
  '/help',
  '/faq',
  '/privacy',
  '/terms',
  '/cookies',
  '/login',
  '/signup',
  '/register',
  '/choose-journey',
  '/demo-room',
  '/institution',
  '/institutions',
  '/lms',
  '/shop',
];

export function isPublicRoute(pathname: string): boolean {
  if (pathname === '/' || pathname === '/landing' || pathname === '/research') return true;
  return PUBLIC_PATHS.some((p) => p !== '/' && pathname.startsWith(p));
}

export function clearAllAuthStorage(): void {
  if (typeof localStorage !== 'undefined') {
    AUTH_STORAGE_KEYS.forEach((k) => localStorage.removeItem(k));
  }
  if (typeof sessionStorage !== 'undefined') {
    AUTH_STORAGE_KEYS.forEach((k) => sessionStorage.removeItem(k));
  }
}

export function isJwtExpiredOrMalformed(token: string | null | undefined): boolean {
  if (!token || typeof token !== 'string') return true;
  const parts = token.trim().split('.');
  if (parts.length !== 3) return true;
  try {
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    const payload = JSON.parse(jsonPayload);
    if (!payload || typeof payload !== 'object') return true;
    if (typeof payload.exp === 'number' && payload.exp * 1000 <= Date.now()) {
      return true;
    }
    return false;
  } catch {
    return true;
  }
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  let normalizedEndpoint = endpoint;
  if (API_BASE_URL.endsWith('/api') && normalizedEndpoint.startsWith('/api')) {
    normalizedEndpoint = normalizedEndpoint.replace(/^\/api/, '');
  }
  const url = endpoint.startsWith('http')
    ? endpoint
    : `${API_BASE_URL}${normalizedEndpoint.startsWith('/') ? '' : '/'}${normalizedEndpoint}`;

  const headers = new Headers(options.headers || {});
  if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }

  // Attach verified JWT authentication header if available and not expired
  const storedToken = localStorage.getItem('tuition_mode_token') || localStorage.getItem('token');
  if (storedToken) {
    if (isJwtExpiredOrMalformed(storedToken)) {
      clearAllAuthStorage();
    } else if (!headers.has('Authorization')) {
      headers.set('Authorization', `Bearer ${storedToken}`);
    }
  }

  const res = await fetch(url, {
    ...options,
    headers,
  });

  // Global 401 Unauthorized interceptor: purge stale session and redirect to landing page
  if (res.status === 401) {
    clearAllAuthStorage();
    if (typeof window !== 'undefined' && !isPublicRoute(window.location.pathname)) {
      window.location.replace('/');
    }
  }

  const contentType = res.headers.get('content-type');
  let data: any = null;
  if (contentType && contentType.includes('application/json')) {
    data = await res.json();
  } else {
    data = await res.text();
  }

  if (!res.ok) {
    const message =
      (data && typeof data === 'object' && (data.message || data.error)) ||
      `Request failed with status ${res.status}`;
    throw new Error(message);
  }

  return data;
}

/**
 * Resolves static media and uploaded document URLs (e.g. /uploads/assessments/...)
 * ensuring proper domain and protocol resolution across environments.
 */
export const resolveAssetUrl = (url?: string): string => {
  if (!url) return '#';
  if (/^https?:\/\//i.test(url)) {
    return url;
  }
  const cleanPath = url.startsWith('/') ? url : `/${url}`;
  const envUrl = (
    (import.meta.env.VITE_API_BASE_URL as string | undefined) ||
    (import.meta.env.VITE_API_URL as string | undefined)
  )?.trim();
  if (envUrl && /^https?:\/\//i.test(envUrl)) {
    const origin = envUrl.replace(/\/api\/?$/, '');
    return `${origin}${cleanPath}`;
  }
  return cleanPath;
};
