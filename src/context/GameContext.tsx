import React, { createContext, useContext, useState, ReactNode } from 'react';
import { GameState, Player, Item, Pet, Enemy } from '../types/GameTypes';
import { ZONES, ENEMIES, NORMAL_SHOP_ITEMS, VIP_SHOP_ITEMS, VIP_PETS, NORMAL_PETS } from '../data/GameData';

interface GameActions {
  // Navigation
  changeZone: (zoneName: string) => void;
  
  // Combat
  startCombat: (enemyName?: string) => void;
  attack: () => void;
  defend: () => void;
  useItem: (item: Item) => void;
  endCombat: () => void;
  
  // Shops
  toggleShop: () => void;
  toggleVipShop: () => void;
  buyItem: (item: Item, isVip?: boolean) => void;
  buyPet: (pet: Pet, isVip?: boolean) => void;
  
  // Inventory & Equipment
  toggleInventory: () => void;
  equipItem: (item: Item) => void;
  unequipItem: (slot: string) => void;
  
  // Refinement
  toggleRefinement: () => void;
  refineItem: (item: Item, stone: Item) => void;
  
  // Vault
  toggleVault: () => void;
  storeInVault: (item: Item) => void;
  retrieveFromVault: (item: Item) => void;
  
  // VIP System
  addVipCoins: (amount: number) => void;
  
  // Multiplayer
  switchPlayer: (playerId: string) => void;
  startGroupCombat: () => void;
}

interface GameContextType {
  gameState: GameState;
  gameActions: GameActions;
  currentPlayer: Player;
  currentZone: any;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const createInitialPlayer = (id: string, name: string): Player => ({
  id,
  name,
  level: 1,
  hp: 100,
  maxHp: 100,
  mp: 50,
  maxMp: 50,
  attack: 15,
  defense: 10,
  speed: 10,
  criticalChance: 5,
  exp: 0,
  gold: 500,
  vipCoins: 0,
  x: 0,
  y: 0,
  zone: 'Ciudad Segura',
  equipment: {
    helmet: null,
    chestplate: null,
    gloves: null,
    boots: null,
    weapon: null,
    accessory: null
  },
  inventory: [
    { ...NORMAL_SHOP_ITEMS[2], quantity: 5 }, // Pociones
    { ...NORMAL_SHOP_ITEMS[3], quantity: 10 } // Piedras básicas
  ],
  pet: null
});

const initialGameState: GameState = {
  players: [
    createInitialPlayer('player1', 'Jugador 1'),
    createInitialPlayer('player2', 'Jugador 2'),
    createInitialPlayer('player3', 'Jugador 3')
  ],
  currentPlayerId: 'player1',
  currentZone: 'Ciudad Segura',
  inCombat: false,
  currentEnemy: null,
  combatLog: [],
  showShop: false,
  showVipShop: false,
  showInventory: false,
  showRefinement: false,
  showVault: false,
  vault: [],
  groupCombat: false
};

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [gameState, setGameState] = useState<GameState>(initialGameState);

  const currentPlayer = gameState.players.find(p => p.id === gameState.currentPlayerId)!;
  const currentZone = ZONES.find(z => z.name === gameState.currentZone)!;

