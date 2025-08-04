import React from 'react';
import type { MoveHistoryProps } from '../types/chess';

/**
 * MoveHistory component for displaying game move history
 * Shows moves in algebraic notation with proper formatting
 */
const MoveHistory: React.FC<MoveHistoryProps> = ({ moves, currentMoveIndex }) => {
  // Group moves into pairs for display (White move, Black move)
  const movePairs = [];
  for (let i = 0; i < moves.length; i += 2) {
    const whiteMove = moves[i];
    const blackMove = moves[i + 1];
    movePairs.push({
      moveNumber: Math.floor(i / 2) + 1,
      whiteMove,
      blackMove
    });
  }

  return (
    <div className="bg-black/30 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-white/20 max-h-96 overflow-y-auto">
      
      {moves.length === 0 ? (
        <div className="text-gray-400 text-center py-4">
          No moves yet
        </div>
      ) : (
        <div className="space-y-2">
          {movePairs.map(({ moveNumber, whiteMove, blackMove }) => (
                        <div
              key={moveNumber}
              className={`
                flex items-center space-x-4 p-3 rounded-lg
                transition-all duration-300
                ${currentMoveIndex >= (moveNumber - 1) * 2 && currentMoveIndex < moveNumber * 2
                  ? 'bg-blue-500/30 border border-blue-400/50'
                  : 'hover:bg-white/10 border border-transparent'
                }
              `}
            >
              {/* Move number */}
              <span className="text-sm font-medium text-gray-400 min-w-[2rem]">
                {moveNumber}.
              </span>

              {/* White move */}
              <div className="flex-1">
                <span className="text-white font-medium">
                  {whiteMove.notation}
                </span>
                <span className="text-xs text-gray-400 ml-2">
                  {whiteMove.piece}
                </span>
              </div>

              {/* Black move */}
              {blackMove && (
                <div className="flex-1">
                  <span className="text-white font-medium">
                    {blackMove.notation}
                  </span>
                  <span className="text-xs text-gray-400 ml-2">
                    {blackMove.piece}
                </span>
              </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Move count */}
      <div className="mt-4 pt-3 border-t border-white/20">
        <div className="text-sm text-gray-300">
          Total moves: <span className="text-white font-medium">{moves.length}</span>
        </div>
      </div>
    </div>
  );
};

export default MoveHistory; 