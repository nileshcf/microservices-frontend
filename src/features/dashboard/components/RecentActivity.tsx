/**
 * RecentActivity — White-theme activity feed
 */

import React from 'react';

interface ActivityItem {
  id:          number;
  description: string;
  time:        string;
  type:        'login' | 'update' | 'create' | 'delete';
}

const MOCK_ACTIVITY: ActivityItem[] = [
  { id: 1, description: 'Successful login from Chrome / Windows',  time: '2 min ago',  type: 'login'  },
  { id: 2, description: 'Password updated successfully',           time: '1 hr ago',   type: 'update' },
  { id: 3, description: 'New user account created',                time: '3 hrs ago',  type: 'create' },
  { id: 4, description: 'Session expired — re-authenticated',      time: '5 hrs ago',  type: 'login'  },
  { id: 5, description: 'Profile information updated',             time: '1 day ago',  type: 'update' },
  { id: 6, description: 'API key generated',                       time: '2 days ago', type: 'create' },
];

const typeStyles: Record<ActivityItem['type'], { dot: string }> = {
  login:  { dot: 'bg-brand-950' },
  update: { dot: 'bg-amber-500' },
  create: { dot: 'bg-emerald-500' },
  delete: { dot: 'bg-red-500' },
};

const RecentActivity: React.FC = () => (
  <div className="rounded-2xl border border-surface-border bg-white p-5">
    <h2 className="mb-4 text-sm font-semibold text-brand-950">Recent Activity</h2>

    <ul className="space-y-3">
      {MOCK_ACTIVITY.map((item) => {
        const style = typeStyles[item.type];
        return (
          <li key={item.id} className="flex items-start gap-3">
            <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${style.dot}`} />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-brand-900 leading-snug">{item.description}</p>
              <p className="mt-0.5 text-xs text-ink-subtle">{item.time}</p>
            </div>
          </li>
        );
      })}
    </ul>
  </div>
);

export default RecentActivity;
