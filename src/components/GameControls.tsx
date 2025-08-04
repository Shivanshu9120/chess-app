import React from 'react';

interface GameControlsProps {
  isWhiteTurn: boolean;
  gameStatus: string;
  drawProposed: boolean;
  drawProposedBy: 'w' | 'b' | null;
  resignationRequested: boolean;
  resignationRequestedBy: 'w' | 'b' | null;
  onProposeDraw: () => void;
  onAcceptDraw: () => void;
  onDeclineDraw: () => void;
  onResign: () => void;
  onResetGame: () => void;
}

/**
 * GameControls component for game control options
 * Provides draw proposals, resignations, and other game controls
 */
const GameControls: React.FC<GameControlsProps> = ({
  isWhiteTurn,
  gameStatus,
  drawProposed,
  drawProposedBy,
  resignationRequested,
  resignationRequestedBy,
  onProposeDraw,
  onAcceptDraw,
  onDeclineDraw,
  onResign,
  onResetGame
}) => {
  const isGameActive = gameStatus === 'playing' || gameStatus === 'check';
  const currentPlayer = isWhiteTurn ? 'w' : 'b';

  return (
    <div className="bg-black/30 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-white/20">
      
      <div className="space-y-3">
        {/* New Game Button */}
        <button
          onClick={onResetGame}
          className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl backdrop-blur-sm"
        >
          New Game
        </button>

        {/* Game Status Messages */}
        {drawProposed && (
          <div className="bg-yellow-500/20 backdrop-blur-sm border border-yellow-400/50 rounded-xl p-4">
            <p className="text-sm text-yellow-200 font-medium">
              Draw proposed by {drawProposedBy === 'w' ? 'White' : 'Black'}
            </p>
            {currentPlayer !== drawProposedBy && (
              <div className="flex space-x-2 mt-3">
                                 <button
                   onClick={onAcceptDraw}
                   className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white text-sm py-2 px-3 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl backdrop-blur-sm"
                 >
                   Accept
                 </button>
                 <button
                   onClick={onDeclineDraw}
                   className="flex-1 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white text-sm py-2 px-3 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl backdrop-blur-sm"
                 >
                   Decline
                 </button>
              </div>
            )}
          </div>
        )}

        {resignationRequested && (
          <div className="bg-red-500/20 backdrop-blur-sm border border-red-400/50 rounded-xl p-4">
            <p className="text-sm text-red-200 font-medium">
              Resignation requested by {resignationRequestedBy === 'w' ? 'White' : 'Black'}
            </p>
          </div>
        )}

        {/* Active Game Controls */}
        {isGameActive && !drawProposed && !resignationRequested && (
          <>
            {/* Draw Proposal */}
            <button
              onClick={onProposeDraw}
              className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl backdrop-blur-sm"
            >
              Propose Draw
            </button>

            {/* Resignation */}
            <button
              onClick={onResign}
              className="w-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl backdrop-blur-sm"
            >
              Resign Game
            </button>
          </>
        )}

        {/* Instructions */}
        <div className="text-sm text-gray-300">
          <div className="mb-3">
            <strong className="text-white">How to play:</strong>
          </div>
          <ul className="space-y-2 text-xs">
            <li className="flex items-center">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
              Click a piece to select it
            </li>
            <li className="flex items-center">
              <span className="w-2 h-2 bg-blue-400 rounded-full mr-2"></span>
              Click a highlighted square to move
            </li>
            <li className="flex items-center">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
              Green highlights show legal moves
            </li>
            <li className="flex items-center">
              <span className="w-2 h-2 bg-purple-400 rounded-full mr-2"></span>
              Purple highlights show castling
            </li>
            <li className="flex items-center">
              <span className="w-2 h-2 bg-yellow-400 rounded-full mr-2"></span>
              Yellow highlights show last move
            </li>
            <li className="flex items-center">
              <span className="w-2 h-2 bg-orange-400 rounded-full mr-2"></span>
              Pawn promotion opens a modal
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default GameControls; 