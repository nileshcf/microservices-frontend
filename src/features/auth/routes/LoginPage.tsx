/**
 * LoginPage
 *
 * The fully assembled login screen. Composes:
 *   - Visual branding / ambient background
 *   - LoginForm (form logic + Redux dispatch)
 *
 * Aesthetic direction: "Refined luxury" — deep navy canvas, warm cream card,
 * Playfair Display headline, subtle grain texture, soft glowing orbs.
 * Deliberately restrained to feel trustworthy and enterprise-grade.
 */

import React from 'react';
import LoginForm from '@/features/auth/components/LoginForm';
import { env } from '@/config/env';

const LoginPage: React.FC = () => {
  return (
    <div className="relative flex min-h-screen w-full overflow-hidden bg-[#0b0f1a]">

      {/* ── Ambient background orbs ───────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 overflow-hidden
        "
      >
        {/* Top-left warm glow */}
        <div
          className="absolute -left-32 -top-32 h-[520px] w-[520px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, #6366f1 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
        {/* Bottom-right cool glow */}
        <div
          className="absolute -bottom-40 -right-20 h-[480px] w-[480px] rounded-full opacity-15"
          style={{
            background: 'radial-gradient(circle, #818cf8 0%, transparent 70%)',
            filter: 'blur(100px)',
          }}
        />
        {/* Centre subtle highlight */}
        <div
          className="absolute left-1/2 top-1/2 h-[300px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-10"
          style={{
            background: 'radial-gradient(ellipse, #c7d2fe 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />

        {/* Fine noise grain overlay for depth */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            backgroundRepeat: 'repeat',
            backgroundSize: '180px 180px',
          }}
        />
      </div>

      {/* ── Split layout: left brand panel + right form ────────────────── */}
      <div className="relative z-10 flex w-full">

        {/* LEFT — Branding panel (hidden on mobile) */}
        <aside className="hidden lg:flex lg:w-1/2 flex-col justify-between p-16">
          {/* Logo mark */}
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 shadow-glow">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="white"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <span className="font-display text-lg font-semibold tracking-tight text-white">
              {env.APP_NAME}
            </span>
          </div>

          {/* Headline copy */}
          <div className="animate-fade-up space-y-6" style={{ animationDelay: '0.1s' }}>
            <h1 className="font-display text-5xl font-bold leading-tight text-white">
              Your work,<br />
              <span className="text-brand-400">secured.</span>
            </h1>
            <p className="max-w-sm text-base leading-relaxed text-slate-400">
              Enterprise-grade authentication built on industry-standard
              JWT security — protecting your data at every layer.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3 pt-2">
              {['SOC 2 Ready', 'OWASP Compliant', 'AES-256 Encrypted'].map((badge) => (
                <span
                  key={badge}
                  className="
                    inline-flex items-center gap-1.5 rounded-full
                    border border-white/10 bg-white/5 px-3 py-1
                    text-xs font-medium text-slate-300 backdrop-blur-sm
                  "
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Footer */}
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} {env.APP_NAME}. All rights reserved.
          </p>
        </aside>

        {/* RIGHT — Form panel */}
        <main className="flex w-full items-center justify-center p-6 lg:w-1/2 lg:p-16">
          <div
            className="
              w-full max-w-md animate-fade-up rounded-2xl
              border border-white/[0.08]
              bg-white/[0.04] backdrop-blur-xl
              p-8 shadow-card-lg
            "
            style={{ animationDelay: '0.15s' }}
          >
            {/* Mobile logo (visible only on small screens) */}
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
                Welcome back
              </h2>
              <p className="text-sm text-slate-400">
                Sign in to your account to continue.
              </p>
            </div>

            {/* The form — all logic lives inside LoginForm */}
            <LoginForm />

            {/* Divider */}
            <div className="my-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-xs text-slate-500">or</span>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            {/* SSO hint (placeholder — wire up as needed) */}
            <button
              type="button"
              className="
                flex w-full items-center justify-center gap-2.5
                rounded-xl border border-white/10
                bg-white/5 px-4 py-2.5
                text-sm font-medium text-slate-300
                transition-all duration-200
                hover:border-white/20 hover:bg-white/10 hover:text-white
                focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-transparent
              "
            >
              {/* Generic SSO icon */}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                <path fillRule="evenodd" d="M9 2.25a.75.75 0 0 1 .75.75v1.506a49.38 49.38 0 0 1 5.343.371.75.75 0 1 1-.186 1.489c-.66-.083-1.323-.151-1.99-.206v13.58c.528.053 1.049.124 1.568.207a.75.75 0 0 1-.234 1.482l-.714-.113a49.38 49.38 0 0 1-5.343-.371.75.75 0 0 1 .186-1.49c.66.084 1.323.152 1.99.207V5.91c-.528-.053-1.049-.124-1.568-.207a.75.75 0 0 1 .234-1.482l.714.113A49.38 49.38 0 0 1 9.75 4.506V3A.75.75 0 0 1 9 2.25Z" clipRule="evenodd" />
              </svg>
              Continue with SSO
            </button>

            <p className="mt-6 text-center text-xs text-slate-500">
              Don't have an account?{' '}
              <a
                href="#"
                className="font-medium text-brand-400 transition-colors hover:text-brand-300"
              >
                Request access
              </a>
            </p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default LoginPage;
