import React from 'react';
import { useGameContext } from '../context/GameContext';
import PlayerSelector from './PlayerSelector';
import ZoneSelector from './ZoneSelector';
import SafeZonePanel from './SafeZonePanel';
import ShopModal from './ShopModal';
import { ArrowLeft } from 'lucide-react';

interface GameScreenProps {
  onBackToMenu: () => void;
}

const GameScreen: React.FC<GameScreenProps> = ({ onBackToMenu }) => {
  const { gameState, currentZone } = useGameContext();

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <button
            onClick={onBackToMenu}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Menú Principal
          </button>
          <h1 className="text-2xl font-bold text-white">Aventuras RPG</h1>
          <div className="text-white text-sm">
            Zona: {gameState.currentZone}
          </div>
        </div>

        {/* Player Selector */}
        <PlayerSelector />

        {/* Zone Selector */}
        <ZoneSelector />

        {/* Safe Zone Services */}
        {currentZone.safe && <SafeZonePanel />}

        {/* Modals */}
        {gameState.showShop && <ShopModal />}
        {gameState.showVipShop && <ShopModal isVip />}
      </div>
    </div>
  );
};

export default GameScreen;