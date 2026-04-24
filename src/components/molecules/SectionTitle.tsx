import * as React from 'react';

type Variant = 'captionAbove' | 'headingOnly';

export interface SectionTitleProps {
  heading: React.ReactNode;
  caption?: React.ReactNode;
  action?: React.ReactNode;
  variant?: Variant;
  className?: string;
}

export function SectionTitle({
  heading,
  caption,
  action,
  variant = 'captionAbove',
  className = '',
}: SectionTitleProps) {
  return (
    <div className={`flex items-end justify-between ${className}`}>
      <div>
        {variant === 'captionAbove' && caption && (
          <p className="mb-1 text-[10px] font-medium text-[var(--fg-brand-solid)]">{caption}</p>
        )}
        <h2 className="text-base font-bold text-[var(--fg-neutral-solid)]">{heading}</h2>
      </div>
      {action && <div className="text-xs text-[var(--fg-neutral-muted)]">{action}</div>}
    </div>
  );
}
