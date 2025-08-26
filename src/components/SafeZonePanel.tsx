import React from 'react';
import { useGameContext } from '../context/GameContext';
import { Store, Crown, Hammer, Package, Users } from 'lucide-react';

const SafeZonePanel: React.FC = () => {
  const { gameActions, currentPlayer } = useGameContext();

  return (
    <div className="bg-gradient-to-br from-green-800 to-green-900 rounded-xl p-6 shadow-xl mb-4">
      <h3 className="text-xl font-bold text-white mb-4 text-center">
        🏛️ Servicios de Zona Segura
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <button
          onClick={gameActions.toggleShop}
          className="group bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105"
        >
          <div className="flex flex-col items-center gap-2">
            <Store className="w-6 h-6 group-hover:animate-bounce" />
            <span className="text-sm">Tienda Normal</span>
          </div>
        </button>

        <button
          onClick={gameActions.toggleVipShop}
          className="group bg-gradient-to-r from-yellow-600 to-yellow-700 hover:from-yellow-700 hover:to-yellow-800 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105"
        >
          <div className="flex flex-col items-center gap-2">
            <Crown className="w-6 h-6 group-hover:animate-bounce" />
            <span className="text-sm">Tienda VIP</span>
            <span className="text-xs">({currentPlayer.vipCoins} 💎)</span>
          </div>
        </button>

        <button
          onClick={gameActions.toggleRefinement}
          className="group bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105"
        >
          <div className="flex flex-col items-center gap-2">
            <Hammer className="w-6 h-6 group-hover:animate-bounce" />
            <span className="text-sm">Refinamiento</span>
          </div>
        </button>

        <button
          onClick={gameActions.toggleVault}
          className="group bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105"
        >
          <div className="flex flex-col items-center gap-2">
            <Package className="w-6 h-6 group-hover:animate-bounce" />
            <span className="text-sm">Baúl Personal</span>
          </div>
        </button>

        <button
          onClick={gameActions.startGroupCombat}
          className="group bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105"
        >
          <div className="flex flex-col items-center gap-2">
            <Users className="w-6 h-6 group-hover:animate-bounce" />
            <span className="text-sm">Combate Grupal</span>
          </div>
        </button>

        <button
          onClick={() => gameActions.addVipCoins(50)}
          className="group bg-gradient-to-r from-pink-600 to-pink-700 hover:from-pink-700 hover:to-pink-800 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-lg">📚</span>
            <span className="text-xs">Premio por Estudios</span>
            <span className="text-xs">+50 💎</span>
          </div>
        </button>
      </div>
    </div>
  );
};

export default SafeZonePanel;