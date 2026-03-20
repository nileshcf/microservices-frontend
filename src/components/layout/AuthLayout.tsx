/**
 * AuthLayout
 *
 * Wrapper layout for all auth-related pages (login, register, etc.).
 * Provides the full-screen canvas; the page component fills it with its own
 * visual design. This keeps page components self-contained while sharing
 * common structural concerns (e.g., html semantics, skip-nav link).
 */

import React from 'react';

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => (
  <>
    {/* Accessibility: skip to main content */}
    <a
      href="#main-content"
      className="
        sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4
        focus:z-50 focus:rounded-lg focus:bg-brand-600 focus:px-3 focus:py-2
        focus:text-sm focus:text-white focus:shadow-lg
      "
    >
      Skip to main content
    </a>

    <div id="main-content" className="contents">
      {children}
    </div>
  </>
);

export default AuthLayout;
