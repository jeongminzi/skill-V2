import * as React from 'react';
import { Star } from 'lucide-react';

export interface StarRatingProps {
  value: number;
  max?: number;
  size?: number;
  showNumber?: boolean;
  className?: string;
}

export function StarRating({ value, max = 5, size = 14, showNumber, className = '' }: StarRatingProps) {
  const rounded = Math.round(value);
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`}>
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          size={size}
          strokeWidth={1.5}
          className={i < rounded ? 'fill-[var(--fg-warning-solid)] text-[var(--fg-warning-solid)]' : 'text-[var(--stroke-neutral-muted)]'}
        />
      ))}
      {showNumber && (
        <span className="ml-1 text-xs font-semibold text-[var(--fg-neutral-solid)]">{value.toFixed(1)}</span>
      )}
    </span>
  );
}
