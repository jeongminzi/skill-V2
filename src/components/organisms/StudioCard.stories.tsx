import type { Meta, StoryObj } from '@storybook/react';
import { StudioCard } from './StudioCard';

const meta: Meta<typeof StudioCard> = {
  title: 'Organisms/StudioCard',
  component: StudioCard,
  tags: ['autodocs'],
  argTypes: {
    layout: { control: 'inline-radio', options: ['vertical', 'horizontal'] },
    isBest: { control: 'boolean' },
    isHot: { control: 'boolean' },
  },
  args: {
    name: '스튜디오 블룸',
    area: '서울 강남',
    tags: ['커플 스냅', '프로필', '증명'],
    rating: 4.8,
    reviewCount: 126,
    priceFrom: 89000,
    layout: 'vertical',
    isBest: true,
  },
};
export default meta;
type Story = StoryObj<typeof StudioCard>;

export const Vertical: Story = {};
export const Horizontal: Story = { args: { layout: 'horizontal', isBest: false } };
export const Hot: Story = { args: { isBest: false, isHot: true } };

export const Carousel: Story = {
  render: () => (
    <div className="flex gap-3 overflow-x-auto p-3">
      <StudioCard name="스튜디오 블룸" area="서울 강남" rating={4.8} priceFrom={89000} tags={['커플 스냅']} isBest />
      <StudioCard name="폴라 스튜디오" area="서울 홍대" rating={4.7} priceFrom={72000} tags={['프로필']} />
      <StudioCard name="루미나" area="서울 성수" rating={4.9} priceFrom={120000} tags={['웨딩']} isHot />
    </div>
  ),
};
