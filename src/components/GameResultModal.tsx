import React from 'react';

interface GameResultModalProps {
  isOpen: boolean;
  gameStatus: string;
  winner: 'w' | 'b' | null;
  playerNames: {
    white: string;
    black: string;
  };
  onNewGame: () => void;
}

/**
 * GameResultModal component for displaying game results
 * Shows victory or draw popup on the board
 */
const GameResultModal: React.FC<GameResultModalProps> = ({
  isOpen,
  gameStatus,
  winner,
  playerNames,
  onNewGame
}) => {
  if (!isOpen) return null;

  const isVictory = gameStatus === 'checkmate' || gameStatus === 'stalemate';
  const isDraw = gameStatus === 'draw';

  const getResultMessage = () => {
    if (isVictory && winner) {
      const winnerName = winner === 'w' ? playerNames.white : playerNames.black;
      const winnerSymbol = winner === 'w' ? '♔' : '♔';
      return `${winnerSymbol} ${winnerName} wins!`;
    } else if (isDraw) {
      return 'Game ended in a draw';
    }
    return '';
  };

  const getResultIcon = () => {
    if (isVictory && winner) {
      return winner === 'w' ? '🏆' : '🏆';
    } else if (isDraw) {
      return '🤝';
    }
    return '';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 max-w-md w-full mx-4 text-center">
        <div className="text-6xl mb-4">
          {getResultIcon()}
        </div>
        
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
          {isVictory ? 'Victory!' : 'Draw'}
        </h2>
        
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
          {getResultMessage()}
        </p>
        
        <button
          onClick={onNewGame}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
        >
          New Game
        </button>
      </div>
    </div>
  );
};

export default GameResultModal; 