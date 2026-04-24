import * as React from 'react';
import { ArrowLeft, Bell } from 'lucide-react';

export interface HeaderProps {
  title?: React.ReactNode;
  showBack?: boolean;
  onBack?: () => void;
  trailing?: React.ReactNode;
  hasUnreadNotification?: boolean;
  onNotificationClick?: () => void;
  className?: string;
}

export function Header({
  title,
  showBack,
  onBack,
  trailing,
  hasUnreadNotification,
  onNotificationClick,
  className = '',
}: HeaderProps) {
  return (
    <header
      className={`flex h-14 items-center gap-2 border-b border-[var(--stroke-neutral-subtle)] bg-[var(--bg-layer-default)] px-4 ${className}`}
    >
      <div className="flex w-10 items-center">
        {showBack && (
          <button aria-label="뒤로" onClick={onBack} className="-ml-2 p-2 text-[var(--fg-neutral-solid)]">
            <ArrowLeft size={20} />
          </button>
        )}
      </div>
      <div className="flex-1 truncate text-center text-sm font-bold text-[var(--fg-neutral-solid)]">{title}</div>
      <div className="flex w-10 items-center justify-end">
        {trailing ?? (
          <button aria-label="알림" onClick={onNotificationClick} className="relative -mr-2 p-2 text-[var(--fg-neutral-solid)]">
            <Bell size={20} />
            {hasUnreadNotification && (
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[var(--bg-critical-solid)]" />
            )}
          </button>
        )}
      </div>
    </header>
  );
}
