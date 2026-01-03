
import { useState, useEffect, useCallback, useRef } from 'react';
import { 
  TETROMINOS, COLS, ROWS, Difficulty, DIFFICULTY_CONFIG, 
  GameState, ActivePiece, Tetromino 
} from '../types';

const getRandomTetromino = (): Tetromino => {
  const keys = Object.keys(TETROMINOS);
  const key = keys[Math.floor(Math.random() * keys.length)];
  return TETROMINOS[key];
};

const createEmptyBoard = () => Array.from({ length: ROWS }, () => Array(COLS).fill(''));

export const useTetris = (difficulty: Difficulty) => {
  const [state, setState] = useState<GameState>({
    board: createEmptyBoard(),
    activePiece: null,
    nextPiece: getRandomTetromino(),
    score: 0,
    level: 1,
    lines: 0,
    gameOver: false,
    paused: false,
    difficulty,
  });

  // Use ReturnType<typeof setInterval> to avoid NodeJS namespace issues in browser environment
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const resetGame = useCallback(() => {
    setState({
      board: createEmptyBoard(),
      activePiece: { pos: { x: 3, y: 0 }, tetromino: getRandomTetromino() },
      nextPiece: getRandomTetromino(),
      score: 0,
      level: 1,
      lines: 0,
      gameOver: false,
      paused: false,
      difficulty,
    });
  }, [difficulty]);

  const checkCollision = (piece: ActivePiece, board: string[][], moveX = 0, moveY = 0) => {
    const { shape } = piece.tetromino;
    for (let y = 0; y < shape.length; y++) {
      for (let x = 0; x < shape[y].length; x++) {
        if (shape[y][x] !== 0) {
          const newX = piece.pos.x + x + moveX;
          const newY = piece.pos.y + y + moveY;
          if (
            newX < 0 || newX >= COLS || 
            newY >= ROWS || 
            (newY >= 0 && board[newY][newX] !== '')
          ) {
            return true;
          }
        }
      }
    }
    return false;
  };

  const rotate = (matrix: number[][]) => {
    const rotated = matrix[0].map((_, index) => matrix.map(col => col[index]).reverse());
    return rotated;
  };

  const movePiece = (dir: { x: number; y: number }) => {
    if (!state.activePiece || state.gameOver || state.paused) return;

    if (!checkCollision(state.activePiece, state.board, dir.x, dir.y)) {
      setState(prev => ({
        ...prev,
        activePiece: {
          ...prev.activePiece!,
          pos: { x: prev.activePiece!.pos.x + dir.x, y: prev.activePiece!.pos.y + dir.y }
        }
      }));
      return true;
    }
    return false;
  };

  const handleRotate = () => {
    if (!state.activePiece || state.gameOver || state.paused) return;
    const rotatedShape = rotate(state.activePiece.tetromino.shape);
    const clonedPiece = { ...state.activePiece, tetromino: { ...state.activePiece.tetromino, shape: rotatedShape } };
    
    if (!checkCollision(clonedPiece, state.board)) {
      setState(prev => ({ ...prev, activePiece: clonedPiece }));
    }
  };

  const placePiece = useCallback(() => {
    if (!state.activePiece) return;

    const newBoard = [...state.board.map(row => [...row])];
    const { shape, color } = state.activePiece.tetromino;
    const { x, y } = state.activePiece.pos;

    shape.forEach((row, rowIdx) => {
      row.forEach((value, colIdx) => {
        if (value !== 0) {
          const boardY = y + rowIdx;
          const boardX = x + colIdx;
          if (boardY >= 0 && boardY < ROWS && boardX >= 0 && boardX < COLS) {
            newBoard[boardY][boardX] = color;
          }
        }
      });
    });

    // Check lines
    let clearedLines = 0;
    const filteredBoard = newBoard.filter(row => {
      const isFull = row.every(cell => cell !== '');
      if (isFull) clearedLines++;
      return !isFull;
    });

    while (filteredBoard.length < ROWS) {
      filteredBoard.unshift(Array(COLS).fill(''));
    }

    const config = DIFFICULTY_CONFIG[state.difficulty];
    const newScore = state.score + (clearedLines * 100 * config.multiplier);
    const newLines = state.lines + clearedLines;

    const nextPieceCandidate = { pos: { x: 3, y: 0 }, tetromino: state.nextPiece };
    
    if (checkCollision(nextPieceCandidate, filteredBoard)) {
      setState(prev => ({ ...prev, board: filteredBoard, gameOver: true, activePiece: null }));
    } else {
      setState(prev => ({
        ...prev,
        board: filteredBoard,
        activePiece: nextPieceCandidate,
        nextPiece: getRandomTetromino(),
        score: newScore,
        lines: newLines,
      }));
    }
  }, [state]);

  const drop = useCallback(() => {
    if (!movePiece({ x: 0, y: 1 })) {
      placePiece();
    }
  }, [movePiece, placePiece]);

  const hardDrop = () => {
    if (!state.activePiece || state.gameOver || state.paused) return;
    let offset = 0;
    while (!checkCollision(state.activePiece, state.board, 0, offset + 1)) {
      offset++;
    }
    setState(prev => ({
      ...prev,
      activePiece: {
        ...prev.activePiece!,
        pos: { x: prev.activePiece!.pos.x, y: prev.activePiece!.pos.y + offset }
      }
    }));
    // We delay the place to let the state update
    setTimeout(placePiece, 0);
  };

  useEffect(() => {
    if (state.gameOver || state.paused || !state.activePiece) return;
    const speed = DIFFICULTY_CONFIG[state.difficulty].speed;
    timerRef.current = setInterval(drop, speed);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [drop, state.gameOver, state.paused, state.difficulty, state.activePiece]);

  return { 
    state, 
    movePiece, 
    handleRotate, 
    drop, 
    hardDrop, 
    resetGame, 
    togglePause: () => setState(p => ({...p, paused: !p.paused})) 
  };
};
