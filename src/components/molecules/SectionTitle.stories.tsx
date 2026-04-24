import type { Meta, StoryObj } from '@storybook/react';
import { SectionTitle } from './SectionTitle';

const meta: Meta<typeof SectionTitle> = {
  title: 'Molecules/SectionTitle',
  component: SectionTitle,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['captionAbove', 'headingOnly'] },
  },
  args: { heading: '추천 스튜디오', caption: 'HIGHLIGHT', variant: 'captionAbove' },
};
export default meta;
type Story = StoryObj<typeof SectionTitle>;

export const CaptionAbove: Story = {};
export const HeadingOnly: Story = { args: { variant: 'headingOnly' } };
export const WithAction: Story = {
  args: {
    heading: '내 예약',
    action: <a href="#" className="underline">전체 보기</a>,
    variant: 'headingOnly',
  },
};
