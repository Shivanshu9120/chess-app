import React from 'react';
import type { Piece } from '../types/chess';
import { getPieceSymbol } from '../utils/chessHelpers';

interface CapturedPiecesProps {
  capturedPieces: Piece[];
  playerColor: 'w' | 'b';
  isPlayer1: boolean;
}

/**
 * CapturedPieces component for displaying captured pieces
 * Shows all captured pieces in horizontal strips above/below the board
 */
const CapturedPieces: React.FC<CapturedPiecesProps> = ({
  capturedPieces,
  playerColor,
  isPlayer1
}) => {
  const pieceOrder = ['p', 'n', 'b', 'r', 'q']; // Pawn, Knight, Bishop, Rook, Queen

    return (
    <div className={`
      w-full h-16 flex items-center justify-center px-2 sm:px-4
      backdrop-blur-sm rounded-xl border border-white/20
      transition-all duration-300 ease-in-out
      hover:bg-white/30 hover:scale-[1.02]
      overflow-x-auto scrollbar-hide
      ${isPlayer1 
        ? 'bg-white/20' // White glassmorphism for Player 1 (above board)
        : 'bg-white/20' // White glassmorphism for Player 2 (below board) - for black pieces
      }
    `}>
    {capturedPieces.length === 0 ? (
      <div className="text-gray-400 text-sm">No captures</div>
    ) : (
      <div className="flex items-center space-x-2 sm:space-x-4 min-w-max">
        {pieceOrder.map((pieceType) => {
          const piecesOfType = capturedPieces.filter(piece => piece.type === pieceType);
          if (piecesOfType.length === 0) return null;

          return piecesOfType.map((piece, index) => {
            const symbol = getPieceSymbol(piece);
            return (
              <div
                key={`${pieceType}-${index}`}
                className="flex items-center justify-center"
              >
                <span 
                  className={`text-xl sm:text-2xl ${playerColor === 'w' ? 'text-white' : 'text-gray-800'}`}
                  style={{
                    textShadow: playerColor === 'w' 
                      ? '2px 2px 4px rgba(0, 0, 0, 0.8), -1px -1px 2px rgba(255, 255, 255, 0.3)'
                      : '2px 2px 4px rgba(255, 255, 255, 0.8), -1px -1px 2px rgba(0, 0, 0, 0.3)'
                  }}
                >
                  {symbol}
                </span>
              </div>
            );
          });
        }).flat()}
      </div>
    )}
  </div>
  );
};

export default CapturedPieces; 