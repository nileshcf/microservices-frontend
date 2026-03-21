/**
 * AuthRoutes — Feature-level sub-router
 *
 * Owns every route in the auth domain:
 *   /auth/login   → LoginPage
 *   /auth/signup  → SignupPage
 */

import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AuthLayout from '@/components/layout/AuthLayout';
import Spinner    from '@/components/ui/Spinner';

const LoginPage  = lazy(() => import('@/features/auth/routes/LoginPage'));
const SignupPage = lazy(() => import('@/features/auth/routes/SignupPage'));

const AuthRoutes: React.FC = () => (
  <AuthLayout>
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center bg-[#0b0f1a]">
        <Spinner className="h-8 w-8 text-brand-500" />
      </div>
    }>
      <Routes>
        <Route path="login"  element={<LoginPage />} />
        <Route path="signup" element={<SignupPage />} />
        <Route index element={<Navigate to="login" replace />} />
      </Routes>
    </Suspense>
  </AuthLayout>
);

export default AuthRoutes;
