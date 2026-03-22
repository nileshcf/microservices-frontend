/**
 * DashboardRoutes — Feature-level sub-router
 *
 * Mounts DashboardLayout as the persistent shell, then renders
 * each page inside its <Outlet />.
 *
 *   /dashboard           → OverviewPage
 *   /dashboard/analytics → AnalyticsPage
 *   /dashboard/users     → UsersPage
 *   /dashboard/settings  → SettingsPage
 */

import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from '@/features/dashboard/components/DashboardLayout';
import Spinner         from '@/components/ui/Spinner';

// Lazy-load each page for code splitting
const OverviewPage   = lazy(() => import('@/features/dashboard/routes/OverviewPage'));
const AnalyticsPage  = lazy(() =>
  import('@/features/dashboard/routes/PlaceholderPages').then((m) => ({ default: m.AnalyticsPage }))
);
const UsersPage      = lazy(() =>
  import('@/features/dashboard/routes/PlaceholderPages').then((m) => ({ default: m.UsersPage }))
);
const SettingsPage   = lazy(() =>
  import('@/features/dashboard/routes/PlaceholderPages').then((m) => ({ default: m.SettingsPage }))
);
const ProfilePage    = lazy(() => import('@/features/user/routes/ProfilePage'));

const PageSpinner: React.FC = () => (
  <div className="flex h-64 items-center justify-center">
    <Spinner className="h-7 w-7 text-brand-400" />
  </div>
);

const withSuspense = (Component: React.ComponentType) => (
  <Suspense fallback={<PageSpinner />}>
    <Component />
  </Suspense>
);

const DashboardRoutes: React.FC = () => (
  <Routes>
    <Route element={<DashboardLayout />}>
      <Route index                  element={withSuspense(OverviewPage)}  />
      <Route path="analytics"       element={withSuspense(AnalyticsPage)} />
      <Route path="users"           element={withSuspense(UsersPage)}     />
      <Route path="settings"        element={withSuspense(SettingsPage)}  />
      <Route path="profile"         element={withSuspense(ProfilePage)}   />
      <Route path="*" element={<Navigate to="/dashboard" replace />}      />
    </Route>
  </Routes>
);

export default DashboardRoutes;
