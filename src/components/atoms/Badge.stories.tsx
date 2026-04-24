import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from './Badge';

const meta: Meta<typeof Badge> = {
  title: 'Atoms/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    tone: { control: 'select', options: ['neutral', 'brand', 'positive', 'critical', 'warning', 'informative'] },
  },
  args: { children: '확정', tone: 'positive' },
};
export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {};

export const AllTones: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge tone="neutral">기본</Badge>
      <Badge tone="brand">BEST</Badge>
      <Badge tone="positive">확정</Badge>
      <Badge tone="critical">취소</Badge>
      <Badge tone="warning">대기</Badge>
      <Badge tone="informative">안내</Badge>
    </div>
  ),
};
