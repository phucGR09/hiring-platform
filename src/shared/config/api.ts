import { env } from './env';

const API_BASE = env.apiBaseUrl;

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: `${API_BASE}/auth/login`,
    SIGNUP: `${API_BASE}/auth/signup`,
    LOGOUT: `${API_BASE}/auth/logout`,
    REFRESH: `${API_BASE}/auth/refresh`,
    FORGOT_PASSWORD: `${API_BASE}/auth/forgot-password`,
    RESET_PASSWORD: `${API_BASE}/auth/reset-password`,
    ME: `${API_BASE}/auth/me`,
  },

  JOBS: {
    LIST: `${API_BASE}/jobs`,
    CREATE: `${API_BASE}/jobs`,
    DETAIL: (id: string | number) => `${API_BASE}/jobs/${id}`,
    UPDATE: (id: string | number) => `${API_BASE}/jobs/${id}`,
    DELETE: (id: string | number) => `${API_BASE}/jobs/${id}`,
    SEARCH: `${API_BASE}/jobs/search`,
  },

  PROFILE: {
    GET: `${API_BASE}/profile`,
    UPDATE: `${API_BASE}/profile`,
    UPLOAD_AVATAR: `${API_BASE}/profile/avatar`,
  },

  CANDIDATES: {
    LIST: `${API_BASE}/candidates`,
    DETAIL: (id: string | number) => `${API_BASE}/candidates/${id}`,
    GET_BY_JOB: (jobId: string | number) => `${API_BASE}/candidates?jobId=${jobId}`,
  },

  APPLICATIONS: {
    LIST: `${API_BASE}/applications`,
    CREATE: `${API_BASE}/applications`,
    DETAIL: (id: string | number) => `${API_BASE}/applications/${id}`,
    UPDATE: (id: string | number) => `${API_BASE}/applications/${id}`,
    CANCEL: (id: string | number) => `${API_BASE}/applications/${id}/cancel`,
  },
} as const;

export type ApiEndpoint = string;
