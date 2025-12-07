import { Bead, BeadColor, Intention, Recipe } from './types';

// NOTE: Ensure these PNG files are present in your project root directory.
export const BEADS_DATA: Bead[] = [
  {
    id: 'black-tourmaline',
    name: 'Black Tourmaline',
    intention: Intention.PROTECTION,
    colorCategory: BeadColor.BLACK,
    price: 55,
    description: 'Repels negative energy and promotes grounding.',
    chakra: 'Root',
    imageUrl: './black-tourmaline.png'
  },
  {
    id: 'rose-quartz',
    name: 'Rose Quartz',
    intention: Intention.LOVE,
    colorCategory: BeadColor.PINK,
    price: 45,
    description: 'The stone of universal love. Restores trust and harmony.',
    chakra: 'Heart',
    imageUrl: './rose-quartz.png'
  },
  {
    id: 'citrine',
    name: 'Citrine',
    intention: Intention.SUCCESS,
    colorCategory: BeadColor.CLEAR,
    price: 60,
    description: 'Attracts wealth, prosperity and success.',
    chakra: 'Solar Plexus',
    imageUrl: './citrine.png'
  },
  {
    id: 'amethyst',
    name: 'Amethyst',
    intention: Intention.INTUITION,
    colorCategory: BeadColor.PURPLE,
    price: 50,
    description: 'Relieves stress and strain, soothes irritability.',
    chakra: 'Third Eye',
    imageUrl: './amethyst.png'
  },
  {
    id: 'carnelian',
    name: 'Carnelian',
    intention: Intention.VITALITY,
    colorCategory: BeadColor.RED,
    price: 45,
    description: 'Restores vitality and motivation, stimulates creativity.',
    chakra: 'Sacral',
    imageUrl: './carnelian.png'
  },
  {
    id: 'lapis-lazuli',
    name: 'Lapis Lazuli',
    intention: Intention.INTUITION,
    colorCategory: BeadColor.BLUE,
    price: 65,
    description: 'Encourages self-awareness and reveals inner truth.',
    chakra: 'Throat',
    imageUrl: './lapis-lazuli.png'
  },
  {
    id: 'green-aventurine',
    name: 'Green Aventurine',
    intention: Intention.SUCCESS,
    colorCategory: BeadColor.GREEN,
    price: 40,
    description: 'The Stone of Opportunity, thought to be the luckiest of all crystals.',
    chakra: 'Heart',
    imageUrl: './green-aventurine.png'
  },
  {
    id: 'tigers-eye',
    name: 'Tiger\'s Eye',
    intention: Intention.VITALITY,
    colorCategory: BeadColor.BROWN,
    price: 48,
    description: 'A stone of protection that may also bring good luck.',
    chakra: 'Solar Plexus',
    imageUrl: './tigers-eye.png'
  },
  {
    id: 'moonstone',
    name: 'Moonstone',
    intention: Intention.INTUITION,
    colorCategory: BeadColor.CLEAR,
    price: 70,
    description: 'A stone of new beginnings. Promotes inner growth and strength.',
    chakra: 'Crown',
    imageUrl: './moonstone.png'
  },
  {
    id: 'obsidian',
    name: 'Obsidian',
    intention: Intention.PROTECTION,
    colorCategory: BeadColor.BLACK,
    price: 52,
    description: 'Truth-enhancing. A strongly protective stone, forming a shield.',
    chakra: 'Root',
    imageUrl: './obsidian.png'
  },
  {
    id: 'rhodonite',
    name: 'Rhodonite',
    intention: Intention.LOVE,
    colorCategory: BeadColor.PINK,
    price: 58,
    description: 'A stone of compassion, an emotional balancer.',
    chakra: 'Heart',
    imageUrl: './rhodonite.png'
  },
  {
    id: 'malachite',
    name: 'Malachite',
    intention: Intention.SUCCESS,
    colorCategory: BeadColor.GREEN,
    price: 80,
    description: 'Absorbs negative energies and pollutants.',
    chakra: 'Heart',
    imageUrl: './malachite.png'
  },
];

export const RECIPES: Recipe[] = [
  {
    id: 'calm-focus',
    name: 'Calm & Focus',
    intention: 'Clarity',
    description: 'Amethyst & Clear tones for a sharp mind.',
    beadIds: ['amethyst', 'moonstone', 'amethyst', 'moonstone', 'amethyst'],
  },
  {
    id: 'love-self-worth',
    name: 'Love & Self-Worth',
    intention: 'Compassion',
    description: 'Rose Quartz & Rhodonite to open the heart.',
    beadIds: ['rose-quartz', 'rhodonite', 'rose-quartz', 'rhodonite', 'moonstone'],
  },
  {
    id: 'grounded-confidence',
    name: 'Grounded Confidence',
    intention: 'Power',
    description: 'Tiger\'s Eye & Tourmaline for strength.',
    beadIds: ['black-tourmaline', 'tigers-eye', 'carnelian', 'tigers-eye', 'black-tourmaline'],
  },
];

export const BRACELET_SIZE = 9; // Number of visual slots for the bracelet