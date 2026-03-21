/**
 * StatCard — White-theme dashboard metric card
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
  brand: 'bg-brand-100 text-brand-950',
  green: 'bg-emerald-50 text-emerald-600',
  amber: 'bg-amber-50 text-amber-600',
  red:   'bg-red-50 text-red-600',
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
    trend === 'up'   ? 'text-emerald-600' :
    trend === 'down' ? 'text-red-500'     :
                       'text-ink-subtle';

  const trendIcon =
    trend === 'up'   ? '↑' :
    trend === 'down' ? '↓' :
                       '→';

  return (
    <div className="
      rounded-2xl border border-surface-border
      bg-white p-5
      transition-all duration-200
      hover:shadow-card
    ">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-ink-subtle">
            {label}
          </p>
          <p className="mt-2 text-3xl font-bold text-brand-950">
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
