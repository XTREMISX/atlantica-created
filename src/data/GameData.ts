import { Item, Pet, Zone, Enemy } from '../types/GameTypes';

export const ZONES: Zone[] = [
  { name: 'Ciudad Segura', safe: true, minLevel: 1, maxLevel: 100, enemies: [] },
  { name: 'Bosque de Principiantes', safe: false, minLevel: 1, maxLevel: 5, enemies: ['Slime Verde', 'Goblin Débil'] },
  { name: 'Cueva Oscura', safe: false, minLevel: 5, maxLevel: 15, enemies: ['Murciélago Gigante', 'Esqueleto'] },
  { name: 'Montaña Helada', safe: false, minLevel: 15, maxLevel: 30, enemies: ['Lobo de Hielo', 'Yeti'] },
  { name: 'Volcán Ardiente', safe: false, minLevel: 30, maxLevel: 50, enemies: ['Salamandra', 'Dragón Menor'] },
  { name: 'Reino Sombrio', safe: false, minLevel: 50, maxLevel: 100, enemies: ['Demonio', 'Lich Rey'] }
];

export const ENEMIES: { [key: string]: Enemy } = {
  'Slime Verde': { name: 'Slime Verde', level: 2, hp: 30, maxHp: 30, attack: 8, defense: 2, gold: 10, exp: 15, isBoss: false },
  'Goblin Débil': { name: 'Goblin Débil', level: 3, hp: 45, maxHp: 45, attack: 12, defense: 4, gold: 15, exp: 20, isBoss: false },
  'Murciélago Gigante': { name: 'Murciélago Gigante', level: 8, hp: 80, maxHp: 80, attack: 18, defense: 6, gold: 25, exp: 35, isBoss: false },
  'Esqueleto': { name: 'Esqueleto', level: 10, hp: 120, maxHp: 120, attack: 25, defense: 10, gold: 40, exp: 50, isBoss: false },
  'Lobo de Hielo': { name: 'Lobo de Hielo', level: 18, hp: 200, maxHp: 200, attack: 35, defense: 15, gold: 60, exp: 80, isBoss: false },
  'Yeti': { name: 'Yeti', level: 25, hp: 400, maxHp: 400, attack: 50, defense: 25, gold: 100, exp: 150, isBoss: true },
  'Salamandra': { name: 'Salamandra', level: 35, hp: 600, maxHp: 600, attack: 70, defense: 30, gold: 150, exp: 200, isBoss: false },
  'Dragón Menor': { name: 'Dragón Menor', level: 45, hp: 1000, maxHp: 1000, attack: 90, defense: 40, gold: 250, exp: 350, isBoss: true },
  'Demonio': { name: 'Demonio', level: 60, hp: 1500, maxHp: 1500, attack: 120, defense: 50, gold: 400, exp: 500, isBoss: false },
  'Lich Rey': { name: 'Lich Rey', level: 80, hp: 3000, maxHp: 3000, attack: 180, defense: 80, gold: 800, exp: 1000, isBoss: true }
};

export const NORMAL_SHOP_ITEMS: Item[] = [
  {
    id: 'sword_1', name: 'Espada de Hierro', type: 'weapon', slot: 'weapon', level: 1, rarity: 'common',
    refinement: 0, maxRefinement: 10, stats: { attack: 15 }, skills: [], price: 100, description: 'Una espada básica de hierro'
  },
  {
    id: 'helmet_1', name: 'Casco de Cuero', type: 'armor', slot: 'helmet', level: 1, rarity: 'common',
    refinement: 0, maxRefinement: 10, stats: { defense: 8, hp: 20 }, skills: [], price: 80, description: 'Protección básica para la cabeza'
  },
  {
    id: 'potion_hp', name: 'Poción de Vida', type: 'potion', level: 1, rarity: 'common',
    refinement: 0, maxRefinement: 0, stats: { hp: 50 }, skills: [], price: 25, description: 'Restaura 50 HP', stackable: true
  },
  {
    id: 'stone_basic', name: 'Piedra de Mejora Básica', type: 'stone', level: 1, rarity: 'common',
    refinement: 0, maxRefinement: 0, stats: {}, skills: [], price: 50, description: '70% de éxito en refinamiento', stackable: true
  }
];

export const VIP_SHOP_ITEMS: Item[] = [
  {
    id: 'divine_helmet', name: 'Casco del Guerrero Divino', type: 'armor', slot: 'helmet', level: 15, rarity: 'legendary',
    refinement: 0, maxRefinement: 15, stats: { defense: 50, criticalChance: 10, mp: 100 }, 
    skills: [{ name: 'Regeneración MP', description: 'Regenera 5 MP por segundo', effect: 'mp_regen', cooldown: 0 }],
    price: 0, vipPrice: 500, description: 'Parte del Set Guerrero Divino'
  },
  {
    id: 'divine_chest', name: 'Pechera del Guerrero Divino', type: 'armor', slot: 'chestplate', level: 15, rarity: 'legendary',
    refinement: 0, maxRefinement: 15, stats: { defense: 80, attack: 60 }, 
    skills: [{ name: 'Fuerza Divina', description: '+20% ataque físico', effect: 'attack_boost', cooldown: 0 }],
    price: 0, vipPrice: 800, description: 'Parte del Set Guerrero Divino'
  },
  {
    id: 'guardian_helmet', name: 'Casco del Guardián Eterno', type: 'armor', slot: 'helmet', level: 15, rarity: 'legendary',
    refinement: 0, maxRefinement: 15, stats: { defense: 60, magicResistance: 15 }, 
    skills: [{ name: 'Resistencia Mágica', description: '+15% resistencia mágica', effect: 'magic_resist', cooldown: 0 }],
    price: 0, vipPrice: 500, description: 'Parte del Set Guardián Eterno'
  },
  {
    id: 'stone_perfect', name: 'Piedra de Refinamiento Perfecta', type: 'stone', level: 1, rarity: 'legendary',
    refinement: 0, maxRefinement: 0, stats: {}, skills: [], price: 0, vipPrice: 100, 
    description: '100% de éxito en refinamiento', stackable: true
  }
];

export const VIP_PETS: Pet[] = [
  {
    id: 'dragon_pet', name: 'Dragoncito VIP', type: 'vip',
    buffs: [
      { stat: 'attack', value: 20, percentage: true },
      { stat: 'defense', value: 20, percentage: true }
    ],
    price: 0, vipPrice: 300
  },
  {
    id: 'phoenix_pet', name: 'Fénix Dorado VIP', type: 'vip',
    buffs: [
      { stat: 'hp', value: 50, percentage: true },
      { stat: 'mp', value: 50, percentage: true }
    ],
    price: 0, vipPrice: 400
  }
];

export const NORMAL_PETS: Pet[] = [
  {
    id: 'cat_pet', name: 'Gatito Aventurero', type: 'normal',
    buffs: [{ stat: 'speed', value: 5, percentage: true }],
    price: 200, vipPrice: 0
  },
  {
    id: 'dog_pet', name: 'Perrito Guardián', type: 'normal',
    buffs: [{ stat: 'defense', value: 8, percentage: true }],
    price: 250, vipPrice: 0
  }
];