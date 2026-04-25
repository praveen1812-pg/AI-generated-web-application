import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Point, Direction } from '../types';
import { Terminal } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 2;

export default function SnakeGame({ onScoreUpdate }: { onScoreUpdate: (score: number) => void }) {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);
  const lastProcessedDirection = useRef<Direction>('RIGHT');

  const generateFood = useCallback(() => {
    const newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    if (snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
      return generateFood();
    }
    return newFood;
  }, [snake]);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood(generateFood());
    setDirection('RIGHT');
    setIsGameOver(false);
    setScore(0);
    onScoreUpdate(0);
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE
      ) {
        setIsGameOver(true);
        return prevSnake;
      }

      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => {
          const newScore = s + 10;
          if (newScore > highScore) setHighScore(newScore);
          onScoreUpdate(newScore);
          return newScore;
        });
        setFood(generateFood());
      } else {
        newSnake.pop();
      }

      lastProcessedDirection.current = direction;
      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, generateFood, onScoreUpdate, highScore]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': case 'w': case 'W':
          if (lastProcessedDirection.current !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': case 's': case 'S':
          if (lastProcessedDirection.current !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': case 'a': case 'A':
          if (lastProcessedDirection.current !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': case 'd': case 'D':
          if (lastProcessedDirection.current !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': 
          if (isGameOver) resetGame();
          else setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGameOver]);

  useEffect(() => {
    const speed = Math.max(50, INITIAL_SPEED - (score / 10) * SPEED_INCREMENT);
    gameLoopRef.current = setInterval(moveSnake, speed);
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, score]);

  return (
    <div className="relative flex flex-col items-center w-full max-w-[500px]">
      {/* Game HUD */}
      <div className="absolute top-[-60px] left-0 flex flex-col z-20">
        <span className="text-[10px] text-zinc-500 uppercase font-black tracking-widest">Current Score</span>
        <span className="text-4xl font-mono text-cyan-400 tracking-tighter">{score.toString().padStart(4, '0')}</span>
      </div>
      <div className="absolute top-[-60px] right-0 flex flex-col items-end z-20">
        <span className="text-[10px] text-zinc-500 uppercase font-black tracking-widest">High Score</span>
        <span className="text-2xl font-mono text-purple-400 tracking-tighter">{highScore.toString().padStart(4, '0')}</span>
      </div>

      {/* Game Board */}
      <div 
        className="relative bg-black/40 border border-zinc-800 rounded-3xl overflow-hidden"
        style={{ 
          width: 'min(90vw, 400px)', 
          height: 'min(90vw, 400px)',
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {/* Snake body */}
        {snake.map((segment, i) => (
          <div
            key={`${i}-${segment.x}-${segment.y}`}
            className={`
              w-full h-full rounded-sm
              ${i === 0 
                ? 'bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)] z-10' 
                : 'bg-cyan-500 border border-cyan-400/30'}
            `}
            style={{ 
              opacity: i === 0 ? 1 : Math.max(0.2, 1 - (i * 0.1)),
              gridColumnStart: segment.x + 1,
              gridRowStart: segment.y + 1,
            }}
          >
             {i === 0 && (
                <div className="relative w-full h-full">
                    <div className="absolute top-1 right-1 w-1 h-1 bg-black/60 rounded-full" />
                    <div className="absolute bottom-1 right-1 w-1 h-1 bg-black/60 rounded-full" />
                </div>
             )}
          </div>
        ))}

        {/* Food */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          style={{
            gridColumnStart: food.x + 1,
            gridRowStart: food.y + 1,
          }}
          className="w-full h-full bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.8)] rounded-full border border-white/20"
        />

        {/* HUD Overlays */}
        <AnimatePresence>
          {(isGameOver || isPaused) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 z-30 backdrop-blur-md"
            >
              {isGameOver ? (
                <div className="text-center p-8 neural-card">
                  <h2 className="text-2xl font-bold text-purple-400 flex items-center justify-center gap-2 mb-2 italic">
                    <Terminal size={24} /> Neural Overload
                  </h2>
                  <p className="text-zinc-500 text-[10px] uppercase tracking-widest mb-6">Execution sequence failed // Buffer limit reached</p>
                  <button 
                    onClick={resetGame}
                    className="px-8 py-3 bg-white text-black text-xs font-bold uppercase tracking-widest hover:scale-105 transition-transform"
                  >
                    Re-Initialize Core
                  </button>
                </div>
              ) : (
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-white mb-2 italic uppercase tracking-tighter">System Idle</h2>
                  <p className="text-cyan-400/60 text-[10px] tracking-[0.4em] mb-6 uppercase">Pulse pending [ Space ]</p>
                  <motion.div 
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="w-12 h-12 border border-cyan-400/50 rounded-full flex items-center justify-center mx-auto"
                  >
                    <div className="w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_10px_#22d3ee]" />
                  </motion.div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-8 flex gap-12">
        <div className="flex flex-col items-center">
          <span className="text-zinc-500 text-[9px] uppercase font-black tracking-widest">Multiplier</span>
          <span className="text-xl font-mono text-cyan-400">X{Math.floor(score / 50) + 1}.0</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-zinc-500 text-[9px] uppercase font-black tracking-widest">Latency</span>
          <span className="text-xl font-mono text-purple-400">{Math.max(50, INITIAL_SPEED - (score / 10) * SPEED_INCREMENT)}ms</span>
        </div>
      </div>
    </div>
  );
}
