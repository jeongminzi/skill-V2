import * as React from 'react';

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
}

// 키워드 pill — 브랜드 컬러 테두리 + 흰 배경 (globals.css의 .keyword-pill 재현).
export function Tag({ children, className = '', ...rest }: TagProps) {
  return (
    <span
      {...rest}
      className={`inline-flex items-center rounded-full border border-[var(--stroke-brand-solid)] bg-[var(--bg-layer-default)] px-3 py-1 text-xs font-medium text-[var(--fg-brand-solid)] whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}
