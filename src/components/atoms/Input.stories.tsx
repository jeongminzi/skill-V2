import type { Meta, StoryObj } from '@storybook/react';
import { Search } from 'lucide-react';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
  title: 'Atoms/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    inputSize: { control: 'select', options: ['sm', 'md', 'lg'] },
    error: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    placeholder: '이메일을 입력하세요',
  },
};
export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {};

export const WithLeadingIcon: Story = {
  args: { leadingIcon: <Search size={16} />, placeholder: '스튜디오 검색' },
};

export const Error: Story = { args: { error: true, defaultValue: 'invalid@' } };

export const Disabled: Story = { args: { disabled: true, value: 'readonly@example.com' } };

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-2 w-72">
      <Input {...args} inputSize="sm" placeholder="Small" />
      <Input {...args} inputSize="md" placeholder="Medium" />
      <Input {...args} inputSize="lg" placeholder="Large" />
    </div>
  ),
};
