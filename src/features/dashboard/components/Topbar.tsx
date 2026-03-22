/**
 * Topbar — Clean white dashboard top bar
 */

import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCurrentUser } from '@/features/auth/store/authSelectors';
import { selectUserProfile } from '@/features/user/store/userSelectors';
import { ROUTES } from '@/config/constants';

interface TopbarProps {
  onMenuClick: () => void;
}

const PAGE_TITLES: Record<string, string> = {
  [ROUTES.DASHBOARD]: 'Overview',
  [ROUTES.ANALYTICS]: 'Analytics',
  [ROUTES.USERS]:     'Users',
  [ROUTES.SETTINGS]:  'Settings',
  [ROUTES.PROFILE]:   'Profile',
};

const Topbar: React.FC<TopbarProps> = ({ onMenuClick }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const user     = useSelector(selectCurrentUser);
  const profile  = useSelector(selectUserProfile);
  const title    = PAGE_TITLES[location.pathname] ?? 'Dashboard';

  const displayName = profile?.name || profile?.username || user?.email || 'User';
  const initial     = (profile?.name || profile?.username || user?.email || '?').charAt(0).toUpperCase();

  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b border-surface-border bg-white px-6">

      {/* Mobile hamburger */}
      <button
        onClick={onMenuClick}
        className="rounded-lg p-1.5 text-ink-muted transition-colors hover:text-brand-950 lg:hidden"
        aria-label="Open menu"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path fillRule="evenodd" d="M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm0 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
        </svg>
      </button>

      {/* Page title */}
      <h1 className="text-lg font-semibold text-brand-950">{title}</h1>

      {/* Right side */}
      <div className="ml-auto flex items-center gap-3">

        {/* Notification bell */}
        <button
          className="relative rounded-lg p-1.5 text-ink-muted transition-colors hover:text-brand-950"
          aria-label="Notifications"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
            <path fillRule="evenodd" d="M5.25 9a6.75 6.75 0 0 1 13.5 0v.75c0 2.123.8 4.057 2.118 5.52a.75.75 0 0 1-.297 1.206c-1.544.57-3.16.99-4.831 1.243a3.75 3.75 0 1 1-7.48 0 24.585 24.585 0 0 1-4.831-1.244.75.75 0 0 1-.298-1.205A8.217 8.217 0 0 0 5.25 9.75V9Zm4.502 8.9a2.25 2.25 0 1 0 4.496 0 25.057 25.057 0 0 1-4.496 0Z" clipRule="evenodd" />
          </svg>
          <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-accent" />
        </button>

        {/* Divider */}
        <div className="h-6 w-px bg-surface-border" />

        {/* User avatar — clickable to profile */}
        <button
          onClick={() => navigate(ROUTES.PROFILE)}
          className="flex items-center gap-2.5 rounded-xl px-2 py-1 -mx-2 transition-colors hover:bg-surface-subtle"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-950 text-sm font-semibold text-white">
            {initial}
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-sm font-medium text-brand-950 leading-none">
              {displayName}
            </p>
            <p className="mt-0.5 text-xs text-ink-subtle">
              {profile?.roles[0] ? profile.roles[0].replace('ROLE_', '') : user?.roles[0] ?? 'Member'}
            </p>
          </div>
        </button>
      </div>
    </header>
  );
};

export default Topbar;
