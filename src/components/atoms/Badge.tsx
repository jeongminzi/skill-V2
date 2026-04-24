import * as React from 'react';

type Tone = 'neutral' | 'brand' | 'positive' | 'critical' | 'warning' | 'informative';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
  children: React.ReactNode;
}

const toneMap: Record<Tone, string> = {
  neutral:     'bg-[var(--bg-neutral-muted)] text-[var(--fg-neutral-solid)]',
  brand:       'bg-[var(--bg-brand-weak)] text-[var(--fg-brand-contrast)]',
  positive:    'bg-[var(--bg-positive-weak)] text-[var(--fg-positive-solid)]',
  critical:    'bg-[var(--bg-critical-weak)] text-[var(--fg-critical-solid)]',
  warning:     'bg-[var(--bg-warning-weak)] text-[var(--fg-warning-solid)]',
  informative: 'bg-[var(--bg-informative-weak)] text-[var(--fg-informative-solid)]',
};

export function Badge({ tone = 'neutral', children, className = '', ...rest }: BadgeProps) {
  return (
    <span
      {...rest}
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${toneMap[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
