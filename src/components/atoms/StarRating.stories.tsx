import type { Meta, StoryObj } from '@storybook/react';
import { StarRating } from './StarRating';

const meta: Meta<typeof StarRating> = {
  title: 'Atoms/StarRating',
  component: StarRating,
  tags: ['autodocs'],
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 5, step: 0.1 } },
    size: { control: 'number' },
    showNumber: { control: 'boolean' },
  },
  args: { value: 4.5, showNumber: true },
};
export default meta;
type Story = StoryObj<typeof StarRating>;

export const Default: Story = {};
export const WithoutNumber: Story = { args: { showNumber: false } };
export const Small: Story = { args: { size: 10 } };
export const Large: Story = { args: { size: 20 } };
