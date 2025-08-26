import React from 'react';
import { useGameContext } from '../context/GameContext';
import { Sword, Eye, MessageCircle, Footprints } from 'lucide-react';

const ActionButtons: React.FC = () => {
  const { gameActions } = useGameContext();

  const actions = [
    {
      id: 'explore',
      label: 'Explorar',
      icon: <Eye className="w-5 h-5" />,
      color: 'from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700',
      action: () => gameActions.explore()
    },
    {
      id: 'combat',
      label: 'Buscar Combate',
      icon: <Sword className="w-5 h-5" />,
      color: 'from-red-500 to-red-600 hover:from-red-600 hover:to-red-700',
      action: () => gameActions.startCombat()
    },
    {
      id: 'talk',
      label: 'Hablar',
      icon: <MessageCircle className="w-5 h-5" />,
      color: 'from-green-500 to-green-600 hover:from-green-600 hover:to-green-700',
      action: () => gameActions.talk()
    },
    {
      id: 'move',
      label: 'Moverse',
      icon: <Footprints className="w-5 h-5" />,
      color: 'from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700',
      action: () => gameActions.move()
    }
  ];

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 shadow-xl">
      <h3 className="text-lg font-bold text-white mb-4">¿Qué deseas hacer?</h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={action.action}
            className={`group bg-gradient-to-r ${action.color} text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg`}
          >
            <div className="flex items-center justify-center gap-3">
              <span className="group-hover:animate-pulse">{action.icon}</span>
              <span>{action.label}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ActionButtons;