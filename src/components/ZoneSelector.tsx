import React from 'react';
import { useGameContext } from '../context/GameContext';
import { MapPin, Shield, Sword } from 'lucide-react';
import { ZONES } from '../data/GameData';

const ZoneSelector: React.FC = () => {
  const { gameState, gameActions, currentPlayer } = useGameContext();

  return (
    <div className="bg-gradient-to-br from-blue-800 to-blue-900 rounded-xl p-6 shadow-xl mb-4">
      <div className="flex items-center gap-2 mb-4">
        <MapPin className="w-6 h-6 text-blue-300" />
        <h3 className="text-xl font-bold text-white">Zonas Disponibles</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {ZONES.map((zone) => {
          const canEnter = zone.safe || currentPlayer.level >= zone.minLevel;
          const isCurrentZone = gameState.currentZone === zone.name;

          return (
            <button
              key={zone.name}
              onClick={() => gameActions.changeZone(zone.name)}
              disabled={!canEnter}
              className={`p-4 rounded-lg transition-all text-left ${
                isCurrentZone
                  ? 'bg-green-600 text-white shadow-lg'
                  : canEnter
                  ? 'bg-blue-700/50 text-blue-100 hover:bg-blue-600/70'
                  : 'bg-gray-700/50 text-gray-400 cursor-not-allowed'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-bold">{zone.name}</h4>
                {zone.safe ? (
                  <Shield className="w-4 h-4 text-green-400" />
                ) : (
                  <Sword className="w-4 h-4 text-red-400" />
                )}
              </div>
              
              <div className="text-sm opacity-80">
                {zone.safe ? (
                  <span>Zona Segura</span>
                ) : (
                  <span>Nivel {zone.minLevel}-{zone.maxLevel}</span>
                )}
              </div>
              
              {!canEnter && (
                <div className="text-xs text-red-300 mt-1">
                  Requiere nivel {zone.minLevel}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ZoneSelector;