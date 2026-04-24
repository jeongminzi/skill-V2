import type { Meta, StoryObj } from '@storybook/react';
import { InfoRow } from './InfoRow';

const meta: Meta<typeof InfoRow> = {
  title: 'Molecules/InfoRow',
  component: InfoRow,
  tags: ['autodocs'],
  args: { label: '예약 일시', value: '2026-05-04 · 14:00' },
};
export default meta;
type Story = StoryObj<typeof InfoRow>;

export const Default: Story = {};
export const Emphasized: Story = { args: { label: '총 결제 금액', value: '248,000원', emphasize: true } };

export const Stack: Story = {
  render: () => (
    <div className="w-80 rounded-2xl bg-white p-4 shadow-sm">
      <InfoRow label="스튜디오" value="스튜디오 블룸" />
      <InfoRow label="예약 일시" value="2026-05-04 · 14:00" />
      <InfoRow label="인원" value="2명" />
      <div className="mt-1 border-t border-[var(--stroke-neutral-subtle)] pt-1">
        <InfoRow label="총 결제 금액" value="248,000원" emphasize />
      </div>
    </div>
  ),
};
