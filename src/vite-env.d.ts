/// <reference types="vite/client" />

interface Card {
  id: number;
  name: string;
  imageURL: string;
  rarity: 'normal' | 'rare' | 'epic' | 'unique' | 'legendary';
}
