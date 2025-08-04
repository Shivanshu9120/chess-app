import React, { useEffect } from 'react';
import { useChessStore } from './store/useChessStore';
import { getStatusMessage } from './utils/chessHelpers';
import { GameStatus } from './types/chess';
import ChessBoard from './components/ChessBoard';
import MoveHistory from './components/MoveHistory';
import PromotionModal from './components/PromotionModal';
import PlayerNames from './components/PlayerNames';
import CapturedPieces from './components/CapturedPieces';
import ThemeSelector from './components/ThemeSelector';
import GameControls from './components/GameControls';
import GameResultModal from './components/GameResultModal';

/**
 * Main Application Component - Chess Game
 * 
 * This is the root component that orchestrates the entire chess application.
 * It serves as the main entry point and demonstrates several key React concepts:
 * 
 * 1. **Custom Hooks**: Uses useChessStore for centralized state management
 * 2. **Component Composition**: Combines multiple child components into a complete UI
 * 3. **Conditional Rendering**: Shows different UI elements based on game state
 * 4. **Event Handling**: Passes callback functions to child components
 * 5. **Responsive Design**: Uses Tailwind classes for mobile-first layout
 * 6. **TypeScript Integration**: Fully typed props and state
 * 
 * Learning Points for Beginners:
 * - How to structure a large React application
 * - State management with custom hooks (Zustand)
 * - Component prop passing and event handling
 * - Responsive design patterns with Tailwind CSS
 * - TypeScript integration with React components
 * - useEffect for side effects (game initialization)
 * - Conditional rendering based on state
 * 
 * Component Structure:
 * ├── Header (Title and subtitle)
 * ├── Game Status (Current game state display)
 * ├── Theme Selector (Board theme selection)
 * ├── Main Game Area (Board + Captured Pieces)
 * ├── Control Panel (Player Names, Game Controls, Move History, Game Info)
 * ├── Promotion Modal (Pawn promotion popup)
 * └── Game Result Modal (Victory/Draw popup)
 */
