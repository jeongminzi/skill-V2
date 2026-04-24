import * as React from 'react';

export interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  children: React.ReactNode;
}

export function Chip({ active, children, className = '', ...rest }: ChipProps) {
  const state = active
    ? 'bg-[var(--bg-brand-solid)] text-[var(--fg-neutral-inverted)] border-[var(--stroke-brand-solid)]'
    : 'bg-[var(--bg-layer-default)] text-[var(--fg-neutral-muted)] border-[var(--stroke-neutral-muted)] hover:border-[var(--stroke-brand-solid)] hover:text-[var(--fg-brand-solid)]';
  return (
    <button
      type="button"
      {...rest}
      className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${state} ${className}`}
    >
      {children}
    </button>
  );
}
