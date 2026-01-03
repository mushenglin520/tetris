
import React from 'react';
import { Difficulty, DIFFICULTY_CONFIG } from '../types';

interface Props {
  onStart: (difficulty: Difficulty) => void;
}

const Menu: React.FC<Props> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 relative z-10">
      <div className="mb-10 text-center animate-bounce-slow">
        <h1 className="text-6xl md:text-8xl font-black text-rose-600 drop-shadow-[0_5px_15px_rgba(225,29,72,0.2)] mb-4">
          櫻花方塊
        </h1>
        <div className="inline-block px-4 py-1 bg-white/60 backdrop-blur-sm rounded-full border border-rose-100">
          <p className="text-rose-400 tracking-[0.5em] uppercase text-xs font-bold">作者：林木盛</p>
        </div>
      </div>

      <div className="glass p-8 md:p-10 rounded-[2.5rem] shadow-2xl w-full max-w-md border border-white">
        <h2 className="text-xl font-bold text-rose-800 mb-6 text-center">開始一段浪漫挑戰</h2>
        
        <div className="space-y-4">
          {Object.values(Difficulty).map((diff) => (
            <button
              key={diff}
              onClick={() => onStart(diff)}
              className={`w-full group relative overflow-hidden py-5 rounded-2xl transition-all hover:-translate-y-1 active:scale-95 border-b-4 ${
                diff === Difficulty.EASY ? 'bg-emerald-50 border-emerald-300 hover:bg-emerald-100 text-emerald-700' :
                diff === Difficulty.MEDIUM ? 'bg-rose-50 border-rose-300 hover:bg-rose-100 text-rose-700' :
                'bg-red-50 border-red-300 hover:bg-red-100 text-red-700'
              }`}
            >
              <div className="flex items-center justify-between px-6">
                <div className="text-left">
                  <div className="text-xl font-black leading-tight">
                    {DIFFICULTY_CONFIG[diff].label}
                  </div>
                  <div className="opacity-60 text-[10px]">
                    {diff === Difficulty.EASY ? '微風徐徐' :
                     diff === Difficulty.MEDIUM ? '漫天花瓣' :
                     '疾風之櫻'}
                  </div>
                </div>
                <div className="opacity-40 font-mono text-sm">
                  x{DIFFICULTY_CONFIG[diff].multiplier}
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-rose-100/50 text-center">
          <p className="text-rose-300 text-[10px] mb-3 uppercase tracking-widest font-bold">操作秘笈</p>
          <div className="flex flex-wrap justify-center gap-2 text-[10px] text-rose-500 font-medium">
             <span className="bg-white/80 px-2 py-1 rounded-lg border border-rose-50 shadow-sm">← → 移動</span>
             <span className="bg-white/80 px-2 py-1 rounded-lg border border-rose-50 shadow-sm">↑ 旋轉</span>
             <span className="bg-white/80 px-2 py-1 rounded-lg border border-rose-50 shadow-sm">↓ 加速</span>
             <span className="bg-white/80 px-2 py-1 rounded-lg border border-rose-50 shadow-sm">空白 瞬間掉落</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;
