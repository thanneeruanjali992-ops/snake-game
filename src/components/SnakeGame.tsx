import { useState, useEffect } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 }, 
  { x: 10, y: 11 }, 
  { x: 10, y: 12 }
]; 
const INITIAL_SPEED = 120;

export default function SnakeGame() {
  const [gameState, setGameState] = useState({
    snake: INITIAL_SNAKE,
    food: { x: 15, y: 5 },
    dir: { x: 0, y: -1 },
    lastMoveDir: { x: 0, y: -1 },
    gameOver: false,
    score: 0,
    isStarted: false
  });

  useEffect(() => {
    const handle = setInterval(() => {
        setGameState(prev => {
            if (prev.gameOver || !prev.isStarted) return prev;
            
            const newHead = { x: prev.snake[0].x + prev.dir.x, y: prev.snake[0].y + prev.dir.y };

            if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
                return { ...prev, gameOver: true };
            }

            if (prev.snake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
                return { ...prev, gameOver: true };
            }

            const newSnake = [newHead, ...prev.snake];
            let newScore = prev.score;
            let newFood = prev.food;

            if (newHead.x === prev.food.x && newHead.y === prev.food.y) {
                newScore += 10;
                let validFood = false;
                while (!validFood) {
                    newFood = { x: Math.floor(Math.random() * GRID_SIZE), y: Math.floor(Math.random() * GRID_SIZE) };
                    validFood = !newSnake.some(s => s.x === newFood.x && s.y === newFood.y);
                }
            } else {
                newSnake.pop();
            }

            return { ...prev, snake: newSnake, food: newFood, score: newScore, lastMoveDir: prev.dir };
        });
    }, INITIAL_SPEED);

    return () => clearInterval(handle);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      setGameState(prev => {
        if (prev.gameOver && e.key === ' ') {
            return {
                snake: INITIAL_SNAKE,
                food: { x: 15, y: 5 },
                dir: { x: 0, y: -1 },
                lastMoveDir: { x: 0, y: -1 },
                gameOver: false,
                score: 0,
                isStarted: true
            };
        }

        if (!prev.isStarted && !prev.gameOver && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
             prev = { ...prev, isStarted: true };
        }

        let newDir = prev.dir;
        
        switch (e.key) {
          case 'ArrowUp':
            if (prev.lastMoveDir.y !== 1) newDir = { x: 0, y: -1 };
            break;
          case 'ArrowDown':
            if (prev.lastMoveDir.y !== -1) newDir = { x: 0, y: 1 };
            break;
          case 'ArrowLeft':
            if (prev.lastMoveDir.x !== 1) newDir = { x: -1, y: 0 };
            break;
          case 'ArrowRight':
            if (prev.lastMoveDir.x !== -1) newDir = { x: 1, y: 0 };
            break;
        }

        return { ...prev, dir: newDir };
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleMobileControl = (direction: 'UP' | 'DOWN' | 'LEFT' | 'RIGHT' | 'START') => {
      setGameState(prev => {
        if (direction === 'START') {
            return {
                ...prev,
                snake: INITIAL_SNAKE,
                food: { x: 15, y: 5 },
                dir: { x: 0, y: -1 },
                lastMoveDir: { x: 0, y: -1 },
                gameOver: false,
                score: 0,
                isStarted: true
            };
        }

        if (prev.gameOver) return prev;

        if (!prev.isStarted && !prev.gameOver) {
             prev = { ...prev, isStarted: true };
        }

        let newDir = prev.dir;
        
        switch (direction) {
          case 'UP':
            if (prev.lastMoveDir.y !== 1) newDir = { x: 0, y: -1 };
            break;
          case 'DOWN':
            if (prev.lastMoveDir.y !== -1) newDir = { x: 0, y: 1 };
            break;
          case 'LEFT':
            if (prev.lastMoveDir.x !== 1) newDir = { x: -1, y: 0 };
            break;
          case 'RIGHT':
            if (prev.lastMoveDir.x !== -1) newDir = { x: 1, y: 0 };
            break;
        }

        return { ...prev, dir: newDir };
      });
  };

  return (
    <div id="snake-game-container" className="flex flex-col items-center w-full">
      <div id="score-header" className="flex justify-between items-end w-full max-w-[480px] mb-4 select-none pt-4">
        <div id="score-display" className="flex flex-col items-start w-full">
          <span className="text-[10px] uppercase text-[#888] tracking-[1px] font-sleek">Score</span>
          <span id="score-value" className="text-[20px] font-[700] text-[#ff00ff] drop-shadow-[0_0_8px_rgba(255,0,255,0.4)] font-sleek">
            {gameState.score.toString().padStart(4, '0')}
          </span>
        </div>
        {!gameState.isStarted && !gameState.gameOver && (
          <div id="status-awaiting" className="font-mono text-[#00f3ff] animate-pulse text-[12px] whitespace-nowrap opacity-80 uppercase tracking-widest pb-1">AWAITING INPUT...</div>
        )}
      </div>

      <div 
        id="snake-board"
        className="grid w-full max-w-[480px] aspect-square relative overflow-hidden bg-[#000] border-2 border-[#1a1a2e] rounded-[12px] shadow-[inset_0_0_50px_rgba(0,243,255,0.1)] p-[1px] touch-none" 
        style={{ 
          gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
          const x = i % GRID_SIZE;
          const y = Math.floor(i / GRID_SIZE);
          
          const isFood = gameState.food.x === x && gameState.food.y === y;
          const snakeIndex = gameState.snake.findIndex(s => s.x === x && s.y === y);
          const isSnakeHead = snakeIndex === 0;
          const isSnakeBody = snakeIndex > 0;

          return (
            <div 
              key={i} 
              className={`w-full h-full transition-all duration-75 ${
                isSnakeHead ? 'bg-[#fff] shadow-[0_0_15px_#fff] rounded-[2px] z-10 relative box-border outline outline-offset-[-1px] outline-black/20' :
                isSnakeBody ? 'bg-[#00f3ff] rounded-[2px] shadow-[0_0_8px_#00f3ff] box-border outline outline-offset-[-1px] outline-black/20' :
                isFood ? 'bg-[#ff00ff] shadow-[0_0_10px_#ff00ff] rounded-full scale-[0.85] animate-pulse z-0' :
                'bg-transparent'
              }`}
            />
          );
        })}

        {!gameState.isStarted && !gameState.gameOver && (
          <div id="overlay-start" className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-sm z-20 transition-opacity">
             <div className="text-center bg-black/80 p-6 rounded-2xl border border-cyan-800 shadow-[0_0_30px_rgba(8,145,178,0.3)] cursor-pointer" onClick={() => handleMobileControl('START')}>
                <p className="font-mono text-xl text-cyan-300 neon-text-cyan animate-pulse hidden md:block">USE ARROW KEYS</p>
                <p className="font-mono text-xl text-cyan-300 neon-text-cyan animate-pulse md:hidden">TAP TO START</p>
                <p className="font-mono text-sm text-slate-400 mt-2">TO NAVIGATE</p>
             </div>
          </div>
        )}

        {gameState.gameOver && (
          <div id="overlay-game-over" className="absolute inset-0 bg-red-950/80 flex flex-col items-center justify-center backdrop-blur-md z-30 animate-in fade-in duration-300 cursor-pointer" onClick={() => handleMobileControl('START')}>
             <h2 className="font-orbitron font-bold text-5xl text-red-500 mb-2 drop-shadow-[0_0_20px_#ef4444] tracking-widest text-center">SYSTEM<br/>FAILURE</h2>
             <div className="w-24 h-1 bg-red-500 mb-6 drop-shadow-[0_0_10px_#ef4444]"></div>
             <p className="font-mono text-xl text-cyan-300">FINAL SCORE: {gameState.score}</p>
             <p className="font-mono text-sm text-slate-400 mt-8 animate-pulse hidden md:block">PRESS [SPACE] TO REBOOT</p>
             <p className="font-mono text-sm text-slate-400 mt-8 animate-pulse md:hidden">TAP TO REBOOT</p>
          </div>
        )}
      </div>

      {/* Mobile Controls */}
      <div id="mobile-controls" className="w-full max-w-[480px] grid grid-cols-3 grid-rows-2 gap-2 mt-6 md:hidden px-4 select-none pb-8">
        <div className="col-start-2 flex justify-center">
          <button id="btn-up" onClick={() => handleMobileControl('UP')} className="w-16 h-16 bg-[#1a1a2e] rounded-[12px] border border-[rgba(0,243,255,0.3)] text-[#00f3ff] flex items-center justify-center shadow-[0_0_10px_rgba(0,243,255,0.1)] active:scale-95 transition-transform">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
          </button>
        </div>
        <div className="col-start-1 row-start-2 flex justify-end">
          <button id="btn-left" onClick={() => handleMobileControl('LEFT')} className="w-16 h-16 bg-[#1a1a2e] rounded-[12px] border border-[rgba(0,243,255,0.3)] text-[#00f3ff] flex items-center justify-center shadow-[0_0_10px_rgba(0,243,255,0.1)] active:scale-95 transition-transform">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
        </div>
        <div className="col-start-2 row-start-2 flex justify-center">
          <button id="btn-down" onClick={() => handleMobileControl('DOWN')} className="w-16 h-16 bg-[#1a1a2e] rounded-[12px] border border-[rgba(0,243,255,0.3)] text-[#00f3ff] flex items-center justify-center shadow-[0_0_10px_rgba(0,243,255,0.1)] active:scale-95 transition-transform">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </button>
        </div>
        <div className="col-start-3 row-start-2 flex justify-start">
          <button id="btn-right" onClick={() => handleMobileControl('RIGHT')} className="w-16 h-16 bg-[#1a1a2e] rounded-[12px] border border-[rgba(0,243,255,0.3)] text-[#00f3ff] flex items-center justify-center shadow-[0_0_10px_rgba(0,243,255,0.1)] active:scale-95 transition-transform">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
