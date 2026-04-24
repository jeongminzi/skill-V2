import type { Meta, StoryObj } from '@storybook/react';
import { primitive } from '../../tokens/primitive';
import { spacing } from '../../tokens/semantic';

const meta: Meta = {
  title: 'Foundations/Spacing',
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj;

export const PrimitiveScale: Story = {
  render: () => (
    <div className="space-y-2">
      {Object.entries(primitive.space).map(([key, value]) => (
        <div key={key} className="flex items-center gap-3 text-xs">
          <div className="w-16 font-mono text-[var(--fg-neutral-muted)]">space.{key}</div>
          <div className="w-16 text-[var(--fg-neutral-muted)]">{value}</div>
          <div className="h-4 bg-[var(--bg-brand-solid)]" style={{ width: value }} />
        </div>
      ))}
    </div>
  ),
};

export const SemanticComponent: Story = {
  render: () => (
    <div className="space-y-2">
      {Object.entries(spacing.component).map(([key, value]) => (
        <div key={key} className="flex items-center gap-3 text-xs">
          <div className="w-28 font-mono text-[var(--fg-neutral-muted)]">component.{key}</div>
          <div className="w-16 text-[var(--fg-neutral-muted)]">{value}</div>
          <div className="h-4 bg-[var(--bg-brand-muted)]" style={{ width: value }} />
        </div>
      ))}
    </div>
  ),
};

export const SemanticLayout: Story = {
  render: () => (
    <div className="space-y-2">
      {Object.entries(spacing.layout).map(([key, value]) => (
        <div key={key} className="flex items-center gap-3 text-xs">
          <div className="w-28 font-mono text-[var(--fg-neutral-muted)]">layout.{key}</div>
          <div className="w-16 text-[var(--fg-neutral-muted)]">{value}</div>
          <div className="h-4 bg-[var(--bg-brand-muted)]" style={{ width: value }} />
        </div>
      ))}
    </div>
  ),
};
