import type { Preview } from '@storybook/react';
import '../app/globals.css';
import '../src/styles/tokens.css';

const preview: Preview = {
  parameters: {
    backgrounds: {
      default: 'app',
      values: [
        { name: 'app',     value: '#fff7fa' },
        { name: 'surface', value: '#ffffff' },
        { name: 'muted',   value: '#F3F4F6' },
      ],
    },
    options: {
      storySort: {
        order: ['Foundations', 'Atoms', 'Molecules', 'Organisms'],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
};

export default preview;
