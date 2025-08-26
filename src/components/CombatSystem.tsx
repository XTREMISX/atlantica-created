import React from 'react';
import { useGameContext } from '../context/GameContext';
import { Sword, Shield, Heart } from 'lucide-react';

const CombatSystem: React.FC = () => {
  const { gameState, gameActions } = useGameContext();
  const { currentEnemy, combatLog, player } = gameState;

  if (!currentEnemy) return null;

  const enemyHealthPercent = (currentEnemy.hp / currentEnemy.maxHp) * 100;

  return (
    <div className="bg-gradient-to-br from-red-900 to-red-800 rounded-xl p-6 shadow-xl mb-4">
      <h3 className="text-2xl font-bold text-white mb-4 text-center">
        ⚔️ COMBATE ⚔️
      </h3>

      {/* Enemy Info */}
      <div className="bg-black/30 rounded-lg p-4 mb-4">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-xl font-bold text-red-300">{currentEnemy.name}</h4>
          <span className="text-yellow-400">Nivel {currentEnemy.level}</span>
        </div>
        
        <div className="flex items-center gap-2 mb-2">
          <Heart className="w-4 h-4 text-red-400" />
          <div className="flex-1">
            <div className="flex justify-between text-sm text-white mb-1">
              <span>HP</span>
              <span>{currentEnemy.hp}/{currentEnemy.maxHp}</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className="bg-red-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${enemyHealthPercent}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Combat Actions */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <button
          onClick={gameActions.attack}
          className="group bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105"
        >
          <div className="flex items-center justify-center gap-2">
            <Sword className="w-5 h-5 group-hover:animate-pulse" />
            <span>Atacar</span>
          </div>
        </button>

        <button
          onClick={gameActions.defend}
          className="group bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105"
        >
          <div className="flex items-center justify-center gap-2">
            <Shield className="w-5 h-5 group-hover:animate-pulse" />
            <span>Defenderse</span>
          </div>
        </button>
      </div>

      {/* Combat Log */}
      <div className="bg-black/50 rounded-lg p-4 max-h-40 overflow-y-auto">
        <h5 className="text-white font-bold mb-2">Registro de Combate:</h5>
        <div className="space-y-1">
          {combatLog.map((log, index) => (
            <p key={index} className="text-gray-300 text-sm">
              {log}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CombatSystem;