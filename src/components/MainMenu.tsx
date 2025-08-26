import React from 'react';
import { Play, Settings, Info } from 'lucide-react';

interface MainMenuProps {
  onStartGame: () => void;
}

const MainMenu: React.FC<MainMenuProps> = ({ onStartGame }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="text-center mb-8">
        <h1 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-4 animate-pulse">
          AVENTURAS
        </h1>
        <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
          RPG
        </h2>
        <p className="text-white/80 text-lg md:text-xl mt-4 max-w-md">
          Embárcate en una épica aventura llena de misterios, combates y decisiones que cambiarán tu destino
        </p>
      </div>

      <div className="flex flex-col gap-4 w-full max-w-sm">
        <button
          onClick={onStartGame}
          className="group relative bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
        >
          <div className="flex items-center justify-center gap-3">
            <Play className="w-6 h-6 group-hover:animate-bounce" />
            <span className="text-xl">Comenzar Aventura</span>
          </div>
        </button>

        <button className="group bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white font-bold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-center gap-3">
            <Settings className="w-5 h-5" />
            <span>Opciones</span>
          </div>
        </button>

        <button className="group bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-bold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-center gap-3">
            <Info className="w-5 h-5" />
            <span>Acerca de</span>
          </div>
        </button>
      </div>

      <div className="mt-8 text-center text-white/60 text-sm">
        <p>Compatible con PC y Móviles</p>
        <p className="mt-1">Versión 1.0</p>
      </div>
    </div>
  );
};

export default MainMenu;