  const gameActions: GameActions = {
    changeZone: (zoneName: string) => {
      const zone = ZONES.find(z => z.name === zoneName);
      if (!zone) return;
      
      if (!zone.safe && currentPlayer.level < zone.minLevel) {
        alert(`Necesitas nivel ${zone.minLevel} para entrar a ${zoneName}`);
        return;
      }

      setGameState(prev => ({
        ...prev,
        currentZone: zoneName,
        players: prev.players.map(p => 
          p.id === prev.currentPlayerId ? { ...p, zone: zoneName } : p
        )
      }));
    },

    startCombat: (enemyName?: string) => {
      if (currentZone.safe) {
        alert('No puedes combatir en una zona segura');
        return;
      }

      const availableEnemies = currentZone.enemies;
      const selectedEnemy = enemyName || availableEnemies[Math.floor(Math.random() * availableEnemies.length)];
      const enemy = { ...ENEMIES[selectedEnemy] };

      setGameState(prev => ({
        ...prev,
        inCombat: true,
        currentEnemy: enemy,
        combatLog: [`¡Un ${enemy.name} apareció!`]
      }));
    },

    attack: () => {
      if (!gameState.currentEnemy) return;

      const totalAttack = currentPlayer.attack + (currentPlayer.equipment.weapon?.stats.attack || 0);
      const damage = Math.max(1, totalAttack - gameState.currentEnemy.defense + Math.floor(Math.random() * 10) - 5);
      
      const isCritical = Math.random() * 100 < currentPlayer.criticalChance;
      const finalDamage = isCritical ? damage * 2 : damage;

      setGameState(prev => {
        if (!prev.currentEnemy) return prev;

        const newEnemyHp = Math.max(0, prev.currentEnemy.hp - finalDamage);
        let newLog = [...prev.combatLog, `Atacas por ${finalDamage} de daño${isCritical ? ' ¡CRÍTICO!' : ''}!`];

        if (newEnemyHp <= 0) {
          const expGained = prev.currentEnemy.exp;
          const goldGained = prev.currentEnemy.gold;
          
          newLog.push(`¡${prev.currentEnemy.name} derrotado!`);
          newLog.push(`Ganaste ${expGained} EXP y ${goldGained} oro`);

          return {
            ...prev,
            players: prev.players.map(p => 
              p.id === prev.currentPlayerId 
                ? { ...p, exp: p.exp + expGained, gold: p.gold + goldGained }
                : p
            ),
            combatLog: newLog,
            inCombat: false,
            currentEnemy: null
          };
        }

        // Enemy attacks back
        const enemyDamage = Math.max(1, prev.currentEnemy.attack - currentPlayer.defense);
        const newPlayerHp = Math.max(0, currentPlayer.hp - enemyDamage);
        
        newLog.push(`${prev.currentEnemy.name} ataca por ${enemyDamage} de daño!`);

        return {
          ...prev,
          players: prev.players.map(p => 
            p.id === prev.currentPlayerId ? { ...p, hp: newPlayerHp } : p
          ),
          currentEnemy: { ...prev.currentEnemy, hp: newEnemyHp },
          combatLog: newLog
        };
      });
    },

    defend: () => {
      if (!gameState.currentEnemy) return;

      const reducedDamage = Math.max(1, Math.floor(gameState.currentEnemy.attack / 3));
      
      setGameState(prev => {
        if (!prev.currentEnemy) return prev;
        
        const newPlayerHp = Math.max(0, currentPlayer.hp - reducedDamage);
        
        return {
          ...prev,
          players: prev.players.map(p => 
            p.id === prev.currentPlayerId ? { ...p, hp: newPlayerHp } : p
          ),
          combatLog: [
            ...prev.combatLog,
            `Te defiendes reduciendo el daño!`,
            `${prev.currentEnemy.name} ataca por ${reducedDamage} de daño!`
          ]
        };
      });
    },

    useItem: (item: Item) => {
      if (item.type === 'potion') {
        setGameState(prev => ({
          ...prev,
          players: prev.players.map(p => 
            p.id === prev.currentPlayerId 
              ? { 
                  ...p, 
                  hp: Math.min(p.maxHp, p.hp + (item.stats.hp || 0)),
                  mp: Math.min(p.maxMp, p.mp + (item.stats.mp || 0)),
                  inventory: p.inventory.map(invItem => 
                    invItem.id === item.id && invItem.quantity && invItem.quantity > 1
                      ? { ...invItem, quantity: invItem.quantity - 1 }
                      : invItem
                  ).filter(invItem => !(invItem.id === item.id && (!invItem.quantity || invItem.quantity <= 1)))
                }
              : p
          ),
          combatLog: gameState.inCombat 
            ? [...gameState.combatLog, `Usaste ${item.name}!`]
            : gameState.combatLog
        }));
      }
    },

    endCombat: () => {
      setGameState(prev => ({
        ...prev,
        inCombat: false,
        currentEnemy: null,
        combatLog: []
      }));
    },

    toggleShop: () => {
      if (!currentZone.safe) {
        alert('Solo puedes acceder a las tiendas en zonas seguras');
        return;
      }
      setGameState(prev => ({ ...prev, showShop: !prev.showShop }));
    },

    toggleVipShop: () => {
      if (!currentZone.safe) {
        alert('Solo puedes acceder a las tiendas en zonas seguras');
        return;
      }
      setGameState(prev => ({ ...prev, showVipShop: !prev.showVipShop }));
    },

    buyItem: (item: Item, isVip = false) => {
      const cost = isVip ? item.vipPrice || 0 : item.price;
      const currency = isVip ? 'vipCoins' : 'gold';
      
      if (currentPlayer[currency] < cost) {
        alert(`No tienes suficientes ${isVip ? 'Monedas VIP' : 'monedas de oro'}`);
        return;
      }

      if (currentPlayer.level < item.level) {
        alert(`Necesitas nivel ${item.level} para comprar este ítem`);
        return;
      }

      setGameState(prev => ({
        ...prev,
        players: prev.players.map(p => 
          p.id === prev.currentPlayerId 
            ? { 
                ...p, 
                [currency]: p[currency] - cost,
                inventory: [...p.inventory, { ...item, quantity: item.stackable ? 1 : undefined }]
              }
            : p
        )
      }));
    },

    buyPet: (pet: Pet, isVip = false) => {
      const cost = isVip ? pet.vipPrice || 0 : pet.price;
      const currency = isVip ? 'vipCoins' : 'gold';
      
      if (currentPlayer[currency] < cost) {
        alert(`No tienes suficientes ${isVip ? 'Monedas VIP' : 'monedas de oro'}`);
        return;
      }

      setGameState(prev => ({
        ...prev,
        players: prev.players.map(p => 
          p.id === prev.currentPlayerId 
            ? { ...p, [currency]: p[currency] - cost, pet }
            : p
        )
      }));
    },

    toggleInventory: () => {
      setGameState(prev => ({ ...prev, showInventory: !prev.showInventory }));
    },

    equipItem: (item: Item) => {
      if (!item.slot) return;

      setGameState(prev => ({
        ...prev,
        players: prev.players.map(p => 
          p.id === prev.currentPlayerId 
            ? { 
                ...p, 
                equipment: { ...p.equipment, [item.slot!]: item },
                inventory: p.inventory.filter(invItem => invItem.id !== item.id)
              }
            : p
        )
      }));
    },

    unequipItem: (slot: string) => {
      const equippedItem = currentPlayer.equipment[slot as keyof typeof currentPlayer.equipment];
      if (!equippedItem) return;

      setGameState(prev => ({
        ...prev,
        players: prev.players.map(p => 
          p.id === prev.currentPlayerId 
            ? { 
                ...p, 
                equipment: { ...p.equipment, [slot]: null },
                inventory: [...p.inventory, equippedItem]
              }
            : p
        )
      }));
    },

    toggleRefinement: () => {
      if (!currentZone.safe) {
        alert('Solo puedes refinar en zonas seguras');
        return;
      }
      setGameState(prev => ({ ...prev, showRefinement: !prev.showRefinement }));
    },

    refineItem: (item: Item, stone: Item) => {
      if (item.refinement >= item.maxRefinement) {
        alert('Este ítem ya está al máximo refinamiento');
        return;
      }

      const successRate = stone.name.includes('Perfecta') ? 100 : 70;
      const success = Math.random() * 100 < successRate;

      setGameState(prev => ({
        ...prev,
        players: prev.players.map(p => 
          p.id === prev.currentPlayerId 
            ? { 
                ...p,
                inventory: p.inventory.map(invItem => {
                  if (invItem.id === item.id && success) {
                    return { ...invItem, refinement: invItem.refinement + 1 };
                  }
                  if (invItem.id === stone.id) {
                    return invItem.quantity && invItem.quantity > 1
                      ? { ...invItem, quantity: invItem.quantity - 1 }
                      : invItem;
                  }
                  return invItem;
                }).filter(invItem => !(invItem.id === stone.id && (!invItem.quantity || invItem.quantity <= 1)))
              }
            : p
        )
      }));

      alert(success ? '¡Refinamiento exitoso!' : 'Refinamiento falló');
    },

    toggleVault: () => {
      if (!currentZone.safe) {
        alert('Solo puedes acceder al baúl en zonas seguras');
        return;
      }
      setGameState(prev => ({ ...prev, showVault: !prev.showVault }));
    },

    storeInVault: (item: Item) => {
      setGameState(prev => ({
        ...prev,
        vault: [...prev.vault, item],
        players: prev.players.map(p => 
          p.id === prev.currentPlayerId 
            ? { ...p, inventory: p.inventory.filter(invItem => invItem.id !== item.id) }
            : p
        )
      }));
    },

    retrieveFromVault: (item: Item) => {
      setGameState(prev => ({
        ...prev,
        vault: prev.vault.filter(vaultItem => vaultItem.id !== item.id),
        players: prev.players.map(p => 
          p.id === prev.currentPlayerId 
            ? { ...p, inventory: [...p.inventory, item] }
            : p
        )
      }));
    },

    addVipCoins: (amount: number) => {
      setGameState(prev => ({
        ...prev,
        players: prev.players.map(p => 
          p.id === prev.currentPlayerId 
            ? { ...p, vipCoins: p.vipCoins + amount }
            : p
        )
      }));
    },

    switchPlayer: (playerId: string) => {
      setGameState(prev => ({ ...prev, currentPlayerId: playerId }));
    },

    startGroupCombat: () => {
      const bossEnemies = Object.values(ENEMIES).filter(e => e.isBoss);
      const randomBoss = bossEnemies[Math.floor(Math.random() * bossEnemies.length)];
      
      setGameState(prev => ({
        ...prev,
        inCombat: true,
        groupCombat: true,
        currentEnemy: { ...randomBoss },
        combatLog: [`¡Los 3 jugadores se enfrentan al ${randomBoss.name}!`]
      }));
    }
  };

  return (
    <GameContext.Provider value={{ gameState, gameActions, currentPlayer, currentZone }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGameContext = () => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGameContext must be used within a GameProvider');
  }
  return context;
};