
export type Shape = number[][];

export interface Tetromino {
  shape: Shape;
  color: string;
}

export enum Difficulty {
  EASY = 'EASY',
  MEDIUM = 'MEDIUM',
  HARD = 'HARD'
}

export enum ViewMode {
  DESKTOP = 'DESKTOP',
  TABLET = 'TABLET',
  MOBILE = 'MOBILE'
}

export interface GameState {
  board: string[][];
  activePiece: ActivePiece | null;
  nextPiece: Tetromino;
  score: number;
  level: number;
  lines: number;
  gameOver: boolean;
  paused: boolean;
  difficulty: Difficulty;
}

export interface ActivePiece {
  pos: { x: number; y: number };
  tetromino: Tetromino;
}

export const COLS = 10;
export const ROWS = 20;

export const TETROMINOS: Record<string, Tetromino> = {
  I: { shape: [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]], color: 'bg-rose-300' },
  J: { shape: [[1, 0, 0], [1, 1, 1], [0, 0, 0]], color: 'bg-pink-400' },
  L: { shape: [[0, 0, 1], [1, 1, 1], [0, 0, 0]], color: 'bg-rose-400' },
  O: { shape: [[1, 1], [1, 1]], color: 'bg-amber-200' },
  S: { shape: [[0, 1, 1], [1, 1, 0], [0, 0, 0]], color: 'bg-emerald-300' },
  T: { shape: [[0, 1, 0], [1, 1, 1], [0, 0, 0]], color: 'bg-fuchsia-300' },
  Z: { shape: [[1, 1, 0], [0, 1, 1], [0, 0, 0]], color: 'bg-red-300' },
};

export const DIFFICULTY_CONFIG = {
  [Difficulty.EASY]: { speed: 800, multiplier: 1, label: '簡單' },
  [Difficulty.MEDIUM]: { speed: 450, multiplier: 2, label: '普通' },
  [Difficulty.HARD]: { speed: 150, multiplier: 5, label: '困難' },
};
