/**
 * AppRouter — Top-level Route Definitions
 *
 * Registers all feature route modules.
 * Each feature's routes are lazy-loaded (code-split) for optimal performance.
 *
 * Structure mirrors Spring Security's HttpSecurity configuration:
 *   - Public paths (auth/*) → no guard
 *   - Protected paths (dashboard/*, profile/*) → ProtectedRoute guard
 *
 * To add a new feature:
 *   1. Create src/features/my-feature/routes/MyFeatureRoutes.tsx
 *   2. Add a lazy import below
 *   3. Register under the appropriate guard block — done.
 */

import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ROUTES }        from '@/config/constants';
import ProtectedRoute    from '@/routes/ProtectedRoute';
import Spinner           from '@/components/ui/Spinner';

// ── Lazy feature route bundles ────────────────────────────────────────────────
const AuthRoutes = lazy(() => import('@/features/auth/routes/AuthRoutes'));

// Future features (uncomment when you scaffold them):
// const DashboardRoutes = lazy(() => import('@/features/dashboard/routes/DashboardRoutes'));
// const ProfileRoutes   = lazy(() => import('@/features/user-profile/routes/ProfileRoutes'));

// ── Placeholder page for protected demo ───────────────────────────────────────
const DashboardPlaceholder: React.FC = () => (
  <div className="flex min-h-screen items-center justify-center bg-[#0b0f1a]">
    <div className="text-center space-y-3">
      <div className="flex justify-center">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/20">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 text-brand-400" aria-hidden="true">
            <path fillRule="evenodd" d="M2.25 13.5a8.25 8.25 0 0 1 8.25-8.25.75.75 0 0 1 .75.75v6.75H18a.75.75 0 0 1 .75.75 8.25 8.25 0 0 1-16.5 0Z" clipRule="evenodd" />
            <path fillRule="evenodd" d="M12.75 3a.75.75 0 0 1 .75-.75 8.25 8.25 0 0 1 8.25 8.25.75.75 0 0 1-.75.75h-7.5a.75.75 0 0 1-.75-.75V3Z" clipRule="evenodd" />
          </svg>
        </span>
      </div>
      <h1 className="font-display text-2xl font-bold text-white">Dashboard</h1>
      <p className="text-sm text-slate-400">You're authenticated. Scaffold your dashboard feature here.</p>
    </div>
  </div>
);

// ── Router ────────────────────────────────────────────────────────────────────

const AppRouter: React.FC = () => (
  <Suspense
    fallback={
      <div className="flex min-h-screen items-center justify-center bg-[#0b0f1a]">
        <Spinner className="h-8 w-8 text-brand-400" />
      </div>
    }
  >
    <Routes>
      {/* ── Public routes (no auth required) ────────────────────────── */}
      <Route path="/auth/*" element={<AuthRoutes />} />

      {/* ── Protected routes (auth required) ────────────────────────── */}
      <Route element={<ProtectedRoute />}>
        <Route path={ROUTES.DASHBOARD} element={<DashboardPlaceholder />} />
        {/* Future: <Route path="/dashboard/*" element={<DashboardRoutes />} /> */}
        {/* Future: <Route path="/profile/*"   element={<ProfileRoutes />} />   */}
      </Route>

      {/* ── Redirects ─────────────────────────────────────────────────── */}
      {/* Root → login (ProtectedRoute will flip this to /dashboard when authed) */}
      <Route index element={<Navigate to={ROUTES.LOGIN} replace />} />
      <Route path={ROUTES.LOGIN} element={<Navigate to="/auth/login" replace />} />

      {/* 404 */}
      <Route
        path="*"
        element={
          <div className="flex min-h-screen items-center justify-center bg-[#0b0f1a] text-slate-400">
            <p className="font-display text-xl text-white">404 — Page not found</p>
          </div>
        }
      />
    </Routes>
  </Suspense>
);

export default AppRouter;
