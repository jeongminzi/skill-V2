import type { Meta, StoryObj } from '@storybook/react';
import { Header } from './Header';

const meta: Meta<typeof Header> = {
  title: 'Organisms/Header',
  component: Header,
  tags: ['autodocs'],
  argTypes: {
    showBack: { control: 'boolean' },
    hasUnreadNotification: { control: 'boolean' },
  },
  args: { title: '포토팟' },
  parameters: { layout: 'fullscreen' },
};
export default meta;
type Story = StoryObj<typeof Header>;

export const Home: Story = { args: { hasUnreadNotification: true } };
export const Detail: Story = { args: { showBack: true, title: '스튜디오 블룸' } };
export const NoTrailing: Story = { args: { showBack: true, title: '예약 확인', trailing: <></> } };
