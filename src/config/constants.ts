/**
 * Application-wide constants.
 *
 * Centralising strings here means a single diff when values need updating
 * across many import sites — familiar to Java developers as the equivalent
 * of a static final constants class.
 */

/** Client-side route paths — mirrors Spring Security permit-all / secured lists */
export const ROUTES = {
  ROOT:       '/',
  LOGIN:      '/login',
  DASHBOARD:  '/dashboard',
  PROFILE:    '/profile',
  FORBIDDEN:  '/403',
  NOT_FOUND:  '/404',
} as const;

/** Spring Boot API endpoint paths (appended to axios baseURL) */
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN:   '/auth/login',
    LOGOUT:  '/auth/logout',
    REFRESH: '/auth/refresh',
    ME:      '/auth/me',
  },
} as const;
