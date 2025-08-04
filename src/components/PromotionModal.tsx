import React from 'react';
import type { Piece } from '../types/chess';
import { getPieceSymbol } from '../utils/chessHelpers';

interface PromotionModalProps {
  isOpen: boolean;
  isWhiteTurn: boolean;
  onSelectPromotion: (pieceType: 'q' | 'r' | 'b' | 'n') => void;
  onClose: () => void;
}

/**
 * PromotionModal component for pawn promotion
 * Allows players to choose which piece to promote a pawn to
 */
const PromotionModal: React.FC<PromotionModalProps> = ({
  isOpen,
  isWhiteTurn,
  onSelectPromotion,
  onClose
}) => {
  if (!isOpen) return null;

  const promotionPieces: Array<{ type: 'q' | 'r' | 'b' | 'n'; name: string }> = [
    { type: 'q', name: 'Queen' },
    { type: 'r', name: 'Rook' },
    { type: 'b', name: 'Bishop' },
    { type: 'n', name: 'Knight' }
  ];

  const color = isWhiteTurn ? 'w' : 'b';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 max-w-sm w-full mx-4">
        <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 text-center">
          Choose Promotion Piece
        </h3>
        
        <div className="grid grid-cols-2 gap-4">
          {promotionPieces.map(({ type, name }) => {
            const piece: Piece = { type, color, square: '' };
            const symbol = getPieceSymbol(piece);
            
            return (
              <button
                key={type}
                onClick={() => onSelectPromotion(type)}
                className="
                  flex flex-col items-center justify-center
                  p-4 rounded-lg border-2 border-gray-200 dark:border-gray-600
                  hover:border-blue-500 dark:hover:border-blue-400
                  hover:bg-blue-50 dark:hover:bg-blue-900
                  transition-all duration-200
                  focus:outline-none focus:ring-2 focus:ring-blue-500
                "
              >
                <div className="text-4xl mb-2">
                  {symbol}
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {name}
                </span>
              </button>
            );
          })}
        </div>
        
        <div className="mt-6 text-center">
          <button
            onClick={onClose}
            className="
              px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400
              hover:text-gray-800 dark:hover:text-gray-200
              transition-colors duration-200
            "
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default PromotionModal; 