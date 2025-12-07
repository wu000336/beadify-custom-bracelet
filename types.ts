export enum Intention {
  PROTECTION = 'Protection & Grounding',
  LOVE = 'Love & Harmony',
  SUCCESS = 'Success & Abundance',
  INTUITION = 'Intuition & Spirit',
  VITALITY = 'Vitality & Strength',
}

export enum BeadColor {
  BLACK = 'Black',
  RED = 'Red',
  GREEN = 'Green',
  BLUE = 'Blue',
  PINK = 'Pink',
  PURPLE = 'Purple',
  CLEAR = 'Clear/White',
  BROWN = 'Brown/Earth',
}

export interface Bead {
  id: string;
  name: string;
  intention: Intention;
  colorCategory: BeadColor;
  price: number;
  description: string;
  chakra?: string;
  imageUrl: string; // Placeholder URL in this demo
}

export interface Recipe {
  id: string;
  name: string;
  intention: string;
  beadIds: string[]; // List of bead IDs to populate the bracelet
  description: string;
}

export interface DraggedItem {
  type: 'NEW_BEAD' | 'EXISTING_BEAD';
  bead?: Bead;
  index?: number; // If dragging from the bracelet itself
}
