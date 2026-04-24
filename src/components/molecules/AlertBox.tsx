import * as React from 'react';
import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';

type Tone = 'informative' | 'positive' | 'warning' | 'critical';

export interface AlertBoxProps {
  tone?: Tone;
  title?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

const toneMap: Record<Tone, { bg: string; fg: string; Icon: React.ComponentType<{ size?: number }> }> = {
  informative: { bg: 'bg-[var(--bg-informative-weak)]', fg: 'text-[var(--fg-informative-solid)]', Icon: Info },
  positive:    { bg: 'bg-[var(--bg-positive-weak)]',    fg: 'text-[var(--fg-positive-solid)]',    Icon: CheckCircle2 },
  warning:     { bg: 'bg-[var(--bg-warning-weak)]',     fg: 'text-[var(--fg-warning-solid)]',     Icon: AlertTriangle },
  critical:    { bg: 'bg-[var(--bg-critical-weak)]',    fg: 'text-[var(--fg-critical-solid)]',    Icon: XCircle },
};

export function AlertBox({ tone = 'informative', title, children, className = '' }: AlertBoxProps) {
  const { bg, fg, Icon } = toneMap[tone];
  return (
    <div className={`flex gap-3 rounded-[var(--radius-card)] p-3 ${bg} ${className}`}>
      <Icon size={18} />
      <div className={`flex-1 ${fg}`}>
        {title && <div className="mb-0.5 text-sm font-bold">{title}</div>}
        <div className="text-xs leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
