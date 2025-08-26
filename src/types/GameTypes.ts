export interface Player {
  id: string;
  name: string;
  level: number;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  attack: number;
  defense: number;
  speed: number;
  criticalChance: number;
  exp: number;
  gold: number;
  vipCoins: number;
  x: number;
  y: number;
  zone: string;
  equipment: Equipment;
  inventory: Item[];
  pet: Pet | null;
}

export interface Equipment {
  helmet: Item | null;
  chestplate: Item | null;
  gloves: Item | null;
  boots: Item | null;
  weapon: Item | null;
  accessory: Item | null;
}

export interface Item {
  id: string;
  name: string;
  type: 'weapon' | 'armor' | 'accessory' | 'potion' | 'stone' | 'misc';
  slot?: 'helmet' | 'chestplate' | 'gloves' | 'boots' | 'weapon' | 'accessory';
  level: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  refinement: number;
  maxRefinement: number;
  stats: ItemStats;
  skills: ItemSkill[];
  price: number;
  vipPrice?: number;
  description: string;
  stackable?: boolean;
  quantity?: number;
}

export interface ItemStats {
  attack?: number;
  defense?: number;
  hp?: number;
  mp?: number;
  speed?: number;
  criticalChance?: number;
  magicResistance?: number;
  damageReflection?: number;
}

export interface ItemSkill {
  name: string;
  description: string;
  effect: string;
  cooldown: number;
}

export interface Pet {
  id: string;
  name: string;
  type: 'normal' | 'vip';
  buffs: PetBuff[];
  price: number;
  vipPrice?: number;
}

export interface PetBuff {
  stat: string;
  value: number;
  percentage: boolean;
}

export interface Enemy {
  name: string;
  level: number;
  hp: number;
  maxHp: number;
  attack: number;
  defense: number;
  gold: number;
  exp: number;
  isBoss: boolean;
}

export interface Zone {
  name: string;
  safe: boolean;
  minLevel: number;
  maxLevel: number;
  enemies: string[];
}

export interface GameState {
  players: Player[];
  currentPlayerId: string;
  currentZone: string;
  inCombat: boolean;
  currentEnemy: Enemy | null;
  combatLog: string[];
  showShop: boolean;
  showVipShop: boolean;
  showInventory: boolean;
  showRefinement: boolean;
  showVault: boolean;
  vault: Item[];
  groupCombat: boolean;
}