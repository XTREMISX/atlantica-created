import React, { useState, useEffect } from 'react';
import GameScreen from './components/GameScreen';
import MainMenu from './components/MainMenu';
import { GameProvider } from './context/GameContext';

function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Simular carga inicial
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-white mb-4"></div>
          <h1 className="text-2xl font-bold text-white">Cargando Aventuras RPG...</h1>
        </div>
      </div>
    );
  }

  return (
    <GameProvider>
      <div className="min-h-screen bg-gradient-to-b from-purple-900 via-blue-900 to-indigo-900">
        {!gameStarted ? (
          <MainMenu onStartGame={() => setGameStarted(true)} />
        ) : (
          <GameScreen onBackToMenu={() => setGameStarted(false)} />
        )}
      </div>
    </GameProvider>
  );
}

export default App;