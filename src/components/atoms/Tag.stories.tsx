import type { Meta, StoryObj } from '@storybook/react';
import { Tag } from './Tag';

const meta: Meta<typeof Tag> = {
  title: 'Atoms/Tag',
  component: Tag,
  tags: ['autodocs'],
  args: { children: '커플 스냅' },
};
export default meta;
type Story = StoryObj<typeof Tag>;

export const Default: Story = {};

export const Group: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Tag>커플 스냅</Tag>
      <Tag>반려 가족</Tag>
      <Tag>증명 사진</Tag>
      <Tag>프로필</Tag>
    </div>
  ),
};
