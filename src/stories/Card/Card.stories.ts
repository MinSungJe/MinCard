import type { Meta, StoryObj } from '@storybook/react';
import Card from '../../components/Card';

const meta = {
  title: 'Component/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Normal: Story = {
  args: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/d/de/RWS_Tarot_01_Magician.jpg',
    rarity: 'normal',
  },
};

export const Rare: Story = {
  args: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/d/d2/RWS_Tarot_03_Empress.jpg',
    rarity: 'rare',
  },
};

export const Epic: Story = {
  args: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/d/d7/RWS_Tarot_13_Death.jpg',
    rarity: 'epic',
  },
};

export const Unique: Story = {
  args: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/7/7f/RWS_Tarot_18_Moon.jpg',
    rarity: 'unique',
  },
};

export const Legendary: Story = {
  args: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/d/db/RWS_Tarot_17_Star.jpg',
    rarity: 'legendary',
  },
};
