import { Chess, Move } from 'chess.js';

// Basic piece values
const pieceValues: Record<string, number> = {
  p: 10,
  n: 30,
  b: 30,
  r: 50,
  q: 90,
  k: 900,
};

// Evaluate the board statically
const evaluateBoard = (chess: Chess, botColor: 'b' | 'w'): number => {
  let totalEvaluation = 0;
  const board = chess.board();

  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      const piece = board[i][j];
      if (piece) {
        const val = pieceValues[piece.type];
        // If piece is bot's color, add to score. If opponent, subtract.
        totalEvaluation += piece.color === botColor ? val : -val;
      }
    }
  }
  return totalEvaluation;
};

// Minimax with alpha-beta pruning
const minimax = (
  chess: Chess,
  depth: number,
  alpha: number,
  beta: number,
  isMaximizingPlayer: boolean,
  botColor: 'b' | 'w'
): number => {
  if (depth === 0 || chess.isGameOver()) {
    return evaluateBoard(chess, botColor);
  }

  const moves = chess.moves({ verbose: true }) as Move[];

  if (isMaximizingPlayer) {
    let bestVal = -Infinity;
    for (const move of moves) {
      chess.move(move);
      const val = minimax(chess, depth - 1, alpha, beta, !isMaximizingPlayer, botColor);
      chess.undo();
      bestVal = Math.max(bestVal, val);
      alpha = Math.max(alpha, bestVal);
      if (beta <= alpha) break;
    }
    return bestVal;
  } else {
    let bestVal = Infinity;
    for (const move of moves) {
      chess.move(move);
      const val = minimax(chess, depth - 1, alpha, beta, !isMaximizingPlayer, botColor);
      chess.undo();
      bestVal = Math.min(bestVal, val);
      beta = Math.min(beta, bestVal);
      if (beta <= alpha) break;
    }
    return bestVal;
  }
};

export const getBotMove = (fen: string, difficulty: 'easy' | 'medium' | 'hard'): Move | null => {
  const chess = new Chess(fen);
  const moves = chess.moves({ verbose: true }) as Move[];
  if (moves.length === 0) return null;

  const botColor = chess.turn(); // The bot is whoever's turn it currently is

  // Depth selection
  let depth = 2; // Default to easy
  if (difficulty === 'medium') depth = 3;
  if (difficulty === 'hard') depth = 4;

  // Add randomness for easy
  if (difficulty === 'easy' && Math.random() < 0.3) {
    return moves[Math.floor(Math.random() * moves.length)];
  }

  let bestMove: Move | null = null;
  let bestValue = -Infinity;

  // Iterate top-level moves
  for (const move of moves) {
    chess.move(move);
    // Since we just moved, it's now the minimizing player's turn
    const boardValue = minimax(chess, depth - 1, -Infinity, Infinity, false, botColor);
    chess.undo();

    if (boardValue > bestValue) {
      bestValue = boardValue;
      bestMove = move;
    }
  }

  // Fallback to random if no best move found uniquely
  return bestMove || moves[Math.floor(Math.random() * moves.length)];
};
