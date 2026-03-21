/**
 * Application-wide route and API constants.
 */

export const ROUTES = {
  ROOT:       '/',

  // ── Auth ──────────────────────────────────────────────────────────
  LOGIN:      'user/auth/login',
  SIGNUP:     'user/auth/register',

  // ── Dashboard ─────────────────────────────────────────────────────
  DASHBOARD:  '/dashboard',
  ANALYTICS:  '/dashboard/analytics',
  USERS:      '/dashboard/users',
  SETTINGS:   '/dashboard/settings',
} as const;

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN:   'user/auth/login',
    SIGNUP:  'user/auth/register',
    LOGOUT:  '/auth/logout',
    REFRESH: '/auth/refresh',
    ME:      '/auth/me',
  },
} as const;
