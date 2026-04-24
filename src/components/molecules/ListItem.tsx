import * as React from 'react';
import { ChevronRight } from 'lucide-react';

export interface ListItemProps {
  leading?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  trailing?: React.ReactNode;
  showChevron?: boolean;
  onClick?: () => void;
  className?: string;
}

export function ListItem({
  leading,
  title,
  subtitle,
  trailing,
  showChevron,
  onClick,
  className = '',
}: ListItemProps) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      onClick={onClick}
      className={`flex w-full items-center gap-3 border-b border-[var(--stroke-neutral-subtle)] py-3 text-left ${className}`}
    >
      {leading && <div className="shrink-0">{leading}</div>}
      <div className="flex-1 min-w-0">
        <div className="truncate text-sm font-semibold text-[var(--fg-neutral-solid)]">{title}</div>
        {subtitle && <div className="mt-0.5 truncate text-xs text-[var(--fg-neutral-muted)]">{subtitle}</div>}
      </div>
      {trailing && <div className="shrink-0">{trailing}</div>}
      {showChevron && <ChevronRight size={16} className="text-[var(--fg-neutral-subtle)]" />}
    </Tag>
  );
}
