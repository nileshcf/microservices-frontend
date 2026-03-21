/**
 * SignupPage — Nike-style clean white auth page
 *
 * Mirrors LoginPage aesthetic: crisp white canvas, Space Grotesk.
 * Composes SignupForm — all field logic lives inside SignupForm.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import SignupForm from '@/features/auth/components/SignupForm';

const SignupPage: React.FC = () => {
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
              BECOME<br />
              A MEMBER.
            </h1>
            <p className="max-w-sm text-base leading-relaxed text-ink-muted">
              Create your free account and unlock exclusive member benefits,
              early product access, and much more.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {['Free to Join', 'No Credit Card', 'Instant Access'].map((badge) => (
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
                Create your account
              </h2>
              <p className="text-sm text-ink-muted">
                Fill in the details below to get started.
              </p>
            </div>

            {/* Form — all field logic inside SignupForm */}
            <SignupForm />
          </div>
        </main>
      </div>
    </div>
  );
};

export default SignupPage;
