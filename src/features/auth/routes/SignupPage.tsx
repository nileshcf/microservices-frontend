/**
 * SignupPage
 *
 * Mirrors LoginPage aesthetic: deep navy canvas, ambient glow orbs,
 * Playfair Display headline, glass card.
 * Composes SignupForm — all field logic lives inside SignupForm.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import SignupForm   from '@/features/auth/components/SignupForm';
import { env }     from '@/config/env';
import { ROUTES }  from '@/config/constants';

const SignupPage: React.FC = () => {
  return (
    <div className="relative flex min-h-screen w-full overflow-hidden bg-[#0b0f1a]">

      {/* ── Ambient background orbs ───────────────────────────────────── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -left-32 -top-32 h-[520px] w-[520px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #6366f1 0%, transparent 70%)', filter: 'blur(80px)' }}
        />
        <div
          className="absolute -bottom-40 -right-20 h-[480px] w-[480px] rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #818cf8 0%, transparent 70%)', filter: 'blur(100px)' }}
        />
        <div
          className="absolute left-1/2 top-1/2 h-[300px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-10"
          style={{ background: 'radial-gradient(ellipse, #c7d2fe 0%, transparent 70%)', filter: 'blur(60px)' }}
        />
        {/* Grain texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            backgroundRepeat: 'repeat',
            backgroundSize: '180px 180px',
          }}
        />
      </div>

      <div className="relative z-10 flex w-full">

        {/* LEFT — Branding panel (hidden on mobile) */}
        <aside className="hidden lg:flex lg:w-1/2 flex-col justify-between p-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 shadow-glow">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="h-5 w-5" aria-hidden="true">
                <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="font-display text-lg font-semibold tracking-tight text-white">
              {env.APP_NAME}
            </span>
          </div>

          {/* Headline */}
          <div className="animate-fade-up space-y-6" style={{ animationDelay: '0.1s' }}>
            <h1 className="font-display text-5xl font-bold leading-tight text-white">
              Join us<br />
              <span className="text-brand-400">today.</span>
            </h1>
            <p className="max-w-sm text-base leading-relaxed text-slate-400">
              Create your account in seconds. Enterprise-grade security
              from the moment you sign up.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {['Free to Start', 'No Credit Card', 'Instant Access'].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300 backdrop-blur-sm"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} {env.APP_NAME}. All rights reserved.
          </p>
        </aside>

        {/* RIGHT — Form panel */}
        <main className="flex w-full items-center justify-center p-6 lg:w-1/2 lg:p-16">
          <div
            className="w-full max-w-md animate-fade-up rounded-2xl border border-white/[0.08] bg-white/[0.04] backdrop-blur-xl p-8 shadow-card-lg"
            style={{ animationDelay: '0.15s' }}
          >
            {/* Mobile logo */}
            <div className="mb-8 flex items-center gap-2 lg:hidden">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="h-4 w-4" aria-hidden="true">
                  <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="font-display text-base font-semibold text-white">{env.APP_NAME}</span>
            </div>

            {/* Card header */}
            <div className="mb-8 space-y-1">
              <h2 className="font-display text-2xl font-bold text-white">
                Create your account
              </h2>
              <p className="text-sm text-slate-400">
                Fill in the details below to get started.
              </p>
            </div>

            {/* Form — all field logic inside SignupForm */}
            <SignupForm />

            <p className="mt-6 text-center text-xs text-slate-500">
              Already have an account?{' '}
              <Link
                to={ROUTES.LOGIN}
                className="font-medium text-brand-400 transition-colors hover:text-brand-300"
              >
                Sign in instead
              </Link>
            </p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default SignupPage;
