/**
 * SignupForm
 *
 * Fields match the Spring Boot SignupRequest record exactly:
 *   - email       @NotBlank @Email
 *   - password    @NotBlank @Size(min=6)
 *   - username    @NotBlank
 *   - phoneNumber @NotBlank @Size(min=10, max=10)
 *
 * Dispatches signupThunk on submit, redirects to /login on success.
 */

import React from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { signupThunk, clearError }  from '@/features/auth/store/authSlice';
import {
  selectAuthIsLoading,
  selectAuthError,
} from '@/features/auth/store/authSelectors';
import AuthErrorBanner from '@/features/auth/components/AuthErrorBanner';
import Input           from '@/components/ui/Input';
import Button          from '@/components/ui/Button';
import type { SignupRequest } from '@/types/auth.types';
import type { AppDispatch }   from '@/lib/redux/store';
import { ROUTES } from '@/config/constants';

const SignupForm: React.FC = () => {
  const dispatch    = useDispatch<AppDispatch>();
  const navigate    = useNavigate();
  const isLoading   = useSelector(selectAuthIsLoading);
  const serverError = useSelector(selectAuthError);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupRequest>({ mode: 'onTouched' });

  const onSubmit: SubmitHandler<SignupRequest> = async (data) => {
    dispatch(clearError());
    const result = await dispatch(signupThunk(data));
    if (signupThunk.fulfilled.match(result)) {
      navigate(ROUTES.LOGIN, { replace: true });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-5"
      aria-label="Create account form"
    >
      {serverError && (
        <AuthErrorBanner
          message={serverError}
          onDismiss={() => dispatch(clearError())}
        />
      )}

      {/* Username */}
      <Input
        id="username"
        type="text"
        label="Username"
        placeholder="johndoe"
        autoComplete="username"
        autoFocus
        disabled={isLoading}
        error={errors.username?.message}
        {...register('username', {
          required: 'Username is required.',
        })}
      />

      {/* Email */}
      <Input
        id="email"
        type="email"
        label="Email address"
        placeholder="you@company.com"
        autoComplete="email"
        disabled={isLoading}
        error={errors.email?.message}
        {...register('email', {
          required: 'Email is required.',
          pattern: {
            value:   /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Invalid email format.',
          },
        })}
      />

      {/* Phone number */}
      <Input
        id="phoneNumber"
        type="tel"
        label="Phone number"
        placeholder="9876543210"
        autoComplete="tel"
        disabled={isLoading}
        error={errors.phoneNumber?.message}
        {...register('phoneNumber', {
          required:  'Phone number is required.',
          minLength: { value: 10, message: 'Phone number must be exactly 10 digits.' },
          maxLength: { value: 10, message: 'Phone number must be exactly 10 digits.' },
          pattern:   { value: /^[0-9]{10}$/, message: 'Only digits are allowed.' },
        })}
      />

      {/* Password */}
      <Input
        id="password"
        type="password"
        label="Password"
        placeholder="••••••••"
        autoComplete="new-password"
        disabled={isLoading}
        error={errors.password?.message}
        hint="Minimum 6 characters."
        {...register('password', {
          required:  'Password is required.',
          minLength: { value: 6, message: 'Password must be at least 6 characters.' },
        })}
      />

      <Button
        type="submit"
        variant="primary"
        size="lg"
        isLoading={isLoading}
        className="mt-1 w-full"
      >
        Create Account
      </Button>

      <p className="text-center text-sm text-ink-muted">
        Already have an account?{' '}
        <Link
          to={ROUTES.LOGIN}
          className="font-semibold text-brand-950 underline underline-offset-4 hover:text-brand-700"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
};

export default SignupForm;
