
import React, { useEffect, useState } from 'react';
import { GameState, DIFFICULTY_CONFIG } from '../types';
import { getGameTip } from '../services/geminiService';

interface Props {
  state: GameState;
  onNewGame: () => void;
  onPause: () => void;
  onBackToMenu: () => void;
}

const Sidebar: React.FC<Props> = ({ state, onNewGame, onPause, onBackToMenu }) => {
  const [tip, setTip] = useState("正在聽櫻花雨聲...");

  useEffect(() => {
    if (state.lines > 0 && state.lines % 5 === 0) {
      getGameTip(state.score, state.lines, state.difficulty).then(setTip);
    }
  }, [state.lines, state.score, state.difficulty]);

  useEffect(() => {
    getGameTip(0, 0, state.difficulty).then(setTip);
  }, []);

  return (
    <div className="flex flex-col gap-4 w-full md:w-64">
      {/* Score and Stats */}
      <div className="glass p-5 rounded-2xl shadow-sm border border-rose-100">
        <h2 className="text-rose-400 text-xs font-bold uppercase tracking-widest mb-3">數據統計</h2>
        <div className="space-y-3">
          <div>
            <div className="text-rose-300 text-[10px]">得分</div>
            <div className="text-2xl font-mono text-rose-600 font-bold">{state.score.toLocaleString()}</div>
          </div>
          <div className="flex justify-between items-center">
            <div>
              <div className="text-rose-300 text-[10px]">行數</div>
              <div className="text-lg font-mono text-rose-500">{state.lines}</div>
            </div>
            <div className="text-right">
              <div className="text-rose-300 text-[10px]">難度</div>
              <div className="px-2 py-0.5 bg-rose-100 rounded text-rose-600 text-xs font-bold">
                {DIFFICULTY_CONFIG[state.difficulty].label}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Next Piece */}
      <div className="glass p-5 rounded-2xl shadow-sm border border-rose-100">
        <h2 className="text-rose-400 text-xs font-bold uppercase tracking-widest mb-3">下個方塊</h2>
        <div className="flex items-center justify-center bg-rose-50/50 p-3 rounded-xl h-24">
          <div className="grid grid-cols-4 grid-rows-4 gap-1 transform scale-75">
            {state.nextPiece.shape.map((row, y) =>
              row.map((cell, x) => (
                <div
                  key={`${x}-${y}`}
                  className={`w-4 h-4 rounded-sm transition-colors ${cell ? state.nextPiece.color : 'bg-transparent'}`}
                />
              ))
            )}
          </div>
        </div>
      </div>

      {/* AI Tips */}
      <div className="glass p-4 rounded-2xl shadow-sm border border-rose-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 px-2 py-0.5 bg-rose-400 text-[8px] text-white rounded-bl-lg font-bold">AI 大師</div>
        <p className="text-xs text-rose-800 leading-relaxed font-medium">「{tip}」</p>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
        <button 
          onClick={onPause}
          className="bg-white/80 hover:bg-rose-50 text-rose-600 py-3 rounded-xl font-bold transition-all active:scale-95 shadow-sm border border-rose-100"
        >
          {state.paused ? '繼續' : '暫停'}
        </button>
        <button 
          onClick={onNewGame}
          className="bg-rose-500 hover:bg-rose-600 text-white py-3 rounded-xl font-bold transition-all active:scale-95 shadow-lg shadow-rose-200"
        >
          重開
        </button>
        <button 
          onClick={onBackToMenu}
          className="bg-white/40 hover:bg-white/60 text-rose-400 py-2 rounded-xl text-sm font-bold transition-all col-span-2 md:col-span-1"
        >
          返回主選單
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
