import React from 'react';
import { useGameContext } from '../context/GameContext';
import { X, Coins, Crown } from 'lucide-react';
import { NORMAL_SHOP_ITEMS, VIP_SHOP_ITEMS, NORMAL_PETS, VIP_PETS } from '../data/GameData';

interface ShopModalProps {
  isVip?: boolean;
}

const ShopModal: React.FC<ShopModalProps> = ({ isVip = false }) => {
  const { gameActions, currentPlayer } = useGameContext();
  
  const items = isVip ? VIP_SHOP_ITEMS : NORMAL_SHOP_ITEMS;
  const pets = isVip ? VIP_PETS : NORMAL_PETS;
  const currency = isVip ? currentPlayer.vipCoins : currentPlayer.gold;
  const currencyIcon = isVip ? '💎' : '🪙';

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'legendary': return 'border-yellow-500 bg-yellow-500/10';
      case 'epic': return 'border-purple-500 bg-purple-500/10';
      case 'rare': return 'border-blue-500 bg-blue-500/10';
      default: return 'border-gray-500 bg-gray-500/10';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            {isVip ? <Crown className="w-6 h-6 text-yellow-400" /> : <Coins className="w-6 h-6 text-yellow-400" />}
            <h2 className="text-2xl font-bold text-white">
              {isVip ? 'Tienda VIP' : 'Tienda Normal'}
            </h2>
            <span className="text-lg text-yellow-400">
              {currency} {currencyIcon}
            </span>
          </div>
          <button
            onClick={isVip ? gameActions.toggleVipShop : gameActions.toggleShop}
            className="text-gray-400 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {isVip && (
          <div className="bg-yellow-900/30 border border-yellow-500/50 rounded-lg p-4 mb-6">
            <h3 className="text-yellow-400 font-bold mb-2">💡 Información VIP</h3>
            <p className="text-yellow-200 text-sm">
              Las Monedas VIP se obtienen como premio por buenas notas y aprovechamiento escolar. 
              ¡Estudia bien para conseguir los mejores ítems!
            </p>
          </div>
        )}

        {/* Items Section */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-white mb-4">Ítems</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item) => {
              const cost = isVip ? item.vipPrice || 0 : item.price;
              const canBuy = currency >= cost && currentPlayer.level >= item.level;

              return (
                <div
                  key={item.id}
                  className={`border rounded-lg p-4 ${getRarityColor(item.rarity)} transition-all hover:bg-opacity-20`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-white">{item.name}</h4>
                    <span className="text-xs bg-gray-700 px-2 py-1 rounded text-white">
                      Lv.{item.level}
                    </span>
                  </div>
                  
                  <p className="text-gray-300 text-sm mb-3">{item.description}</p>
                  
                  {item.refinement > 0 && (
                    <div className="text-green-400 text-xs mb-2">
                      Refinamiento: +{item.refinement}
                    </div>
                  )}

                  <div className="flex justify-between items-center">
                    <span className="text-yellow-400 font-bold">
                      {cost} {currencyIcon}
                    </span>
                    <button
                      onClick={() => gameActions.buyItem(item, isVip)}
                      disabled={!canBuy}
                      className={`px-3 py-1 rounded text-sm font-bold transition-colors ${
                        canBuy
                          ? 'bg-green-600 hover:bg-green-700 text-white'
                          : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {canBuy ? 'Comprar' : 'No disponible'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pets Section */}
        <div>
          <h3 className="text-xl font-bold text-white mb-4">Mascotas</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pets.map((pet) => {
              const cost = isVip ? pet.vipPrice || 0 : pet.price;
              const canBuy = currency >= cost;

              return (
                <div
                  key={pet.id}
                  className={`border rounded-lg p-4 ${
                    pet.type === 'vip' ? 'border-yellow-500 bg-yellow-500/10' : 'border-blue-500 bg-blue-500/10'
                  }`}
                >
                  <h4 className="font-bold text-white mb-2">{pet.name}</h4>
                  
                  <div className="mb-3">
                    {pet.buffs.map((buff, index) => (
                      <div key={index} className="text-green-400 text-sm">
                        +{buff.value}{buff.percentage ? '%' : ''} {buff.stat}
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-yellow-400 font-bold">
                      {cost} {currencyIcon}
                    </span>
                    <button
                      onClick={() => gameActions.buyPet(pet, isVip)}
                      disabled={!canBuy}
                      className={`px-3 py-1 rounded text-sm font-bold transition-colors ${
                        canBuy
                          ? 'bg-green-600 hover:bg-green-700 text-white'
                          : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {canBuy ? 'Adoptar' : 'No disponible'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopModal;