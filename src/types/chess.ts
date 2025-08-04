import type { Chess, Move } from 'chess.js';

// Game state interface
export interface GameState {
  chess: Chess;
  selectedSquare: string | null;
  legalMoves: string[];
  lastMove: Move | null;
  gameStatus: GameStatus;
  moveHistory: MoveHistoryItem[];
  isWhiteTurn: boolean;
  pendingPromotion: { from: string; to: string } | null;
  playerNames: {
    white: string;
    black: string;
  };
  currentTheme: string;
  capturedPieces: {
    white: Piece[];
    black: Piece[];
  };
  gameControls: {
    drawProposed: boolean;
    drawProposedBy: 'w' | 'b' | null;
    resignationRequested: boolean;
    resignationRequestedBy: 'w' | 'b' | null;
  };
}

// Game status enum
export const GameStatus = {
  PLAYING: 'playing',
  CHECK: 'check',
  CHECKMATE: 'checkmate',
  STALEMATE: 'stalemate',
  DRAW: 'draw'
} as const;

export type GameStatus = typeof GameStatus[keyof typeof GameStatus];

// Theme interface
export interface ChessTheme {
  id: string;
  name: string;
  lightSquare: string;
  darkSquare: string;
  boardBorder: string;
}

// Available themes
export const CHESS_THEMES: ChessTheme[] = [
  {
    id: 'amber',
    name: 'Amber (Current)',
    lightSquare: 'bg-amber-100',
    darkSquare: 'bg-amber-800',
    boardBorder: 'bg-amber-900'
  },
  {
    id: 'green',
    name: 'Green & White',
    lightSquare: 'bg-green-100',
    darkSquare: 'bg-green-800',
    boardBorder: 'bg-green-900'
  },
  {
    id: 'classic',
    name: 'Black & White',
    lightSquare: 'bg-gray-100',
    darkSquare: 'bg-gray-800',
    boardBorder: 'bg-gray-900'
  },
  {
    id: 'blue',
    name: 'Blue & Creamy',
    lightSquare: 'bg-blue-100',
    darkSquare: 'bg-blue-800',
    boardBorder: 'bg-blue-900'
  }
];

// Square interface for board coordinates
export interface Square {
  file: string; // a-h
  rank: number; // 1-8
  color: 'light' | 'dark';
  coordinate: string; // e.g., 'e4'
}

// Piece interface
export interface Piece {
  type: 'p' | 'n' | 'b' | 'r' | 'q' | 'k';
  color: 'w' | 'b';
  square: string;
}

// Move history item
export interface MoveHistoryItem {
  move: Move;
  notation: string;
  piece: string;
  color: 'w' | 'b';
}

// Board props interface
export interface BoardProps {
  onSquareClick: (square: string) => void;
  selectedSquare: string | null;
  legalMoves: string[];
  lastMove: Move | null;
  chess: Chess; // Chess.js instance
  currentTheme: string;
}

// Square component props
export interface SquareProps {
  square: Square;
  piece: Piece | null;
  isSelected: boolean;
  isLegalMove: boolean;
  isLastMove: boolean;
  onClick: () => void;
}

// Move history props
export interface MoveHistoryProps {
  moves: MoveHistoryItem[];
  currentMoveIndex: number;
}

// Chess store interface
export interface ChessStore {
  // State
  gameState: GameState;
  
  // Actions
  initializeGame: () => void;
  selectSquare: (square: string) => void;
  makeMove: (from: string, to: string, promotion?: string) => boolean;
  handlePromotion: (pieceType: 'q' | 'r' | 'b' | 'n') => void;
  cancelPromotion: () => void;
  resetGame: () => void;
  setPlayerNames: (white: string, black: string) => void;
  setTheme: (themeId: string) => void;
  proposeDraw: () => void;
  acceptDraw: () => void;
  declineDraw: () => void;
  resignGame: () => void;
  getLegalMoves: (square: string) => string[];
  getGameStatus: () => GameStatus;
  getMoveHistory: () => MoveHistoryItem[];
} 