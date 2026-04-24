import * as React from 'react';

export interface InfoRowProps {
  label: React.ReactNode;
  value: React.ReactNode;
  emphasize?: boolean;
  className?: string;
}

export function InfoRow({ label, value, emphasize, className = '' }: InfoRowProps) {
  return (
    <div className={`flex items-center justify-between py-2 text-sm ${className}`}>
      <span className="text-[var(--fg-neutral-muted)]">{label}</span>
      <span className={emphasize ? 'font-bold text-[var(--fg-neutral-solid)]' : 'text-[var(--fg-neutral-solid)]'}>
        {value}
      </span>
    </div>
  );
}
