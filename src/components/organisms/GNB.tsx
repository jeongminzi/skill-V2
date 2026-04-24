import * as React from 'react';
import { Home, Grid3x3, User } from 'lucide-react';

export type GNBTab = 'home' | 'category' | 'mypage';

export interface GNBProps {
  active: GNBTab;
  depth?: 1 | 2;
  onChange?: (tab: GNBTab) => void;
  className?: string;
}

const tabs: Array<{ id: GNBTab; label: string; Icon: React.ComponentType<{ size?: number; strokeWidth?: number }> }> = [
  { id: 'home',     label: '홈',       Icon: Home },
  { id: 'category', label: '카테고리', Icon: Grid3x3 },
  { id: 'mypage',   label: 'MY',       Icon: User },
];

// depth 1 (홈/카테고리/MY 루트) → 노출, depth 2+ (상세/결제 등) → 숨김.
export function GNB({ active, depth = 1, onChange, className = '' }: GNBProps) {
  if (depth >= 2) return null;
  return (
    <nav
      className={`flex h-14 items-center border-t border-[var(--stroke-neutral-subtle)] bg-[var(--bg-layer-default)] ${className}`}
    >
      {tabs.map(({ id, label, Icon }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            onClick={() => onChange?.(id)}
            className={`flex flex-1 flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors ${
              isActive ? 'text-[var(--fg-brand-solid)]' : 'text-[var(--fg-neutral-muted)]'
            }`}
          >
            <Icon size={22} strokeWidth={1.5} />
            {label}
          </button>
        );
      })}
    </nav>
  );
}
