import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { GNB, GNBTab } from './GNB';

const meta: Meta<typeof GNB> = {
  title: 'Organisms/GNB',
  component: GNB,
  tags: ['autodocs'],
  argTypes: {
    active: { control: 'select', options: ['home', 'category', 'mypage'] },
    depth: { control: { type: 'radio' }, options: [1, 2] },
  },
  args: { active: 'home', depth: 1 },
  parameters: { layout: 'fullscreen' },
};
export default meta;
type Story = StoryObj<typeof GNB>;

export const Home: Story = {};
export const Category: Story = { args: { active: 'category' } };
export const MyPage: Story = { args: { active: 'mypage' } };

export const HiddenOnDepth2: Story = {
  args: { depth: 2 },
  render: (args) => (
    <div className="p-6 text-sm text-[var(--fg-neutral-muted)]">
      depth ≥ 2 화면(상세/결제)에서는 GNB가 렌더되지 않습니다.
      <GNB {...args} />
    </div>
  ),
};

export const Interactive: Story = {
  render: () => {
    const [tab, setTab] = useState<GNBTab>('home');
    return <GNB active={tab} onChange={setTab} />;
  },
};
