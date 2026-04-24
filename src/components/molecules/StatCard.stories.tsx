import type { Meta, StoryObj } from '@storybook/react';
import { Calendar, TrendingUp, Wallet } from 'lucide-react';
import { StatCard } from './StatCard';

const meta: Meta<typeof StatCard> = {
  title: 'Molecules/StatCard',
  component: StatCard,
  tags: ['autodocs'],
  args: {
    icon: <Calendar size={14} />,
    label: '이번 달 예약',
    value: '128건',
    sub: '지난달 대비 +18%',
  },
};
export default meta;
type Story = StoryObj<typeof StatCard>;

export const Default: Story = {};

export const Grid: Story = {
  render: () => (
    <div className="grid w-[540px] grid-cols-3 gap-3">
      <StatCard icon={<Calendar size={14} />} label="이번 달 예약" value="128건" sub="+18%" />
      <StatCard icon={<TrendingUp size={14} />} label="평균 평점" value="4.8" sub="전월 대비 +0.2" />
      <StatCard icon={<Wallet size={14} />} label="정산 예정" value="2,140,000" sub="다음 정산 5/10" />
    </div>
  ),
};
