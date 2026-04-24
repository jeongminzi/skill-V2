import type { Meta, StoryObj } from '@storybook/react';
import { primitive } from '../../tokens/primitive';
import { radius, shadow } from '../../tokens/semantic';

const meta: Meta = {
  title: 'Foundations/Radius & Shadow',
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj;

export const RadiusScale: Story = {
  render: () => (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-4">
      {Object.entries(primitive.radius).map(([key, value]) => (
        <div key={key} className="flex flex-col items-start gap-2">
          <div
            className="h-20 w-20 bg-[var(--bg-brand-muted)]"
            style={{ borderRadius: value }}
          />
          <div className="text-xs font-mono text-[var(--fg-neutral-solid)]">radius.{key}</div>
          <div className="text-[10px] text-[var(--fg-neutral-muted)]">{value}</div>
        </div>
      ))}
    </div>
  ),
};

export const RadiusSemantic: Story = {
  render: () => (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-4">
      {Object.entries(radius).map(([key, value]) => (
        <div key={key} className="flex flex-col items-start gap-2">
          <div
            className="flex h-16 w-32 items-center justify-center bg-[var(--bg-layer-floating)] text-xs text-[var(--fg-neutral-muted)] shadow-[var(--shadow-card)]"
            style={{ borderRadius: value }}
          >
            {key}
          </div>
          <div className="text-[10px] font-mono text-[var(--fg-neutral-muted)]">{value}</div>
        </div>
      ))}
    </div>
  ),
};

export const ShadowScale: Story = {
  render: () => (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-6 p-4">
      {Object.entries(primitive.shadow).map(([key, value]) => (
        <div key={key} className="flex flex-col items-center gap-2">
          <div
            className="h-20 w-32 rounded-[var(--radius-card)] bg-[var(--bg-layer-floating)]"
            style={{ boxShadow: value }}
          />
          <div className="text-xs font-mono text-[var(--fg-neutral-solid)]">shadow.{key}</div>
        </div>
      ))}
    </div>
  ),
};

export const ShadowSemantic: Story = {
  render: () => (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-6 p-4">
      {Object.entries(shadow).map(([key, value]) => (
        <div key={key} className="flex flex-col items-center gap-2">
          <div
            className="h-20 w-32 rounded-[var(--radius-card)] bg-[var(--bg-layer-floating)]"
            style={{ boxShadow: value }}
          />
          <div className="text-xs font-mono text-[var(--fg-neutral-solid)]">{key}</div>
        </div>
      ))}
    </div>
  ),
};
