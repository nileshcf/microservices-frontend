/**
 * OverviewPage — White-theme dashboard overview
 */

import React from 'react';
import { useSelector } from 'react-redux';
import { selectCurrentUser } from '@/features/auth/store/authSelectors';
import { selectUserProfile } from '@/features/user/store/userSelectors';
import StatCard       from '@/features/dashboard/components/StatCard';
import RecentActivity from '@/features/dashboard/components/RecentActivity';

// ── Icon helpers ──────────────────────────────────────────────────────────────

const UsersIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
    <path d="M4.5 6.375a4.125 4.125 0 1 1 8.25 0 4.125 4.125 0 0 1-8.25 0ZM14.25 8.625a3.375 3.375 0 1 1 6.75 0 3.375 3.375 0 0 1-6.75 0ZM1.5 19.125a7.125 7.125 0 0 1 14.25 0v.003l-.001.119a.75.75 0 0 1-.363.63 13.067 13.067 0 0 1-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 0 1-.364-.63l-.001-.122ZM17.25 19.128l-.001.144a2.25 2.25 0 0 1-.233.96 10.088 10.088 0 0 0 5.06-1.01.75.75 0 0 0 .42-.643 4.875 4.875 0 0 0-6.957-4.611 8.586 8.586 0 0 1 1.71 5.157v.003Z" />
  </svg>
);

const ShieldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
    <path fillRule="evenodd" d="M12.516 2.17a.75.75 0 0 0-1.032 0 11.209 11.209 0 0 1-7.877 3.08.75.75 0 0 0-.722.515A12.74 12.74 0 0 0 2.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 0 0 .374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 0 0-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08Zm3.094 8.016a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
  </svg>
);

const KeyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
    <path fillRule="evenodd" d="M15.75 1.5a6.75 6.75 0 0 0-6.651 7.906c.067.39-.032.717-.221.906l-6.5 6.499a3 3 0 0 0-.878 2.121v2.818c0 .414.336.75.75.75H6a.75.75 0 0 0 .75-.75v-1.5h1.5A.75.75 0 0 0 9 19.5V18h1.5a.75.75 0 0 0 .53-.22l2.658-2.658c.19-.189.517-.288.906-.22A6.75 6.75 0 1 0 15.75 1.5Zm0 3a.75.75 0 0 0 0 1.5A2.25 2.25 0 0 1 18 8.25a.75.75 0 0 0 1.5 0 3.75 3.75 0 0 0-3.75-3.75Z" clipRule="evenodd" />
  </svg>
);

const ActivityIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
    <path fillRule="evenodd" d="M2.25 13.5a8.25 8.25 0 0 1 8.25-8.25.75.75 0 0 1 .75.75v6.75H18a.75.75 0 0 1 .75.75 8.25 8.25 0 0 1-16.5 0Z" clipRule="evenodd" />
    <path fillRule="evenodd" d="M12.75 3a.75.75 0 0 1 .75-.75 8.25 8.25 0 0 1 8.25 8.25.75.75 0 0 1-.75.75h-7.5a.75.75 0 0 1-.75-.75V3Z" clipRule="evenodd" />
  </svg>
);

// ── Page ──────────────────────────────────────────────────────────────────────

const OverviewPage: React.FC = () => {
  const user    = useSelector(selectCurrentUser);
  const profile = useSelector(selectUserProfile);

  const displayName = profile?.name || profile?.username || user?.email?.split('@')[0] || 'there';

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="space-y-8 animate-fade-up">

      {/* Welcome banner */}
      <div className="rounded-2xl border border-surface-border bg-white px-6 py-5">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-xl font-bold text-brand-950">
              {greeting()}, {displayName} 👋
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Here's what's happening with your account today.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-medium text-emerald-700">All systems operational</span>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Users"
          value="2,847"
          delta="12% from last month"
          trend="up"
          color="brand"
          icon={<UsersIcon />}
        />
        <StatCard
          label="Active Sessions"
          value="142"
          delta="3% from yesterday"
          trend="up"
          color="green"
          icon={<ActivityIcon />}
        />
        <StatCard
          label="Security Score"
          value="98%"
          delta="Excellent"
          trend="neutral"
          color="amber"
          icon={<ShieldIcon />}
        />
        <StatCard
          label="API Calls Today"
          value="48.2k"
          delta="8% from yesterday"
          trend="down"
          color="red"
          icon={<KeyIcon />}
        />
      </div>

      {/* Bottom row: activity + profile card */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

        {/* Activity feed — 2 cols */}
        <div className="lg:col-span-2">
          <RecentActivity />
        </div>

        {/* Account info — 1 col */}
        <div className="rounded-2xl border border-surface-border bg-white p-5">
          <h2 className="mb-4 text-sm font-semibold text-brand-950">Account Details</h2>

          <div className="flex flex-col items-center gap-3 pb-4 border-b border-surface-border">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-950 text-2xl font-bold text-white">
              {(profile?.name || profile?.username || user?.email || '?').charAt(0).toUpperCase()}
            </div>
            <div className="text-center">
              <p className="font-medium text-brand-950">{profile?.name || profile?.username || user?.email || '—'}</p>
              <p className="text-xs text-ink-subtle mt-0.5">@{profile?.username || user?.email?.split('@')[0] || '—'}</p>
            </div>
          </div>

          <dl className="mt-4 space-y-3">
            {[
              { label: 'Username',  value: profile?.username || '—' },
              { label: 'Email',     value: profile?.email || user?.email || '—' },
              { label: 'Phone',     value: profile?.phoneNumber?.toString() || '—' },
              { label: 'Role',      value: (profile?.roles[0] || user?.roles[0] || '—').replace('ROLE_', '') },
              { label: 'Member since', value: (profile?.createdAt || user?.createdAt)
                  ? new Date(profile?.createdAt || user?.createdAt || '').toLocaleDateString()
                  : 'N/A'
              },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between gap-2">
                <dt className="text-xs text-ink-subtle">{label}</dt>
                <dd className="text-xs font-medium text-brand-900 text-right truncate max-w-[140px]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
};

export default OverviewPage;
