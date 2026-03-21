/**
 * Topbar
 *
 * Top navigation bar showing:
 *   - Hamburger menu (mobile only)
 *   - Current page breadcrumb
 *   - User avatar + email
 */

import React from 'react';
import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCurrentUser } from '@/features/auth/store/authSelectors';
import { ROUTES } from '@/config/constants';

interface TopbarProps {
  onMenuClick: () => void;
}

const PAGE_TITLES: Record<string, string> = {
  [ROUTES.DASHBOARD]: 'Overview',
  [ROUTES.ANALYTICS]: 'Analytics',
  [ROUTES.USERS]:     'Users',
  [ROUTES.SETTINGS]:  'Settings',
};

const Topbar: React.FC<TopbarProps> = ({ onMenuClick }) => {
  const location = useLocation();
  const user     = useSelector(selectCurrentUser);
  const title    = PAGE_TITLES[location.pathname] ?? 'Dashboard';

  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b border-white/[0.06] bg-[#0d1117]/80 px-6 backdrop-blur-sm">

      {/* Mobile hamburger */}
      <button
        onClick={onMenuClick}
        className="rounded-lg p-1.5 text-slate-400 transition-colors hover:text-white lg:hidden"
        aria-label="Open menu"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path fillRule="evenodd" d="M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm0 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
        </svg>
      </button>

      {/* Page title */}
      <h1 className="font-display text-lg font-semibold text-white">{title}</h1>

      {/* Right side */}
      <div className="ml-auto flex items-center gap-3">

        {/* Notification bell (placeholder) */}
        <button
          className="relative rounded-lg p-1.5 text-slate-400 transition-colors hover:text-white"
          aria-label="Notifications"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
            <path fillRule="evenodd" d="M5.25 9a6.75 6.75 0 0 1 13.5 0v.75c0 2.123.8 4.057 2.118 5.52a.75.75 0 0 1-.297 1.206c-1.544.57-3.16.99-4.831 1.243a3.75 3.75 0 1 1-7.48 0 24.585 24.585 0 0 1-4.831-1.244.75.75 0 0 1-.298-1.205A8.217 8.217 0 0 0 5.25 9.75V9Zm4.502 8.9a2.25 2.25 0 1 0 4.496 0 25.057 25.057 0 0 1-4.496 0Z" clipRule="evenodd" />
          </svg>
          {/* Notification dot */}
          <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-brand-400" />
        </button>

        {/* Divider */}
        <div className="h-6 w-px bg-white/10" />

        {/* User avatar */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500/20 text-sm font-semibold text-brand-400">
            {user?.email.charAt(0).toUpperCase() ?? '?'}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-white leading-none">
              {user?.email ?? 'User'}
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              {user?.roles[0] ?? 'Member'}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
