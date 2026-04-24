import * as React from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  loading?: boolean;
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-[var(--radius-control)] font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed';

const sizeMap: Record<Size, string> = {
  sm: 'h-9 px-3 text-xs',
  md: 'h-11 px-4 text-sm',
  lg: 'h-12 px-5 text-sm',
};

const variantMap: Record<Variant, string> = {
  primary:
    'bg-[var(--bg-brand-solid)] text-[var(--fg-neutral-inverted)] hover:bg-[var(--bg-brand-solid-pressed)] active:bg-[var(--bg-brand-solid-pressed)]',
  secondary:
    'bg-[var(--bg-neutral-weak)] text-[var(--fg-neutral-solid)] border border-[var(--stroke-neutral-muted)] hover:bg-[var(--bg-neutral-muted)]',
  ghost:
    'bg-transparent text-[var(--fg-neutral-solid)] hover:bg-[var(--bg-neutral-weak)]',
  danger:
    'bg-[var(--bg-critical-solid)] text-[var(--fg-neutral-inverted)] hover:opacity-90',
};

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth,
  loading,
  className = '',
  children,
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      disabled={disabled || loading}
      className={`${base} ${sizeMap[size]} ${variantMap[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {loading ? '...' : children}
    </button>
  );
}
