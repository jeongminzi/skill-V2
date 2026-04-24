import * as React from 'react';
import { MapPin } from 'lucide-react';
import { StarRating } from '../atoms/StarRating';
import { Badge } from '../atoms/Badge';

type Layout = 'vertical' | 'horizontal';

export interface StudioCardProps {
  name: string;
  area: string;
  image?: string;
  tags?: string[];
  rating?: number;
  reviewCount?: number;
  priceFrom?: number;
  isBest?: boolean;
  isHot?: boolean;
  layout?: Layout;
  onClick?: () => void;
  className?: string;
}

function formatPrice(v: number) {
  return `${v.toLocaleString('ko-KR')}원 ~`;
}

export function StudioCard({
  name,
  area,
  image,
  tags = [],
  rating,
  reviewCount,
  priceFrom,
  isBest,
  isHot,
  layout = 'vertical',
  onClick,
  className = '',
}: StudioCardProps) {
  const Thumb = (
    <div className="relative h-36 w-full overflow-hidden rounded-[var(--radius-card)] bg-[var(--bg-neutral-muted)]">
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt={name} className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-xs text-[var(--fg-neutral-subtle)]">NO IMAGE</div>
      )}
      <div className="absolute left-2 top-2 flex gap-1">
        {isBest && <Badge tone="brand">BEST</Badge>}
        {isHot && <Badge tone="critical">HOT</Badge>}
      </div>
    </div>
  );

  if (layout === 'horizontal') {
    return (
      <button
        onClick={onClick}
        className={`flex w-full items-center gap-3 border-b border-[var(--stroke-neutral-subtle)] py-3 text-left ${className}`}
      >
        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-[var(--radius-card)] bg-[var(--bg-neutral-muted)]">
          {image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image} alt={name} className="h-full w-full object-cover" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-bold text-[var(--fg-neutral-solid)]">{name}</div>
          <div className="mt-0.5 flex items-center gap-1 text-xs text-[var(--fg-neutral-muted)]">
            <MapPin size={12} /> {area}
          </div>
          {rating != null && (
            <div className="mt-1">
              <StarRating value={rating} size={12} showNumber />
              {reviewCount != null && <span className="ml-1 text-[10px] text-[var(--fg-neutral-muted)]">({reviewCount})</span>}
            </div>
          )}
        </div>
        {priceFrom != null && (
          <div className="shrink-0 text-xs font-bold text-[var(--fg-brand-solid)]">{formatPrice(priceFrom)}</div>
        )}
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`flex w-44 shrink-0 flex-col gap-2 rounded-[var(--radius-card)] border border-[var(--stroke-neutral-subtle)] bg-[var(--bg-layer-floating)] p-2 text-left shadow-[var(--shadow-card)] ${className}`}
    >
      {Thumb}
      <div className="px-1 pt-1">
        <div className="truncate text-sm font-bold text-[var(--fg-neutral-solid)]">{name}</div>
        <div className="mt-0.5 flex items-center gap-1 text-xs text-[var(--fg-neutral-muted)]">
          <MapPin size={12} /> {area}
        </div>
        {tags.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-1">
            {tags.slice(0, 3).map((t) => (
              <span key={t} className="text-[10px] text-[var(--fg-neutral-muted)]">#{t}</span>
            ))}
          </div>
        )}
        <div className="mt-1.5 flex items-center justify-between">
          {rating != null && <StarRating value={rating} size={12} showNumber />}
          {priceFrom != null && (
            <span className="text-xs font-bold text-[var(--fg-brand-solid)]">{formatPrice(priceFrom)}</span>
          )}
        </div>
      </div>
    </button>
  );
}