const App: React.FC = () => {
  /**
   * Custom Hook: useChessStore
   * 
   * This is a Zustand store that manages all game state. It demonstrates:
   * - Centralized state management
   * - Action creators (functions that update state)
   * - Computed values (derived state)
   * 
   * Destructuring the store gives us:
   * - gameState: Current game state object
   * - Action functions: Functions that modify the state
   */
  const {
    gameState,
    initializeGame,
    selectSquare,
    resetGame,
    getMoveHistory,
    handlePromotion,
    cancelPromotion,
    setPlayerNames,
    setTheme,
    proposeDraw,
    acceptDraw,
    declineDraw,
    resignGame
  } = useChessStore();

  /**
   * useEffect Hook - Side Effects
   * 
   * This hook runs when the component mounts (empty dependency array)
   * It initializes the chess game with starting position
   * 
   * Learning Points:
   * - useEffect for side effects (API calls, subscriptions, etc.)
   * - Dependency array controls when effect runs
   * - Empty array = run only on mount
   */
  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  /**
   * State Destructuring - Extracting Values from gameState
   * 
   * This demonstrates how to extract specific values from a state object.
   * Each property represents a different aspect of the game:
   * 
   * - chess: The chess.js instance (game logic)
   * - selectedSquare: Currently selected piece position
   * - legalMoves: Array of valid move positions
   * - lastMove: Information about the most recent move
   * - gameStatus: Current game state (playing, checkmate, etc.)
   * - isWhiteTurn: Boolean indicating whose turn it is
   * - pendingPromotion: Pawn promotion state (null if not promoting)
   * - playerNames: Object with white and black player names
   * - currentTheme: Selected board theme ID
   * - capturedPieces: Arrays of captured pieces for each player
   * - gameControls: Draw/resignation request states
   */
  const {
    chess,
    selectedSquare,
    legalMoves,
    lastMove,
    gameStatus,
    isWhiteTurn,
    pendingPromotion,
    playerNames,
    currentTheme,
    capturedPieces,
    gameControls
  } = gameState;

  /**
   * Computed Values - Derived State
   * 
   * These values are computed from the current state:
   * - moveHistory: Array of all moves made in the game
   * - statusMessage: Human-readable game status message
   * 
   * Learning Points:
   * - Computed values avoid storing redundant data
   * - Functions can transform state into useful formats
   * - This pattern keeps state clean and UI responsive
   */
  const moveHistory = getMoveHistory();
  const statusMessage = getStatusMessage(gameStatus, isWhiteTurn);

  /**
   * JSX Return - Component Rendering
   * 
   * This is where we return the JSX that describes our UI.
   * JSX is a syntax extension for JavaScript that looks like HTML.
   * 
   * Learning Points:
   * - JSX must have a single root element
   * - className is used instead of class (React convention)
   * - Tailwind classes provide styling
   * - Components can be nested (composition)
   * - Props are passed to child components
   */
  return (
    // Main container with dark gradient background
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      {/* Responsive container with padding */}
      <div className="container mx-auto px-4 py-8">
        {/* Header Section - Title and Subtitle */}
        <div className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 flex items-center justify-center bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
            <span className="text-6xl mr-3 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">♔</span>
            Chess Game
            <span className="text-6xl ml-3 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">♚</span>
          </h1>
          <p className="text-lg bg-gradient-to-r from-blue-400 via-purple-500 to-indigo-600 bg-clip-text text-transparent font-medium">
            Professional Chess Application
          </p>
        </div>

        {/* Game Status Section - Current Game State Display */}
        <div className="mb-6">
          {/* Glassmorphism card with game status */}
          <div className="bg-black/30 backdrop-blur-sm rounded-2xl shadow-2xl p-6 text-center border border-white/20">
            <div className="text-xl font-semibold text-white mb-2">
              {statusMessage}
            </div>
            <div className="text-sm text-gray-300">
              {gameStatus === GameStatus.PLAYING && (
                <span className="font-medium text-white flex items-center justify-center space-x-2">
                  <span className="text-2xl animate-pulse">{isWhiteTurn ? '♔' : '♔'}</span>
                  <span>{isWhiteTurn ? playerNames.white : playerNames.black}'s turn</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Theme Selector */}
        <ThemeSelector
          currentTheme={currentTheme}
          onThemeChange={setTheme}
        />

        {/* Main Game Area - Board and Captured Pieces */}
        <div className="flex flex-col items-center space-y-4">
          {/* Player 1 Captured Pieces - Horizontal strip above board */}
          <div className="w-[85vw] sm:w-96 md:w-[28rem] lg:w-[32rem] xl:w-[36rem] 2xl:w-[40rem]">
            <CapturedPieces
              capturedPieces={capturedPieces.white}
              playerColor="w"
              isPlayer1={true}
            />
          </div>

          {/* Chess Board - Fixed height container */}
          <div className="flex justify-center w-full">
            <div className="w-[85vw] h-[85vw] sm:w-96 sm:h-96 md:w-[28rem] md:h-[28rem] lg:w-[32rem] lg:h-[32rem] xl:w-[36rem] xl:h-[36rem] 2xl:w-[40rem] 2xl:h-[40rem]">
              <ChessBoard
                onSquareClick={selectSquare}
                selectedSquare={selectedSquare}
                legalMoves={legalMoves}
                lastMove={lastMove}
                chess={chess}
                currentTheme={currentTheme}
              />
            </div>
          </div>

          {/* Player 2 Captured Pieces (Below Board) */}
          <div className="w-[85vw] sm:w-96 md:w-[28rem] lg:w-[32rem] xl:w-[36rem] 2xl:w-[40rem]">
            <CapturedPieces
              capturedPieces={capturedPieces.black}
              playerColor="b"
              isPlayer1={false}
            />
          </div>
        </div>

        {/* Control Panel - Responsive Grid Layout for Game Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mt-8">
          {/* Player Names Component - Editable player names */}
          <div className="md:col-span-1 xl:col-span-1">
            <PlayerNames
              whiteName={playerNames.white}
              blackName={playerNames.black}
              onSetNames={setPlayerNames}
            />
          </div>

          {/* Game Controls */}
          <div className="md:col-span-1 xl:col-span-1">
            <GameControls
              isWhiteTurn={isWhiteTurn}
              gameStatus={gameStatus}
              drawProposed={gameControls.drawProposed}
              drawProposedBy={gameControls.drawProposedBy}
              resignationRequested={gameControls.resignationRequested}
              resignationRequestedBy={gameControls.resignationRequestedBy}
              onProposeDraw={proposeDraw}
              onAcceptDraw={acceptDraw}
              onDeclineDraw={declineDraw}
              onResign={resignGame}
              onResetGame={resetGame}
            />
          </div>

          {/* Move History */}
          <div className="md:col-span-1 xl:col-span-1">
            <MoveHistory
              moves={moveHistory}
              currentMoveIndex={moveHistory.length - 1}
            />
          </div>

          {/* Game Info */}
          <div className="md:col-span-1 xl:col-span-1">
            <div className="bg-black/30 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-white/20 h-full">
              <div className="space-y-3 text-sm text-gray-300">
                <div className="flex justify-between">
                  <strong>Moves:</strong> <span className="text-white">{moveHistory.length}</span>
                </div>
                <div className="flex justify-between">
                  <strong>Status:</strong> <span className="text-white capitalize">{gameStatus}</span>
                </div>
                <div className="flex justify-between">
                  <strong>Turn:</strong> <span className="text-white">{isWhiteTurn ? playerNames.white : playerNames.black}</span>
                </div>
                {lastMove && (
                  <div className="flex justify-between">
                    <strong>Last Move:</strong> <span className="text-white">{lastMove.san || `${lastMove.from}-${lastMove.to}`}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-gray-400">
          <p className="flex items-center justify-center space-x-2">
            <span>Built with</span>
            <span className="text-red-500 text-lg">❤️</span>
            <span>React, TypeScript, Tailwind CSS, chess.js</span>
          </p>
        </div>
      </div>

      {/* Modal Components - Overlay Dialogs */}
      
      {/* Promotion Modal - Appears when pawn reaches last rank */}
      <PromotionModal
        isOpen={pendingPromotion !== null}
        isWhiteTurn={isWhiteTurn}
        onSelectPromotion={handlePromotion}
        onClose={cancelPromotion}
      />

      {/* Game Result Modal - Appears when game ends */}
      <GameResultModal
        isOpen={gameStatus === 'checkmate' || gameStatus === 'draw' || gameStatus === 'stalemate'}
        gameStatus={gameStatus}
        winner={gameStatus === 'checkmate' ? (isWhiteTurn ? 'b' : 'w') : null}
        playerNames={playerNames}
        onNewGame={resetGame}
      />
    </div>
  );
};

export default App;
