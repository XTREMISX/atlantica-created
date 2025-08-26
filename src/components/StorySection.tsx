import React from 'react';
import { useGameContext } from '../context/GameContext';

const StorySection: React.FC = () => {
  const { gameState } = useGameContext();
  const { currentStory, currentLocation } = gameState;

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 shadow-xl mb-4">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-yellow-400 mb-2">
          📍 {currentLocation}
        </h3>
      </div>
      
      <div className="bg-black/30 rounded-lg p-4">
        <p className="text-white leading-relaxed text-base md:text-lg">
          {currentStory}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="bg-blue-600/30 text-blue-300 px-2 py-1 rounded text-sm">
          Aventura
        </span>
        <span className="bg-green-600/30 text-green-300 px-2 py-1 rounded text-sm">
          Exploración
        </span>
      </div>
    </div>
  );
};

export default StorySection;