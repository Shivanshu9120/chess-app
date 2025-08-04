import type { Chess, Move, Square as ChessSquare } from 'chess.js';
import type { Square, Piece, MoveHistoryItem } from '../types/chess';
import { GameStatus } from '../types/chess';

/**
 * Generate the 8x8 chess board with proper coordinates
 * @returns Array of Square objects representing the chess board
 */
export const generateBoard = (): Square[] => {
  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const ranks = [8, 7, 6, 5, 4, 3, 2, 1];
  const squares: Square[] = [];

  for (let rankIndex = 0; rankIndex < ranks.length; rankIndex++) {
    for (let fileIndex = 0; fileIndex < files.length; fileIndex++) {
      const file = files[fileIndex];
      const rank = ranks[rankIndex];
      const coordinate = `${file}${rank}`;
      const isLight = (rankIndex + fileIndex) % 2 === 0;
      
      squares.push({
        file,
        rank,
        color: isLight ? 'light' : 'dark',
        coordinate
      });
    }
  }

  return squares;
};

/**
 * Get piece at a specific square from chess.js board
 * @param chess - Chess.js instance
 * @param square - Square coordinate (e.g., 'e4')
 * @returns Piece object or null if square is empty
 */
export const getPieceAtSquare = (chess: Chess, square: string): Piece | null => {
  const piece = chess.get(square as ChessSquare);
  if (!piece) return null;

  return {
    type: piece.type,
    color: piece.color,
    square
  };
};

/**
 * Convert chess piece to display symbol
 * @param piece - Piece object
 * @returns Unicode chess piece symbol
 */
export const getPieceSymbol = (piece: Piece): string => {
  const symbols = {
    w: {
      k: '♔',
      q: '♕',
      r: '♖',
      b: '♗',
      n: '♘',
      p: '♙'
    },
    b: {
      k: '♔',
      q: '♕',
      r: '♖',
      b: '♗',
      n: '♘',
      p: '♙'
    }
  };

  return symbols[piece.color][piece.type];
};

/**
 * Get piece name for display
 * @param piece - Piece object
 * @returns Human-readable piece name
 */
export const getPieceName = (piece: Piece): string => {
  const names = {
    k: 'King',
    q: 'Queen',
    r: 'Rook',
    b: 'Bishop',
    n: 'Knight',
    p: 'Pawn'
  };

  return names[piece.type];
};

/**
 * Determine game status based on chess.js state
 * @param chess - Chess.js instance
 * @returns GameStatus enum value
 */
export const getGameStatus = (chess: Chess): GameStatus => {
  if (chess.isCheckmate()) return GameStatus.CHECKMATE;
  if (chess.isDraw()) return GameStatus.DRAW;
  if (chess.isStalemate()) return GameStatus.STALEMATE;
  if (chess.isCheck()) return GameStatus.CHECK;
  return GameStatus.PLAYING;
};

/**
 * Get status message for display
 * @param status - Game status
 * @param isWhiteTurn - Whether it's white's turn
 * @returns Human-readable status message
 */
export const getStatusMessage = (status: GameStatus, isWhiteTurn: boolean): string => {
  switch (status) {
    case GameStatus.CHECKMATE:
      return `${isWhiteTurn ? 'Black' : 'White'} wins by checkmate!`;
    case GameStatus.STALEMATE:
      return 'Game drawn by stalemate';
    case GameStatus.DRAW:
      return 'Game drawn';
    case GameStatus.CHECK:
      return `${isWhiteTurn ? 'White' : 'Black'} is in check`;
    case GameStatus.PLAYING:
      return `${isWhiteTurn ? 'White' : 'Black'}'s turn`;
    default:
      return '';
  }
};

/**
 * Convert move to algebraic notation
 * @param move - Chess.js move object
 * @returns Algebraic notation string
 */
export const getMoveNotation = (move: Move): string => {
  // Handle castling notation
  if (move.flags && move.flags.includes('k')) {
    return move.to === 'g1' || move.to === 'g8' ? 'O-O' : 'O-O-O';
  }
  
  return move.san || move.from + move.to;
};

/**
 * Convert chess.js moves to move history items
 * @param moves - Array of chess.js moves
 * @returns Array of MoveHistoryItem objects
 */
