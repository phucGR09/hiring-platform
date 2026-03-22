export const ROUTES = {
  // Public routes
  HOME: '/',

  // Auth routes
  LOGIN: '/login',
  SIGNUP: '/signup',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',

  // App routes
  DASHBOARD: '/dashboard',

  // Jobs routes
  JOBS: '/jobs',
  JOBS_DETAIL: (id: string | number) => `/jobs/${id}`,
  JOBS_CREATE: '/jobs/create',
  JOBS_EDIT: (id: string | number) => `/jobs/${id}/edit`,

  // Profile routes
  PROFILE: '/profile',
  PROFILE_EDIT: '/profile/edit',

  // Candidates routes
  CANDIDATES: '/candidates',
  CANDIDATES_DETAIL: (id: string | number) => `/candidates/${id}`,

  // Applications routes
  APPLICATIONS: '/applications',
  APPLICATIONS_DETAIL: (id: string | number) => `/applications/${id}`,

  // Not found
  NOT_FOUND: '/not-found',
} as const;

export type Route = (typeof ROUTES)[keyof typeof ROUTES];
