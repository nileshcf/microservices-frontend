/**
 * AppRouter — Top-level Route Definitions
 *
 * Public:    /            → HomePage         (storefront landing)
 * Public:    /auth/*      → AuthRoutes       (login, signup)
 * Protected: /dashboard/* → DashboardRoutes  (overview, analytics, users, settings)
 */

import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from '@/routes/ProtectedRoute';
import Spinner        from '@/components/ui/Spinner';

// ── Feature route bundles (lazy / code-split) ─────────────────────────────────
const HomePage        = lazy(() => import('@/features/home/HomePage'));
const AuthRoutes      = lazy(() => import('@/features/auth/routes/AuthRoutes'));
const DashboardRoutes = lazy(() => import('@/features/dashboard/routes/DashboardRoutes'));

// ── Full-screen loading fallback ──────────────────────────────────────────────
const FullScreenSpinner: React.FC = () => (
  <div className="flex min-h-screen items-center justify-center bg-white">
    <Spinner className="h-8 w-8 text-brand-950" />
  </div>
);

// ── Router ────────────────────────────────────────────────────────────────────
const AppRouter: React.FC = () => (
  <Suspense fallback={<FullScreenSpinner />}>
    <Routes>

      {/* ── Public: storefront homepage ────────────────────────── */}
      <Route index element={<HomePage />} />

      {/* ── Public: auth routes (login, signup) ────────────────── */}
      <Route path="/auth/*" element={<AuthRoutes />} />

      {/* ── Protected routes (auth required) ──────────────────── */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard/*" element={<DashboardRoutes />} />
      </Route>

      {/* ── 404 ────────────────────────────────────────────────── */}
      <Route
        path="*"
        element={
          <div className="flex min-h-screen items-center justify-center bg-white">
            <div className="text-center space-y-2">
              <p className="text-hero font-bold text-brand-950">404</p>
              <p className="text-ink-muted text-sm">Page not found.</p>
            </div>
          </div>
        }
      />

    </Routes>
  </Suspense>
);

export default AppRouter;
