import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Chip } from './Chip';

const meta: Meta<typeof Chip> = {
  title: 'Atoms/Chip',
  component: Chip,
  tags: ['autodocs'],
  args: { children: '전체', active: true },
};
export default meta;
type Story = StoryObj<typeof Chip>;

export const Active: Story = {};
export const Inactive: Story = { args: { active: false, children: '예정' } };

export const FilterGroup: Story = {
  render: () => {
    const options = ['전체', '예정', '완료', '취소'];
    const [selected, setSelected] = useState('전체');
    return (
      <div className="flex gap-2">
        {options.map((opt) => (
          <Chip key={opt} active={opt === selected} onClick={() => setSelected(opt)}>
            {opt}
          </Chip>
        ))}
      </div>
    );
  },
};
