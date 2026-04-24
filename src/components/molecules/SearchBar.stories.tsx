import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { SearchBar } from './SearchBar';

const meta: Meta<typeof SearchBar> = {
  title: 'Molecules/SearchBar',
  component: SearchBar,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof SearchBar>;

export const Empty: Story = {
  render: () => {
    const [v, setV] = useState('');
    return <SearchBar value={v} onChange={setV} onClear={() => setV('')} />;
  },
};

export const WithValue: Story = {
  render: () => {
    const [v, setV] = useState('강남 스냅');
    return <SearchBar value={v} onChange={setV} onClear={() => setV('')} />;
  },
};
