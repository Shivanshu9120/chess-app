import React from 'react';
import type { Piece as PieceType } from '../types/chess';
import { getPieceSymbol } from '../utils/chessHelpers';

interface PieceProps {
  piece: PieceType;
  isSelected?: boolean;
  isDragging?: boolean;
}

/**
 * Piece Component - Individual Chess Piece
 * 
 * This component renders a single chess piece with proper styling and animations.
 * It demonstrates several React concepts:
 * 
 * 1. **Props Interface**: TypeScript interface for component props
 * 2. **Conditional Styling**: Different styles based on piece state
 * 3. **CSS-in-JS**: Inline styles for complex visual effects
 * 4. **Unicode Characters**: Using Unicode symbols for chess pieces
 * 5. **Responsive Design**: Different sizes for different screen sizes
 * 6. **Visual Feedback**: Animations and hover effects
 * 7. **Accessibility**: Proper text colors for contrast
 * 
 * Learning Points for Beginners:
 * - How to create simple, focused components
 * - Props destructuring and type safety
 * - Conditional rendering with ternary operators
 * - Inline styles vs CSS classes
 * - Unicode characters in React
 * - Responsive design with Tailwind
 * - Visual state management
 * - Component composition patterns
 * 
 * Props Explained:
 * - piece: Piece data object (type, color, etc.)
 * - isSelected: Whether this piece is currently selected
 * - isDragging: Whether this piece is being dragged (future feature)
 * 
 * Chess Piece Unicode Symbols:
 * - ♔♕♖♗♘♙ (White pieces)
 * - ♔♕♖♗♘♙ (Black pieces - same symbols, different styling)
 */
const Piece: React.FC<PieceProps> = ({ piece, isSelected = false, isDragging = false }) => {
  /**
   * Component Logic - Data Processing
   * 
   * These lines demonstrate how to process data for rendering:
   * - getPieceSymbol(): Gets the Unicode symbol for this piece type
   * - isWhite: Determines if this is a white or black piece
   * 
   * Learning Points:
   * - Helper functions can transform data for display
   * - Boolean variables for conditional logic
   * - Props with default values (isSelected = false)
   * - Destructuring with default values
   */
  const symbol = getPieceSymbol(piece);
  const isWhite = piece.color === 'w';

  /**
   * JSX Return - Component Rendering
   * 
   * This section demonstrates advanced styling patterns:
   * - Template literals for dynamic className
   * - Conditional styling based on piece state
   * - Inline styles for complex visual effects
   * - Responsive design with Tailwind breakpoints
   * - Visual feedback with hover and active states
   * 
   * Learning Points:
   * - Template literals allow dynamic class names
   * - Conditional classes use ternary operators
   * - Inline styles for complex CSS effects
   * - Responsive text sizing with Tailwind
   * - Z-index for layering elements
   * - Transitions for smooth animations
   */
  return (
    // Main piece container with dynamic styling
    <div
      className={`
        flex items-center justify-center
        w-full h-full
        text-4xl sm:text-5xl md:text-6xl lg:text-7xl
        font-bold select-none
        transition-all duration-300 ease-in-out
        ${isWhite ? 'text-white' : 'text-gray-800'}
        ${isSelected ? 'scale-110 drop-shadow-2xl' : 'scale-100'}
        ${isDragging ? 'opacity-50 scale-95' : 'opacity-100'}
        ${isSelected ? 'z-20' : 'z-10'}
        cursor-pointer
        hover:scale-105
        active:scale-95
      `}
      style={{
        textShadow: isWhite 
          ? '3px 3px 6px rgba(0, 0, 0, 0.9)' 
          : '3px 3px 6px rgba(255, 255, 255, 0.9)'
      }}
    >
      {/* Unicode chess piece symbol */}
      {symbol}
    </div>
  );
};

export default Piece; 