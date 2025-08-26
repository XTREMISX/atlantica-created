import React from 'react';
import { useGameContext } from '../context/GameContext';
import { Package, Sword, Shield, Heart, Star } from 'lucide-react';

const Inventory: React.FC = () => {
  const { gameState, gameActions } = useGameContext();
  const { inventory, player } = gameState;

  const getItemIcon = (type: string) => {
    switch (type) {
      case 'weapon': return <Sword className="w-4 h-4 text-red-400" />;
      case 'armor': return <Shield className="w-4 h-4 text-blue-400" />;
      case 'potion': return <Heart className="w-4 h-4 text-green-400" />;
      default: return <Star className="w-4 h-4 text-yellow-400" />;
    }
  };

  const getItemColor = (type: string) => {
    switch (type) {
      case 'weapon': return 'border-red-500/50 bg-red-500/10';
      case 'armor': return 'border-blue-500/50 bg-blue-500/10';
      case 'potion': return 'border-green-500/50 bg-green-500/10';
      default: return 'border-yellow-500/50 bg-yellow-500/10';
    }
  };

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 shadow-xl">
      <div className="flex items-center gap-2 mb-4">
        <Package className="w-6 h-6 text-purple-400" />
        <h3 className="text-lg font-bold text-white">Inventario</h3>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
        <div className="bg-black/30 rounded p-2 text-center">
          <div className="text-yellow-400 font-bold">{player.gold}</div>
          <div className="text-gray-400">Oro</div>
        </div>
        <div className="bg-black/30 rounded p-2 text-center">
          <div className="text-purple-400 font-bold">{inventory.length}</div>
          <div className="text-gray-400">Items</div>
        </div>
      </div>

      {/* Items */}
      <div className="space-y-2 max-h-80 overflow-y-auto">
        {inventory.length === 0 ? (
          <p className="text-gray-400 text-center py-4">Inventario vacío</p>
        ) : (
          inventory.map((item) => (
            <div
              key={item.id}
              className={`border rounded-lg p-3 ${getItemColor(item.type)} transition-all hover:bg-opacity-20 cursor-pointer`}
              onClick={() => item.type === 'potion' && gameActions.useItem(item)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {getItemIcon(item.type)}
                  <span className="text-white font-semibold text-sm">{item.name}</span>
                </div>
                {item.type === 'potion' && (
                  <button className="text-xs bg-green-600 hover:bg-green-700 px-2 py-1 rounded text-white transition-colors">
                    Usar
                  </button>
                )}
              </div>
              <p className="text-gray-400 text-xs mt-1">{item.description}</p>
              {item.value > 0 && (
                <p className="text-green-400 text-xs">Valor: +{item.value}</p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Inventory;