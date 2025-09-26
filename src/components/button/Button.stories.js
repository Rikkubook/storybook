import { fn } from 'storybook/test';

import MyButton from './Button.vue';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
export default {
  title: 'Components/Button',
  component: MyButton,
  tags: ['autodocs'],
  argTypes: {
    size: { control: { type: 'select' }, options: ['small', 'large'] },
    primary: { control: { type: 'select' }, options: ['default', 'secondary', 'outline'] },
    hasNumber: { control: { type: 'boolean' } },
  },
  // Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked: https://storybook.js.org/docs/essentials/actions#action-args
  args: {
    onClick: fn(),
    size: 'small',
    primary: 'default',
    hasNumber: false,
    text: 'Button',
  },
};

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Default = {
  args: {
    primary: 'default',
    text: 'Button',
  },
};

export const Secondary = {
  args: {
    primary: 'secondary',
    text: 'Button',
  },
};

export const Outline = {
  args: {
    primary: 'outline',
    text: 'Button',
  },
};

export const Large = {
  args: {
    size: 'large',
    text: 'Button',
  },
};

export const Small = {
  args: {
    size: 'small',
    text: 'Button',
  },
};

export const hasNumber = {
  args: {
    size: 'small',
    text: 'Button',
    hasNumber: true,
  },
};

