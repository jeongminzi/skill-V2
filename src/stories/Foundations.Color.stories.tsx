import type { Meta, StoryObj } from '@storybook/react';
import { primitive } from '../../tokens/primitive';
import { semantic } from '../../tokens/semantic';

const meta: Meta = {
  title: 'Foundations/Color',
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj;

function Swatch({ name, value }: { name: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <div
        className="h-14 w-full rounded-lg border border-black/5"
        style={{ background: value }}
      />
      <div className="text-[10px] font-medium text-[var(--fg-neutral-solid)]">{name}</div>
      <div className="text-[10px] text-[var(--fg-neutral-muted)]">{value}</div>
    </div>
  );
}

export const Primitive: Story = {
  render: () => (
    <div className="space-y-8">
      {Object.entries(primitive.color).map(([family, ramp]) => (
        <section key={family}>
          <h3 className="mb-2 text-sm font-bold capitalize text-[var(--fg-neutral-solid)]">{family}</h3>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(90px,1fr))] gap-3">
            {Object.entries(ramp).map(([step, hex]) => (
              <Swatch key={step} name={`${family}.${step}`} value={hex as string} />
            ))}
          </div>
        </section>
      ))}
    </div>
  ),
};

export const SemanticFg: Story = {
  name: 'Semantic / fg',
  render: () => (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-3">
      {Object.entries(semantic.fg).map(([key, value]) => (
        <Swatch key={key} name={`fg.${key}`} value={value} />
      ))}
    </div>
  ),
};

export const SemanticBg: Story = {
  name: 'Semantic / bg',
  render: () => (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-3">
      {Object.entries(semantic.bg).map(([key, value]) => (
        <Swatch key={key} name={`bg.${key}`} value={value} />
      ))}
    </div>
  ),
};

export const SemanticStroke: Story = {
  name: 'Semantic / stroke',
  render: () => (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-3">
      {Object.entries(semantic.stroke).map(([key, value]) => (
        <Swatch key={key} name={`stroke.${key}`} value={value} />
      ))}
    </div>
  ),
};
