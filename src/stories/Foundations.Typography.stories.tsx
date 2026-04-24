import type { Meta, StoryObj } from '@storybook/react';
import { typography } from '../../tokens/semantic';

const meta: Meta = {
  title: 'Foundations/Typography',
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj;

export const Scale: Story = {
  render: () => (
    <div className="space-y-4">
      {Object.entries(typography).map(([key, v]) => (
        <div key={key} className="flex items-baseline gap-6 border-b border-[var(--stroke-neutral-subtle)] pb-3">
          <div className="w-32 shrink-0 text-[10px] font-mono text-[var(--fg-neutral-muted)]">
            {key}
            <br />
            {v.size} / {v.weight}
          </div>
          <div
            style={{
              fontSize: v.size,
              fontWeight: v.weight,
              lineHeight: v.lineHeight,
            }}
            className="text-[var(--fg-neutral-solid)]"
          >
            스튜디오 예약을 더 쉽게, 포토팟
          </div>
        </div>
      ))}
    </div>
  ),
};
