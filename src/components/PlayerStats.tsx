import React from 'react';
import { useGameContext } from '../context/GameContext';
import { Heart, Zap, Shield, Coins } from 'lucide-react';

const PlayerStats: React.FC = () => {
  const { gameState } = useGameContext();
  const { player } = gameState;

  const StatBar: React.FC<{ 
    icon: React.ReactNode; 
    label: string; 
    current: number; 
    max: number; 
    color: string 
  }> = ({ icon, label, current, max, color }) => {
    const percentage = (current / max) * 100;
    
    return (
      <div className="flex items-center gap-2 bg-black/30 rounded-lg p-2">
        <div className={`text-${color}-400`}>{icon}</div>
        <div className="flex-1">
          <div className="flex justify-between text-sm text-white mb-1">
            <span>{label}</span>
            <span>{current}/{max}</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className={`bg-${color}-500 h-2 rounded-full transition-all duration-300`}
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-4 shadow-xl">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Character Info */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-2xl font-bold text-white">
            {player.name.charAt(0)}
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">{player.name}</h2>
            <p className="text-yellow-400">Nivel {player.level}</p>
            <p className="text-gray-300 text-sm">Exp: {player.exp}/{player.level * 100}</p>
          </div>
        </div>

        {/* Stats Bars */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
          <StatBar
            icon={<Heart className="w-4 h-4" />}
            label="Vida"
            current={player.hp}
            max={player.maxHp}
            color="red"
          />
          <StatBar
            icon={<Zap className="w-4 h-4" />}
            label="Energía"
            current={player.energy}
            max={player.maxEnergy}
            color="blue"
          />
          <StatBar
            icon={<Shield className="w-4 h-4" />}
            label="Defensa"
            current={player.defense}
            max={50}
            color="green"
          />
          <div className="flex items-center gap-2 bg-black/30 rounded-lg p-2">
            <Coins className="w-4 h-4 text-yellow-400" />
            <span className="text-white">{player.gold} Oro</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerStats;