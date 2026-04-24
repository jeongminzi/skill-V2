import type { Meta, StoryObj } from '@storybook/react';
import { Bell } from 'lucide-react';
import { ListItem } from './ListItem';
import { Badge } from '../atoms/Badge';

const meta: Meta<typeof ListItem> = {
  title: 'Molecules/ListItem',
  component: ListItem,
  tags: ['autodocs'],
  args: { title: '예약 확정 안내', subtitle: '2026-04-24 · 오후 2:14' },
};
export default meta;
type Story = StoryObj<typeof ListItem>;

export const Default: Story = {};
export const WithLeadingIcon: Story = {
  args: {
    leading: (
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg-brand-weak)] text-[var(--fg-brand-solid)]">
        <Bell size={18} />
      </div>
    ),
  },
};
export const WithTrailingBadge: Story = {
  args: { trailing: <Badge tone="positive">확정</Badge>, showChevron: true },
};
