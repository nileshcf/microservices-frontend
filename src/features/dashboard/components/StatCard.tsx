/**
 * StatCard
 *
 * Reusable metric card for the dashboard overview.
 * Shows: label, value, delta (up/down trend), and an icon.
 */

import React from 'react';

interface StatCardProps {
  label:   string;
  value:   string;
  delta?:  string;
  trend?:  'up' | 'down' | 'neutral';
  icon:    React.ReactNode;
  color?:  'brand' | 'green' | 'amber' | 'red';
}

const colorMap = {
  brand: 'bg-brand-500/15 text-brand-400',
  green: 'bg-emerald-500/15 text-emerald-400',
  amber: 'bg-amber-500/15 text-amber-400',
  red:   'bg-red-500/15 text-red-400',
};

const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  delta,
  trend    = 'neutral',
  icon,
  color    = 'brand',
}) => {
  const trendColor =
    trend === 'up'   ? 'text-emerald-400' :
    trend === 'down' ? 'text-red-400'     :
                       'text-slate-500';

  const trendIcon =
    trend === 'up'   ? '↑' :
    trend === 'down' ? '↓' :
                       '→';

  return (
    <div className="
      rounded-2xl border border-white/[0.06]
      bg-white/[0.03] p-5
      transition-all duration-200
      hover:border-white/10 hover:bg-white/[0.05]
    ">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            {label}
          </p>
          <p className="mt-2 font-display text-3xl font-bold text-white">
            {value}
          </p>
          {delta && (
            <p className={`mt-1.5 text-xs font-medium ${trendColor}`}>
              {trendIcon} {delta}
            </p>
          )}
        </div>

        <div className={`rounded-xl p-2.5 ${colorMap[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
