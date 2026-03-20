/**
 * AuthRoutes — Feature-level sub-router
 *
 * Owns every route that belongs to the auth domain: /login, /register, etc.
 * Registered once in the global AppRouter via a wildcard match so that
 * adding new auth paths (e.g., /forgot-password) never touches AppRouter.
 *
 * Java analogy: equivalent to a `@RequestMapping("/auth")` controller that
 * handles all auth-related HTTP paths.
 */

import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AuthLayout from '@/components/layout/AuthLayout';
import Spinner    from '@/components/ui/Spinner';

// Lazy-load page components — code-split per route for optimal bundle size
const LoginPage = lazy(() => import('@/features/auth/routes/LoginPage'));

const AuthRoutes: React.FC = () => (
  <AuthLayout>
    <Suspense fallback={<Spinner className="h-8 w-8 text-brand-500" />}>
      <Routes>
        <Route path="login" element={<LoginPage />} />
        {/* Future: <Route path="register"       element={<RegisterPage />} /> */}
        {/* Future: <Route path="forgot-password" element={<ForgotPasswordPage />} /> */}

        {/* Redirect /auth → /auth/login */}
        <Route index element={<Navigate to="login" replace />} />
      </Routes>
    </Suspense>
  </AuthLayout>
);

export default AuthRoutes;
