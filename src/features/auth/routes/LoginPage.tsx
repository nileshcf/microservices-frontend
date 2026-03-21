/**
 * LoginPage — Nike-style clean white auth page
 *
 * Crisp white canvas, centered card, Space Grotesk typography.
 * Composes LoginForm for all form logic and Redux dispatch.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import LoginForm   from '@/features/auth/components/LoginForm';
import { ROUTES }  from '@/config/constants';

const LoginPage: React.FC = () => {
  return (
    <div className="relative flex min-h-screen w-full overflow-hidden bg-white">

      <div className="relative z-10 flex w-full">

        {/* LEFT — Branding panel (hidden on mobile) */}
        <aside className="hidden lg:flex lg:w-1/2 flex-col justify-between bg-surface-subtle p-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-[-0.04em] uppercase text-brand-950">
              Elevate
            </span>
          </Link>

          {/* Headline */}
          <div className="animate-fade-up space-y-6" style={{ animationDelay: '0.1s' }}>
            <h1 className="text-hero text-brand-950 leading-[0.95]">
              WELCOME<br />
              BACK.
            </h1>
            <p className="max-w-sm text-base leading-relaxed text-ink-muted">
              Sign in to access your account, track orders, and discover
              exclusive member benefits.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {['Free Shipping', 'Exclusive Access', 'Member Rewards'].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-full border border-surface-border bg-white px-3 py-1.5 text-xs font-medium text-brand-900"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-950" />
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <p className="text-xs text-ink-subtle">
            © {new Date().getFullYear()} Elevate. All rights reserved.
          </p>
        </aside>

        {/* RIGHT — Form panel */}
        <main className="flex w-full items-center justify-center p-6 lg:w-1/2 lg:p-16">
          <div
            className="w-full max-w-md animate-fade-up p-8"
            style={{ animationDelay: '0.15s' }}
          >
            {/* Mobile logo */}
            <div className="mb-10 flex items-center gap-2 lg:hidden">
              <Link to="/" className="text-xl font-bold tracking-[-0.04em] uppercase text-brand-950">
                Elevate
              </Link>
            </div>

            {/* Card header */}
            <div className="mb-8 space-y-2">
              <h2 className="text-title text-brand-950">
                Sign in to your account
              </h2>
              <p className="text-sm text-ink-muted">
                Enter your credentials to continue.
              </p>
            </div>

            {/* Form */}
            <LoginForm />

            {/* Divider */}
            <div className="my-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-surface-border" />
              <span className="text-xs text-ink-subtle">or</span>
              <div className="h-px flex-1 bg-surface-border" />
            </div>

            {/* SSO placeholder */}
            <button
              type="button"
              className="flex w-full items-center justify-center gap-2.5 rounded-full border-2 border-surface-border bg-white px-4 py-3 text-sm font-semibold text-brand-950 transition-all duration-200 hover:border-brand-950 hover:bg-surface-subtle focus:outline-none focus:ring-2 focus:ring-brand-950 focus:ring-offset-2"
            >
              Continue with SSO
            </button>

            {/* Signup link */}
            <p className="mt-8 text-center text-sm text-ink-muted">
              Not a member?{' '}
              <Link
                to={ROUTES.SIGNUP}
                className="font-semibold text-brand-950 underline underline-offset-4 hover:text-brand-700"
              >
                Join Us
              </Link>
            </p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default LoginPage;
