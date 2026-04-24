import * as React from 'react';

export interface StatCardProps {
  icon?: React.ReactNode;
  label: React.ReactNode;
  value: React.ReactNode;
  sub?: React.ReactNode;
  className?: string;
}

export function StatCard({ icon, label, value, sub, className = '' }: StatCardProps) {
  return (
    <div className={`rounded-[var(--radius-card)] bg-[var(--bg-layer-floating)] p-4 shadow-[var(--shadow-card)] ${className}`}>
      <div className="mb-2 flex items-center gap-2 text-[var(--fg-neutral-muted)]">
        {icon}
        <span className="text-xs font-medium">{label}</span>
      </div>
      <div className="text-xl font-bold text-[var(--fg-neutral-solid)]">{value}</div>
      {sub && <div className="mt-1 text-[10px] text-[var(--fg-neutral-muted)]">{sub}</div>}
    </div>
  );
}
