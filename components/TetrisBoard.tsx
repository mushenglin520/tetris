
import React from 'react';
import { GameState, ROWS, COLS } from '../types';

interface Props {
  state: GameState;
}

const TetrisBoard: React.FC<Props> = ({ state }) => {
  const { board, activePiece } = state;
  const displayBoard = board.map(row => [...row]);

  if (activePiece) {
    const { shape, color } = activePiece.tetromino;
    const { x, y } = activePiece.pos;
    shape.forEach((row, rowIdx) => {
      row.forEach((value, colIdx) => {
        if (value !== 0) {
          const boardY = y + rowIdx;
          const boardX = x + colIdx;
          if (boardY >= 0 && boardY < ROWS && boardX >= 0 && boardX < COLS) {
            displayBoard[boardY][boardX] = color;
          }
        }
      });
    });
  }

  return (
    <div className="grid grid-cols-10 grid-rows-20 w-full max-w-[300px] aspect-[1/2] glass border-4 border-rose-200 rounded-xl shadow-xl relative overflow-hidden mx-auto">
      {displayBoard.map((row, y) =>
        row.map((cell, x) => (
          <div
            key={`${x}-${y}`}
            className={`w-full h-full border-[0.5px] border-rose-100/30 transition-colors duration-100 ${cell || 'bg-white/10'}`}
          >
            {cell && <div className="w-full h-full opacity-50 bg-white/20 blur-[1px]"></div>}
          </div>
        ))
      )}
      
      {state.paused && (
        <div className="absolute inset-0 flex items-center justify-center bg-rose-50/40 z-10 backdrop-blur-md">
          <span className="text-4xl font-bold text-rose-700 tracking-widest drop-shadow-sm">暫停中</span>
        </div>
      )}

      {state.gameOver && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-rose-900/80 z-20 animate-fade-in p-6 text-center">
          <span className="text-4xl font-black text-white mb-4 drop-shadow-lg">遊戲結束</span>
          <div className="bg-white/20 p-4 rounded-xl backdrop-blur-sm mb-6">
            <span className="text-xl text-pink-100">最終得分</span>
            <div className="text-3xl font-mono text-white font-bold">{state.score.toLocaleString()}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TetrisBoard;
