import React from 'react';
import type { Square as SquareType } from '../types/chess';
import { getPieceAtSquare, getCastlingDestinations } from '../utils/chessHelpers';
import Piece from './Piece';

interface SquareProps {
  square: SquareType;
  chess: any; // Chess.js instance
  isSelected: boolean;
  isLegalMove: boolean;
  isLastMove: boolean;
  selectedSquare: string | null;
  theme: {
    lightSquare: string;
    darkSquare: string;
  };
  onClick: () => void;
}

/**
 * Square Component - Individual Chess Board Square
 * 
 * This component represents a single square on the chess board.
 * It's a complex component that demonstrates several React concepts:
 * 
 * 1. **Props Interface**: TypeScript interface for component props
 * 2. **Conditional Rendering**: Different styles based on square state
 * 3. **Event Handling**: Click events and user interactions
 * 4. **Dynamic Styling**: Classes change based on props
 * 5. **Component Composition**: Renders Piece component when needed
 * 6. **Theme Integration**: Applies different color schemes
 * 7. **Visual Feedback**: Highlights for selected, legal moves, etc.
 * 
 * Learning Points for Beginners:
 * - How to create interactive components
 * - Conditional rendering with ternary operators
 * - Event handling and callback functions
 * - Dynamic className with template literals
 * - Component composition (Square contains Piece)
 * - TypeScript interfaces for prop validation
 * - CSS classes and styling patterns
 * - Visual state management (selected, highlighted, etc.)
 * 
 * Props Explained:
 * - square: Square data (coordinate, color, etc.)
 * - chess: chess.js instance for game logic
 * - isSelected: Whether this square is currently selected
 * - isLegalMove: Whether this square is a valid move target
 * - isLastMove: Whether this square was involved in last move
 * - selectedSquare: Currently selected square coordinate
 * - theme: Board theme object with colors
 * - onClick: Function called when square is clicked
 */
const Square: React.FC<SquareProps> = ({
  square,
  chess,
  isSelected,
  isLegalMove,
  isLastMove,
  selectedSquare,
  theme,
  onClick
}) => {
  /**
   * Component Logic - Data Processing and State Calculation
   * 
   * These lines demonstrate how to process data and calculate component state:
   * - getPieceAtSquare(): Gets the piece at this square (if any)
   * - isLight: Determines if this is a light or dark square
   * - castlingDestinations: Gets valid castling destinations for selected piece
   * - isCastling: Determines if this square is a castling destination
   * 
   * Learning Points:
   * - Helper functions can process complex data
   * - Boolean variables for conditional rendering
   * - Array methods for checking membership
   * - Ternary operators for conditional logic
   */
  const piece = getPieceAtSquare(chess, square.coordinate);
  const isLight = square.color === 'light';
  
  // Check if this is a castling move
  const castlingDestinations = selectedSquare ? getCastlingDestinations(chess, selectedSquare) : [];
  const isCastling = castlingDestinations.includes(square.coordinate);

  /**
   * JSX Return - Component Rendering
   * 
   * This section demonstrates advanced JSX patterns:
   * - Template literals for dynamic className
   * - Conditional styling based on component state
   * - Event handling with onClick
   * - CSS classes for responsive design
   * - Visual feedback with hover and active states
   * 
   * Learning Points:
   * - Template literals allow dynamic class names
   * - Conditional classes use ternary operators
   * - Event handlers are passed as props
   * - Tailwind classes provide styling
   * - Multiple conditions can be combined
   */
  return (
    // Main square container with dynamic styling
    <div
      className={`
        relative w-full h-full aspect-square
        flex items-center justify-center
        transition-all duration-300 ease-in-out
        cursor-pointer
        ${isLight ? theme.lightSquare : theme.darkSquare}
        ${isSelected ? 'ring-4 ring-blue-400 ring-opacity-80 shadow-lg shadow-blue-400/50' : ''}
        ${isLegalMove ? 'ring-2 ring-green-400 ring-opacity-80 shadow-lg shadow-green-400/50' : ''}
        ${isCastling ? 'ring-2 ring-purple-400 ring-opacity-80 shadow-lg shadow-purple-400/50' : ''}
        ${isLastMove ? 'ring-2 ring-yellow-400 ring-opacity-80 shadow-lg shadow-yellow-400/50' : ''}
        hover:brightness-110 hover:scale-105
        active:brightness-90 active:scale-95
        backdrop-blur-sm
      `}
      onClick={onClick}
    >
      {/* Conditional Rendering - Legal Move Indicators */}
      
      {/* Green dot for empty squares that are legal moves */}
      {isLegalMove && !piece && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-4 h-4 rounded-full bg-green-400 opacity-80 shadow-lg shadow-green-400/50"></div>
        </div>
      )}

      {/* Green border for squares with pieces that can be captured */}
      {isLegalMove && piece && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-full h-full border-4 border-green-400 border-opacity-80 rounded-sm shadow-lg shadow-green-400/50"></div>
        </div>
      )}

      {/* Conditional Rendering - Chess Piece */}
      {piece && (
        <Piece 
          piece={piece} 
          isSelected={isSelected}
        />
      )}

      {/* Square coordinate label (for debugging) */}
      {import.meta.env.DEV && (
        <div className="absolute bottom-0 right-0 text-xs text-gray-500 opacity-50">
          {square.coordinate}
        </div>
      )}
    </div>
  );
};

export default Square; 