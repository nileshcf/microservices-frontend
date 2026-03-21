/**
 * AppRouter — Top-level Route Definitions
 *
 * Public:    /auth/*      → AuthRoutes      (login, signup)
 * Protected: /dashboard/* → DashboardRoutes (overview, analytics, users, settings)
 *
 * Adding a new feature:
 *   1. Scaffold src/features/my-feature/routes/MyFeatureRoutes.tsx
 *   2. Lazy-import below
 *   3. Add a <Route> inside the ProtectedRoute block — done.
 */

import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ROUTES }     from '@/config/constants';
import ProtectedRoute from '@/routes/ProtectedRoute';
import Spinner        from '@/components/ui/Spinner';

// ── Feature route bundles (lazy / code-split) ─────────────────────────────────
const AuthRoutes      = lazy(() => import('@/features/auth/routes/AuthRoutes'));
const DashboardRoutes = lazy(() => import('@/features/dashboard/routes/DashboardRoutes'));

// ── Full-screen loading fallback ──────────────────────────────────────────────
const FullScreenSpinner: React.FC = () => (
  <div className="flex min-h-screen items-center justify-center bg-[#0b0f1a]">
    <Spinner className="h-8 w-8 text-brand-400" />
  </div>
);

// ── Router ────────────────────────────────────────────────────────────────────
const AppRouter: React.FC = () => (
  <Suspense fallback={<FullScreenSpinner />}>
    <Routes>

      {/* ── Public routes (no auth required) ──────────────────────── */}
      <Route path="/auth/*" element={<AuthRoutes />} />

      {/* ── Protected routes (auth required) ──────────────────────── */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard/*" element={<DashboardRoutes />} />
        {/* Future: <Route path="/profile/*" element={<ProfileRoutes />} /> */}
      </Route>

      {/* ── Root → login ───────────────────────────────────────────── */}
      <Route index element={<Navigate to={ROUTES.LOGIN} replace />} />

      {/* ── 404 ────────────────────────────────────────────────────── */}
      <Route
        path="*"
        element={
          <div className="flex min-h-screen items-center justify-center bg-[#0b0f1a]">
            <div className="text-center space-y-2">
              <p className="font-display text-6xl font-bold text-brand-500">404</p>
              <p className="text-slate-400">Page not found.</p>
            </div>
          </div>
        }
      />

    </Routes>
  </Suspense>
);

export default AppRouter;
