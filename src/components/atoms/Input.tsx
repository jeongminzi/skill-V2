import * as React from 'react';

type Size = 'sm' | 'md' | 'lg';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  inputSize?: Size;
  error?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}

const base =
  'w-full rounded-[var(--radius-control)] bg-[var(--bg-neutral-weak)] text-[var(--fg-neutral-solid)] placeholder-[var(--fg-neutral-subtle)] border outline-none transition-colors';

const sizeMap: Record<Size, string> = {
  sm: 'h-9 px-3 text-xs',
  md: 'h-11 px-4 text-sm',
  lg: 'h-12 px-4 text-sm',
};

export function Input({
  inputSize = 'md',
  error,
  leadingIcon,
  trailingIcon,
  className = '',
  ...rest
}: InputProps) {
  const border = error
    ? 'border-[var(--stroke-critical-solid)]'
    : 'border-[var(--stroke-neutral-muted)] focus:border-[var(--stroke-brand-solid)]';

  if (leadingIcon || trailingIcon) {
    return (
      <div className={`relative ${className}`}>
        {leadingIcon && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--fg-neutral-muted)]">
            {leadingIcon}
          </span>
        )}
        <input
          {...rest}
          className={`${base} ${sizeMap[inputSize]} ${border} ${leadingIcon ? 'pl-10' : ''} ${trailingIcon ? 'pr-10' : ''}`}
        />
        {trailingIcon && (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--fg-neutral-muted)]">
            {trailingIcon}
          </span>
        )}
      </div>
    );
  }

  return <input {...rest} className={`${base} ${sizeMap[inputSize]} ${border} ${className}`} />;
}
