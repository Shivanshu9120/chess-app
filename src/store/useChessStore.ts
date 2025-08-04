import { create } from 'zustand';
import { Chess } from 'chess.js';
import { GameStatus } from '../types/chess';
import type { ChessStore } from '../types/chess';
import { 
  getGameStatus, 
  getLegalMovesForSquare, 
  convertMovesToHistory,
  getStatusMessage,
  isPromotionMove,
  getPieceAtSquare
} from '../utils/chessHelpers';

/**
 * Zustand store for managing chess game state
 * Handles piece selection, move validation, game status, and move history
 */
export const useChessStore = create<ChessStore>((set, get) => ({
  // Initial game state
  gameState: {
    chess: new Chess(),
    selectedSquare: null,
    legalMoves: [],
    lastMove: null,
    gameStatus: GameStatus.PLAYING,
    moveHistory: [],
    isWhiteTurn: true,
    pendingPromotion: null,
    playerNames: {
      white: 'Player 1',
      black: 'Player 2'
    },
    currentTheme: 'amber',
    capturedPieces: {
      white: [],
      black: []
    },
    gameControls: {
      drawProposed: false,
      drawProposedBy: null,
      resignationRequested: false,
      resignationRequestedBy: null
    }
  },

  /**
   * Initialize a new chess game
   * Resets the board to starting position and clears all state
   */
  initializeGame: () => {
    const chess = new Chess();
    set({
      gameState: {
        chess,
        selectedSquare: null,
        legalMoves: [],
        lastMove: null,
        gameStatus: GameStatus.PLAYING,
        moveHistory: [],
        isWhiteTurn: true,
        pendingPromotion: null,
        playerNames: {
          white: 'Player 1',
          black: 'Player 2'
        },
        currentTheme: 'amber',
        capturedPieces: {
          white: [],
          black: []
        },
        gameControls: {
          drawProposed: false,
          drawProposedBy: null,
          resignationRequested: false,
          resignationRequestedBy: null
        }
      }
    });
  },

  /**
   * Select a square on the board
   * If a piece is already selected, attempts to make a move
   * Otherwise, selects the piece and shows legal moves
   * @param square - The square coordinate to select
   */
  selectSquare: (square: string) => {
    const { gameState } = get();
    const { chess, selectedSquare, isWhiteTurn } = gameState;

    // If no square is currently selected
    if (!selectedSquare) {
      const piece = chess.get(square as any);
      
      // Only allow selecting pieces of the current player's color
      if (piece && piece.color === (isWhiteTurn ? 'w' : 'b')) {
        const legalMoves = getLegalMovesForSquare(chess, square);
        
        set({
          gameState: {
            ...gameState,
            selectedSquare: square,
            legalMoves
          }
        });
      }
    } else {
      // A square is already selected, attempt to make a move
      
      // Check if this is a promotion move
      if (isPromotionMove(chess, selectedSquare, square)) {
        set({
          gameState: {
            ...gameState,
            pendingPromotion: { from: selectedSquare, to: square }
          }
        });
        return;
      }
      
      const success = get().makeMove(selectedSquare, square);
      
      if (!success) {
        // If move failed, try to select a different piece
        const piece = chess.get(square as any);
        if (piece && piece.color === (isWhiteTurn ? 'w' : 'b')) {
          const legalMoves = getLegalMovesForSquare(chess, square);
          set({
            gameState: {
              ...gameState,
              selectedSquare: square,
              legalMoves
            }
          });
        }
      }
    }
  },

  /**
   * Make a move from one square to another
   * @param from - Starting square coordinate
   * @param to - Destination square coordinate
   * @param promotion - Optional promotion piece (for pawn promotion)
   * @returns True if move was successful
   */
  makeMove: (from: string, to: string, promotion?: string) => {
    const { gameState } = get();
    const { chess, isWhiteTurn, capturedPieces } = gameState;

    try {
      // Create move object
      const moveOptions: any = { from, to };
      if (promotion) {
        moveOptions.promotion = promotion;
      }

      // Get the piece at the destination before the move (if any)
      const capturedPiece = getPieceAtSquare(chess, to);

      // Attempt to make the move
      const move = chess.move(moveOptions);
      
      if (move) {
        // Move was successful
        const newGameStatus = getGameStatus(chess);
        const moveHistory = convertMovesToHistory(chess.history({ verbose: true }));
        
        // Update captured pieces if a piece was captured
        let newCapturedPieces = { ...capturedPieces };
        if (capturedPiece) {
          const capturingColor = isWhiteTurn ? 'w' : 'b';
          
          if (capturingColor === 'w') {
            newCapturedPieces.white = [...newCapturedPieces.white, capturedPiece];
          } else {
            newCapturedPieces.black = [...newCapturedPieces.black, capturedPiece];
          }
        }
        
        set({
          gameState: {
            ...gameState,
            chess,
            selectedSquare: null,
            legalMoves: [],
            lastMove: move,
            gameStatus: newGameStatus,
            moveHistory,
            isWhiteTurn: !isWhiteTurn,
            capturedPieces: newCapturedPieces
          }
        });

        // Log game status for debugging
        if (newGameStatus !== GameStatus.PLAYING) {
          console.log(getStatusMessage(newGameStatus, !isWhiteTurn));
        }

        return true;
      }
    } catch (error) {
      console.error('Invalid move:', error);
    }

    return false;
  },

  /**
   * Reset the game to starting position
   * Clears all state and initializes a new game
   */
  resetGame: () => {
    get().initializeGame();
  },

  /**
   * Get legal moves for a specific square
   * @param square - Square coordinate
   * @returns Array of legal destination squares
   */
  getLegalMoves: (square: string) => {
    const { gameState } = get();
    return getLegalMovesForSquare(gameState.chess, square);
  },

  /**
   * Get current game status
   * @returns Current GameStatus enum value
   */
  getGameStatus: () => {
    const { gameState } = get();
    return gameState.gameStatus;
  },

  /**
   * Get formatted move history
   * @returns Array of MoveHistoryItem objects
   */
  getMoveHistory: () => {
    const { gameState } = get();
    return gameState.moveHistory;
  },

  /**
   * Handle pawn promotion
   * @param pieceType - Type of piece to promote to
   */
  handlePromotion: (pieceType: 'q' | 'r' | 'b' | 'n') => {
    const { gameState } = get();
    const { pendingPromotion, chess, isWhiteTurn } = gameState;
    
    if (!pendingPromotion) return;
    
    try {
      // Create move object with promotion
      const moveOptions: any = { 
        from: pendingPromotion.from, 
        to: pendingPromotion.to,
        promotion: pieceType
      };

      // Attempt to make the move
      const move = chess.move(moveOptions);
      
      if (move) {
        // Move was successful
        const newGameStatus = getGameStatus(chess);
        const moveHistory = convertMovesToHistory(chess.history({ verbose: true }));
        
        set({
          gameState: {
            ...gameState,
            chess,
            selectedSquare: null,
            legalMoves: [],
            lastMove: move,
            gameStatus: newGameStatus,
            moveHistory,
            isWhiteTurn: !isWhiteTurn,
            pendingPromotion: null
          }
        });

        // Log game status for debugging
        if (newGameStatus !== GameStatus.PLAYING) {
          console.log(getStatusMessage(newGameStatus, !isWhiteTurn));
        }
      }
    } catch (error) {
      console.error('Invalid promotion move:', error);
    }
  },

  /**
   * Cancel pawn promotion
   */
  cancelPromotion: () => {
    const { gameState } = get();
    set({
      gameState: {
        ...gameState,
        pendingPromotion: null,
        selectedSquare: null,
        legalMoves: []
      }
    });
  },

  /**
   * Set player names
   * @param white - White player name
   * @param black - Black player name
   */
  setPlayerNames: (white: string, black: string) => {
    const { gameState } = get();
    set({
      gameState: {
        ...gameState,
        playerNames: {
          white,
          black
        }
      }
    });
  },

  /**
   * Set board theme
   * @param themeId - Theme identifier
   */
  setTheme: (themeId: string) => {
    const { gameState } = get();
    set({
      gameState: {
        ...gameState,
        currentTheme: themeId
      }
    });
  },

  /**
   * Propose a draw
   */
  proposeDraw: () => {
    const { gameState } = get();
    const { isWhiteTurn } = gameState;
    set({
      gameState: {
        ...gameState,
        gameControls: {
          ...gameState.gameControls,
          drawProposed: true,
          drawProposedBy: isWhiteTurn ? 'w' : 'b'
        }
      }
    });
  },

  /**
   * Accept draw proposal
   */
  acceptDraw: () => {
    const { gameState } = get();
    set({
      gameState: {
        ...gameState,
        gameStatus: GameStatus.DRAW,
        selectedSquare: null,
        legalMoves: [],
        gameControls: {
          ...gameState.gameControls,
          drawProposed: false,
          drawProposedBy: null
        }
      }
    });
  },

  /**
   * Decline draw proposal
   */
  declineDraw: () => {
    const { gameState } = get();
    set({
      gameState: {
        ...gameState,
        gameControls: {
          ...gameState.gameControls,
          drawProposed: false,
          drawProposedBy: null
        }
      }
    });
  },

  /**
   * Resign the game
   */
  resignGame: () => {
    const { gameState } = get();
    const { isWhiteTurn } = gameState;
    set({
      gameState: {
        ...gameState,
        gameStatus: GameStatus.CHECKMATE,
        selectedSquare: null,
        legalMoves: [],
        gameControls: {
          ...gameState.gameControls,
          resignationRequested: true,
          resignationRequestedBy: isWhiteTurn ? 'w' : 'b'
        }
      }
    });
  }
})); 