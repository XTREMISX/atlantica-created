import React from 'react';
import { useGameContext } from '../context/GameContext';
import { Users } from 'lucide-react';

const PlayerSelector: React.FC = () => {
  const { gameState, gameActions } = useGameContext();

  return (
    <div className="bg-gradient-to-r from-purple-800 to-purple-900 rounded-lg p-4 mb-4">
      <div className="flex items-center gap-2 mb-3">
        <Users className="w-5 h-5 text-purple-300" />
        <h3 className="text-white font-bold">Seleccionar Jugador</h3>
      </div>
      
      <div className="grid grid-cols-3 gap-2">
        {gameState.players.map((player) => (
          <button
            key={player.id}
            onClick={() => gameActions.switchPlayer(player.id)}
            className={`p-3 rounded-lg transition-all ${
              gameState.currentPlayerId === player.id
                ? 'bg-purple-600 text-white shadow-lg'
                : 'bg-purple-700/50 text-purple-200 hover:bg-purple-600/70'
            }`}
          >
            <div className="text-center">
              <div className="text-lg font-bold">{player.name}</div>
              <div className="text-sm">Nivel {player.level}</div>
              <div className="text-xs">{player.zone}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default PlayerSelector;