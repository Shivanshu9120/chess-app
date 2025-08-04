import React from 'react';
import type { BoardProps } from '../types/chess';
import { generateBoard } from '../utils/chessHelpers';
import { CHESS_THEMES } from '../types/chess';
import Square from './Square';

/**
 * ChessBoard Component - Main 8x8 Chess Board
 * 
 * This is a complex component that renders the complete chess board.
 * It demonstrates several important React concepts:
 * 
 * 1. **Props Interface**: TypeScript interface for component props
 * 2. **Component Composition**: Combines multiple Square components
 * 3. **Array Mapping**: Renders 64 squares using map function
 * 4. **Conditional Logic**: Determines square states (selected, legal moves, etc.)
 * 5. **Event Handling**: Passes click handlers to child components
 * 6. **Responsive Design**: Uses Tailwind for responsive sizing
 * 7. **Theme Integration**: Applies different board themes
 * 
 * Learning Points for Beginners:
 * - How to create reusable components
 * - Props passing between parent and child components
 * - Array methods in React (map, filter, etc.)
 * - Conditional rendering and state management
 * - Event handling and callback functions
 * - TypeScript interfaces for type safety
 * - Responsive design with Tailwind CSS
 * - Component composition patterns
 * 
 * Props Explained:
 * - onSquareClick: Function called when a square is clicked
 * - selectedSquare: Currently selected square coordinate
 * - legalMoves: Array of valid move positions
 * - lastMove: Information about the most recent move
 * - chess: chess.js instance for game logic
 * - currentTheme: Selected board theme ID
 */
const ChessBoard: React.FC<BoardProps> = ({
  onSquareClick,
  selectedSquare,
  legalMoves,
  lastMove,
  chess,
  currentTheme
}) => {
  /**
   * Component Logic - Data Processing
   * 
   * These lines demonstrate how to process data before rendering:
   * - generateBoard(): Creates the 64-square board data structure
   * - CHESS_THEMES.find(): Finds the current theme object
   * 
   * Learning Points:
   * - Helper functions can process data before rendering
   * - Array methods like find() are useful for data lookup
   * - Fallback values (|| CHESS_THEMES[0]) provide safety
   */
  const board = generateBoard();
  const theme = CHESS_THEMES.find((t: any) => t.id === currentTheme) || CHESS_THEMES[0];

  /**
   * JSX Return - Component Rendering
   * 
   * This section demonstrates advanced JSX patterns:
   * - Template literals for dynamic className
   * - Conditional styling based on theme
   * - Responsive design with Tailwind breakpoints
   * - CSS Grid for 8x8 layout
   * - Event handling and prop passing
   */
  return (
    // Outer container for positioning
    <div className="relative w-full h-full">
      {/* Board container with fixed height constraint and responsive sizing */}
      <div className={`
        w-full h-full
        ${theme.boardBorder} rounded-2xl shadow-2xl
        p-2 sm:p-3 md:p-4 lg:p-6
        backdrop-blur-sm bg-black/10
        border border-white/20
        transition-all duration-500 ease-in-out
        hover:shadow-3xl hover:scale-[1.02]
      `}>
        {/* 8x8 CSS Grid for chess board layout */}
        <div className="grid grid-cols-8 w-full h-full gap-0">
          {/* Map over board array to render 64 Square components */}
          {board.map((square) => {
            /**
             * Square State Logic - Determining Square Properties
             * 
             * These variables determine how each square should be rendered:
             * - isSelected: Is this square currently selected?
             * - isLegalMove: Can the selected piece move to this square?
             * - isLastMove: Was this square involved in the last move?
             * 
             * Learning Points:
             * - Boolean logic for conditional rendering
             * - Array methods like includes() for checking membership
             * - Logical operators (&&, ||) for complex conditions
             * - Boolean() function for explicit type conversion
             */
            const isSelected = selectedSquare === square.coordinate;
            const isLegalMove = legalMoves.includes(square.coordinate);
            const isLastMove = Boolean(lastMove && (
              lastMove.from === square.coordinate || 
              lastMove.to === square.coordinate
            ));

            /**
             * Square Component Rendering
             * 
             * Each square is rendered as a separate component with:
             * - Unique key for React's reconciliation
             * - Props for square data and state
             * - Event handler for user interactions
             * 
             * Learning Points:
             * - key prop is required for list rendering
             * - Props are passed as attributes
             * - Arrow functions for event handlers
             */
            return (
              <Square
                key={square.coordinate}
                square={square}
                chess={chess}
                isSelected={isSelected}
                isLegalMove={isLegalMove}
                isLastMove={isLastMove}
                selectedSquare={selectedSquare}
                theme={theme}
                onClick={() => onSquareClick(square.coordinate)}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ChessBoard; 