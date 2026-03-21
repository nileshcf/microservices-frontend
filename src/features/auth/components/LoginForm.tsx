/**
 * LoginForm
 *
 * The primary authentication UI component.
 * - Validates with React Hook Form (no external resolver needed for simple rules)
 * - Dispatches loginThunk on submit
 * - Redirects to /dashboard on success
 * - Displays server-side errors via AuthErrorBanner
 */

import React, { useEffect } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { loginThunk, clearError }    from '@/features/auth/store/authSlice';
import {
  selectAuthIsLoading,
  selectAuthError,
  selectIsAuthenticated,
} from '@/features/auth/store/authSelectors';
import AuthErrorBanner from '@/features/auth/components/AuthErrorBanner';
import Input           from '@/components/ui/Input';
import Button          from '@/components/ui/Button';
import type { LoginRequest } from '@/types/auth.types';
import type { AppDispatch } from '@/lib/redux/store';
import { ROUTES } from '@/config/constants';

// ── Component ─────────────────────────────────────────────────────────────────

const LoginForm: React.FC = () => {
  const dispatch        = useDispatch<AppDispatch>();
  const navigate        = useNavigate();
  const isLoading       = useSelector(selectAuthIsLoading);
  const serverError     = useSelector(selectAuthError);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  // Clear any stale loading/error state when the page mounts
  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  // If already authenticated (e.g. page refresh), redirect immediately
  useEffect(() => {
    if (isAuthenticated) {
      navigate(ROUTES.DASHBOARD, { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginRequest>({ mode: 'onTouched' });

  const onSubmit: SubmitHandler<LoginRequest> = async (data) => {
    dispatch(clearError());
    const result = await dispatch(loginThunk(data));
    if (loginThunk.fulfilled.match(result)) {
      navigate(ROUTES.DASHBOARD, { replace: true });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-5"
      aria-label="Sign in form"
    >
      {/* Server error */}
      {serverError && (
        <AuthErrorBanner
          message={serverError}
          onDismiss={() => dispatch(clearError())}
        />
      )}

      {/* Email field */}
      <Input
        id="email"
        type="email"
        label="Email address"
        placeholder="you@company.com"
        autoComplete="email"
        autoFocus
        disabled={isLoading}
        error={errors.email?.message}
        {...register('email', {
          required: 'Email is required.',
          pattern: {
            value:   /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Please enter a valid email address.',
          },
        })}
      />

      {/* Password field */}
      <Input
        id="password"
        type="password"
        label="Password"
        placeholder="••••••••"
        autoComplete="current-password"
        disabled={isLoading}
        error={errors.password?.message}
        {...register('password', {
          required:  'Password is required.',
          minLength: { value: 6, message: 'Password must be at least 6 characters.' },
        })}
      />

      {/* Forgot password — passive link, no Redux interaction needed */}
      <div className="flex justify-end -mt-2">
        <a
          href="#"
          className="
            text-xs font-medium text-brand-950
            transition-colors hover:text-brand-700
            focus:outline-none focus:underline
            underline underline-offset-4
          "
        >
          Forgot password?
        </a>
      </div>

      {/* Submit */}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        isLoading={isLoading}
        className="mt-1 w-full"
      >
        Sign In
      </Button>
    </form>
  );
};

export default LoginForm;