export const convertMovesToHistory = (moves: Move[]): MoveHistoryItem[] => {
  return moves.map((move) => ({
    move,
    notation: getMoveNotation(move),
    piece: getPieceName({ type: move.piece, color: move.color, square: move.from }),
    color: move.color
  }));
};

/**
 * Validate if a move is legal
 * @param chess - Chess.js instance
 * @param from - Starting square
 * @param to - Destination square
 * @returns True if move is legal
 */
export const isLegalMove = (chess: Chess, from: string, to: string): boolean => {
  const moves = chess.moves({ square: from as ChessSquare, verbose: true });
  return moves.some(move => move.to === to);
};

/**
 * Get all legal moves for a square
 * @param chess - Chess.js instance
 * @param square - Square coordinate
 * @returns Array of destination squares
 */
export const getLegalMovesForSquare = (chess: Chess, square: string): string[] => {
  const moves = chess.moves({ square: square as ChessSquare, verbose: true });
  return moves.map(move => move.to);
};

/**
 * Check if a square is under attack
 * @param chess - Chess.js instance
 * @param square - Square coordinate
 * @param color - Color to check for attacks
 * @returns True if square is under attack
 */
export const isSquareUnderAttack = (chess: Chess, square: string, color: 'w' | 'b'): boolean => {
  return chess.isAttacked(square as ChessSquare, color);
};

/**
 * Get FEN string for current position
 * @param chess - Chess.js instance
 * @returns FEN string
 */
export const getFEN = (chess: Chess): string => {
  return chess.fen();
};

/**
 * Check if a move is a pawn promotion
 * @param chess - Chess.js instance
 * @param from - Starting square
 * @param to - Destination square
 * @returns True if the move is a pawn promotion
 */
export const isPromotionMove = (chess: Chess, from: string, to: string): boolean => {
  const piece = chess.get(from as ChessSquare);
  if (!piece || piece.type !== 'p') return false;
  
  // Check if pawn is moving to the last rank
  const toRank = parseInt(to[1]);
  const isWhitePawn = piece.color === 'w';
  
  return (isWhitePawn && toRank === 8) || (!isWhitePawn && toRank === 1);
};

/**
 * Check if a move is a castling move
 * @param chess - Chess.js instance
 * @param from - Starting square
 * @param to - Destination square
 * @returns True if the move is castling
 */
export const isCastlingMove = (chess: Chess, from: string, to: string): boolean => {
  const piece = chess.get(from as ChessSquare);
  if (!piece || piece.type !== 'k') return false;
  
  // Check if king is moving 2 squares horizontally
  const fromFile = from.charCodeAt(0) - 'a'.charCodeAt(0);
  const toFile = to.charCodeAt(0) - 'a'.charCodeAt(0);
  const fileDistance = Math.abs(toFile - fromFile);
  
  return fileDistance === 2;
};

/**
 * Get castling destination squares for a king
 * @param chess - Chess.js instance
 * @param square - King's square
 * @returns Array of castling destination squares
 */
export const getCastlingDestinations = (chess: Chess, square: string): string[] => {
  const piece = chess.get(square as ChessSquare);
  if (!piece || piece.type !== 'k') return [];
  
  const moves = chess.moves({ square: square as ChessSquare, verbose: true });
  return moves
    .filter(move => move.flags && move.flags.includes('k'))
    .map(move => move.to);
};

/**
 * Get the rook square for castling
 * @param chess - Chess.js instance
 * @param from - King's starting square
 * @param to - King's destination square
 * @returns Rook's starting square or null if not castling
 */
export const getCastlingRookSquare = (chess: Chess, from: string, to: string): string | null => {
  if (!isCastlingMove(chess, from, to)) return null;
  
  const isKingside = to.charCodeAt(0) > from.charCodeAt(0);
  const rank = from[1];
  
  return isKingside ? `h${rank}` : `a${rank}`;
};

/**
 * Load position from FEN string
 * @param chess - Chess.js instance
 * @param fen - FEN string
 * @returns True if successfully loaded
 */
export const loadFromFEN = (chess: Chess, fen: string): boolean => {
  try {
    chess.load(fen);
    return true;
  } catch (error) {
    console.error('Invalid FEN string:', error);
    return false;
  }
}; 