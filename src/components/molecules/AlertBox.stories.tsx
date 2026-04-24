import type { Meta, StoryObj } from '@storybook/react';
import { AlertBox } from './AlertBox';

const meta: Meta<typeof AlertBox> = {
  title: 'Molecules/AlertBox',
  component: AlertBox,
  tags: ['autodocs'],
  argTypes: {
    tone: { control: 'select', options: ['informative', 'positive', 'warning', 'critical'] },
  },
  args: {
    tone: 'informative',
    title: '예약 전 안내',
    children: '예약 시간 30분 전까지 도착해 주세요. 10분 이상 지연 시 자동 취소됩니다.',
  },
};
export default meta;
type Story = StoryObj<typeof AlertBox>;

export const Informative: Story = {};
export const Positive: Story = { args: { tone: 'positive', title: '예약 완료', children: '예약이 확정되었습니다.' } };
export const Warning: Story = { args: { tone: 'warning', title: '입금 대기', children: '내일 오후 6시까지 입금하지 않으면 자동 취소됩니다.' } };
export const Critical: Story = { args: { tone: 'critical', title: '노쇼 경고', children: '최근 3회 노쇼로 예약이 제한될 수 있습니다.' } };
