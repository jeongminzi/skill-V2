import * as React from 'react';
import { Search, X } from 'lucide-react';

export interface SearchBarProps {
  value?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  onSubmit?: () => void;
  onClear?: () => void;
  className?: string;
}

export function SearchBar({
  value = '',
  placeholder = '스튜디오 · 지역 검색',
  onChange,
  onSubmit,
  onClear,
  className = '',
}: SearchBarProps) {
  return (
    <form
      className={`flex items-center gap-2 rounded-full border border-[var(--stroke-neutral-muted)] bg-[var(--bg-neutral-weak)] px-4 py-3 ${className}`}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.();
      }}
    >
      <Search size={16} className="text-[var(--fg-neutral-muted)]" />
      <input
        className="flex-1 bg-transparent text-sm text-[var(--fg-neutral-solid)] placeholder-[var(--fg-neutral-subtle)] outline-none"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
      />
      {value && (
        <button
          type="button"
          aria-label="지우기"
          onClick={onClear}
          className="text-[var(--fg-neutral-muted)]"
        >
          <X size={16} />
        </button>
      )}
    </form>
  );
}
