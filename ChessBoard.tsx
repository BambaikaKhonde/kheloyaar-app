import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Chess, Move, Square } from 'chess.js';
import { Colors, Fonts } from '../../constants/theme';
import { useGameStore } from '../../store/useGameStore';
import { sendMove } from '../../lib/gameSession';

const { width } = Dimensions.get('window');
const BOARD_SIZE = Math.min(width - 32, 400); // 16px padding on sides
const SQ_SIZE = BOARD_SIZE / 8;

// Pieces to display correctly Native text
const PIECE_UNICODE: Record<string, string> = {
  'pw': '♙', 'nw': '♘', 'bw': '♗', 'rw': '♖', 'qw': '♕', 'kw': '♔',
  'pb': '♟', 'nb': '♞', 'bb': '♝', 'rb': '♜', 'qb': '♛', 'kb': '♚',
};

interface ChessBoardProps {
  fen: string;
  onMove: (move: string) => void;
  gameStatus: 'active' | 'checkmate' | 'stalemate';
}

export const ChessBoard = ({ fen, onMove, gameStatus }: ChessBoardProps) => {
  const { playerColor, gameId, gameMode } = useGameStore();
  const [chess] = useState(new Chess());
  const [board, setBoard] = useState(chess.board());
  const [selectedSq, setSelectedSq] = useState<Square | null>(null);
  const [validMoves, setValidMoves] = useState<Move[]>([]);

  // Update local board when FEN changes (from prop)
  useEffect(() => {
    try {
      if (fen !== chess.fen()) {
        chess.load(fen);
        setBoard(chess.board());
      }
    } catch(e) {}
  }, [fen]);

  const isMyTurn = () => {
    if (gameStatus !== 'active') return false;
    return chess.turn() === playerColor;
  };

  const handleSquarePress = (sq: Square) => {
    if (!isMyTurn()) return;

    // If a piece is already selected, try to move
    if (selectedSq) {
      const move = validMoves.find(m => m.to === sq);
      if (move) {
        // Local move
        try {
          // Note: using strict promotion to Queen for MVP
          const result = chess.move({ from: selectedSq, to: sq, promotion: 'q' });
          if (result) {
            setBoard(chess.board());
            setSelectedSq(null);
            setValidMoves([]);
            onMove(result.san);
            
            // Sync to RTDB if multiplayer
            if (gameMode === 'multiplayer' && gameId) {
              sendMove(gameId, result.san, playerColor!);
            }
          }
        } catch (e) {
          // Invalid move caught by chess.js
        }
        return;
      }
    }

    // Select piece
    const piece = chess.get(sq);
    if (piece && piece.color === playerColor) {
      setSelectedSq(sq);
      const moves = chess.moves({ square: sq, verbose: true }) as Move[];
      setValidMoves(moves);
    } else {
      setSelectedSq(null);
      setValidMoves([]);
    }
  };

  const renderSquares = () => {
    const squares = [];
    // If playing as black, reverse board orientation
    const rows = playerColor === 'b' ? [0,1,2,3,4,5,6,7] : [7,6,5,4,3,2,1,0];
    const cols = playerColor === 'b' ? [7,6,5,4,3,2,1,0] : [0,1,2,3,4,5,6,7];
    const files = 'abcdefgh';

    for (const r of rows) {
      for (const c of cols) {
        const sq = (files[c] + (r + 1)) as Square;
        const isLight = (r + c) % 2 !== 0; // standard logic differs slightly due to inverted loops
        const piece = board[7-r][c]; // chess.js board is 0-indexed from rank 8 to 1
        
        const isSelected = selectedSq === sq;
        const isValidMove = validMoves.some(m => m.to === sq);

        squares.push(
          <TouchableOpacity
            key={sq}
            activeOpacity={0.9}
            style={[
              styles.square,
              { backgroundColor: isLight ? Colors.chessLight : Colors.chessDark },
              isSelected && styles.selected,
            ]}
            onPress={() => handleSquarePress(sq)}
          >
            {/* Valid move indicator */}
            {isValidMove && !piece && <View style={styles.validMoveDot} />}
            {isValidMove && piece && <View style={styles.validMoveBorder} />}
            
            {/* Piece rendering */}
            {piece && (
              <Text style={[styles.piece, { color: piece.color === 'w' ? '#fff' : '#111' }]}>
                {PIECE_UNICODE[`${piece.type}${piece.color}`]}
              </Text>
            )}
            
            {/* File/Rank Labels (bottom/left edges) */}
            {c === cols[0] && <Text style={[styles.label, { color: isLight ? Colors.chessDark : Colors.chessLight, top: 2, left: 2 }]}>{r+1}</Text>}
            {r === rows[7] && <Text style={[styles.label, { color: isLight ? Colors.chessDark : Colors.chessLight, bottom: 0, right: 3 }]}>{files[c]}</Text>}
          </TouchableOpacity>
        );
      }
    }
    return squares;
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.boardContainer}>
        {renderSquares()}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    padding: 16,
  },
  boardContainer: {
    width: BOARD_SIZE,
    height: BOARD_SIZE,
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: Colors.border,
  },
  square: {
    width: SQ_SIZE,
    height: SQ_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selected: {
    backgroundColor: Colors.chessHL,
  },
  validMoveDot: {
    width: SQ_SIZE * 0.3,
    height: SQ_SIZE * 0.3,
    borderRadius: SQ_SIZE,
    backgroundColor: Colors.chessMove,
    opacity: 0.8,
  },
  validMoveBorder: {
    ...StyleSheet.absoluteFillObject,
    borderWidth: 4,
    borderColor: Colors.chessMove,
    opacity: 0.8,
  },
  piece: {
    fontSize: SQ_SIZE * 0.8,
    textAlign: 'center',
    lineHeight: SQ_SIZE * 0.95,
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 3,
  },
  label: {
    position: 'absolute',
    fontSize: 10,
    fontFamily: Fonts.semiBold,
    opacity: 0.8,
  }
});
