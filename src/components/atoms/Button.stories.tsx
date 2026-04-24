import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Atoms/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    fullWidth: { control: 'boolean' },
    loading: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    children: '예약하기',
    variant: 'primary',
    size: 'md',
  },
};
export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {};

export const Secondary: Story = { args: { variant: 'secondary', children: '취소' } };

export const Ghost: Story = { args: { variant: 'ghost', children: '닫기' } };

export const Danger: Story = { args: { variant: 'danger', children: '예약 취소' } };

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      <Button {...args} size="sm">Small</Button>
      <Button {...args} size="md">Medium</Button>
      <Button {...args} size="lg">Large</Button>
    </div>
  ),
};

export const FullWidth: Story = { args: { fullWidth: true, children: '카카오로 로그인' } };

export const Disabled: Story = { args: { disabled: true } };

export const Loading: Story = { args: { loading: true, children: '처리 중' } };
