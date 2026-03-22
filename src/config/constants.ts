/**
 * Application-wide route and API constants.
 */

export const ROUTES = {
  ROOT: '/',
  HOME: '/',

  // ── Auth ──────────────────────────────────────────────────────────
  LOGIN: '/auth/login',
  SIGNUP: '/auth/signup',

  // ── Dashboard ─────────────────────────────────────────────────────
  DASHBOARD: '/dashboard',
  ANALYTICS: '/dashboard/analytics',
  USERS: '/dashboard/users',
  SETTINGS: '/dashboard/settings',
  PROFILE: '/dashboard/profile',
} as const;

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: 'user/auth/login',
    SIGNUP: 'user/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
  },
  USER: {
    ME: 'user/me',
  },
} as const;
