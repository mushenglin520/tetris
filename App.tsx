
import React, { useState, useEffect } from 'react';
import { Difficulty, ViewMode } from './types';
import { useTetris } from './hooks/useTetris';
import Menu from './components/Menu';
import TetrisBoard from './components/TetrisBoard';
import Sidebar from './components/Sidebar';

const App: React.FC = () => {
  const [currentDifficulty, setCurrentDifficulty] = useState<Difficulty | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.DESKTOP);
  const { state, movePiece, handleRotate, drop, hardDrop, resetGame, togglePause } = useTetris(currentDifficulty || Difficulty.EASY);

  useEffect(() => {
    if (!currentDifficulty || state.paused || state.gameOver) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowLeft':
          movePiece({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          movePiece({ x: 1, y: 0 });
          break;
        case 'ArrowDown':
          drop();
          break;
        case 'ArrowUp':
          handleRotate();
          break;
        case ' ':
          e.preventDefault();
          hardDrop();
          break;
        case 'p':
        case 'P':
          togglePause();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentDifficulty, state.paused, state.gameOver, movePiece, drop, handleRotate, hardDrop, togglePause]);

  if (!currentDifficulty) {
    return <Menu onStart={setCurrentDifficulty} />;
  }

  const getContainerStyles = () => {
    switch (viewMode) {
      case ViewMode.TABLET: return "w-[600px]";
      case ViewMode.MOBILE: return "w-[350px]";
      default: return "w-full max-w-5xl";
    }
  };

  const getFlexDirection = () => {
    return viewMode === ViewMode.DESKTOP ? "md:flex-row" : "flex-col";
  };

  return (
    <div className="flex flex-col items-center justify-start min-h-screen pt-4 relative z-10 px-4">
      {/* Device Switcher */}
      <div className="mb-8 flex bg-white/40 p-1.5 rounded-full backdrop-blur-md border border-rose-100 shadow-sm">
        <button 
          onClick={() => setViewMode(ViewMode.DESKTOP)}
          className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${viewMode === ViewMode.DESKTOP ? 'bg-rose-500 text-white shadow-md' : 'text-rose-400 hover:text-rose-600'}`}
        >
          電腦版
        </button>
        <button 
          onClick={() => setViewMode(ViewMode.TABLET)}
          className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${viewMode === ViewMode.TABLET ? 'bg-rose-500 text-white shadow-md' : 'text-rose-400 hover:text-rose-600'}`}
        >
          平板版
        </button>
        <button 
          onClick={() => setViewMode(ViewMode.MOBILE)}
          className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${viewMode === ViewMode.MOBILE ? 'bg-rose-500 text-white shadow-md' : 'text-rose-400 hover:text-rose-600'}`}
        >
          手機版
        </button>
      </div>

      <div className={`flex flex-col ${getFlexDirection()} gap-8 md:gap-12 items-center md:items-start device-transition ${getContainerStyles()}`}>
        {/* Game Container */}
        <div className="relative group w-full flex justify-center">
          <div className="absolute -inset-1.5 bg-gradient-to-r from-rose-200 to-pink-200 rounded-2xl blur-lg opacity-30 group-hover:opacity-60 transition duration-1000"></div>
          <TetrisBoard state={state} />
        </div>

        {/* Sidebar */}
        <Sidebar 
          state={state} 
          onNewGame={resetGame} 
          onPause={togglePause} 
          onBackToMenu={() => setCurrentDifficulty(null)} 
        />
      </div>

      {/* Decorative Author Watermark */}
      <div className="fixed bottom-4 left-4 text-rose-300 text-[10px] font-black tracking-[0.3em] uppercase opacity-40 select-none pointer-events-none">
        Developed by 林木盛
      </div>
    </div>
  );
};

export default App;
