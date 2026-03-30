import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const CELL_SIZE = 20;
const INITIAL_SPEED = 120;
const SPEED_INCREMENT = 3;
const MIN_SPEED = 40;

type Point = { x: number; y: number };
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

const INITIAL_SNAKE: Point[] = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
const INITIAL_DIRECTION: Direction = 'UP';

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  
  const directionRef = useRef(direction);
  const gameAreaRef = useRef<HTMLDivElement>(null);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    let isOccupied = true;
    while (isOccupied) {
      newFood = { x: Math.floor(Math.random() * GRID_SIZE), y: Math.floor(Math.random() * GRID_SIZE) };
      isOccupied = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
    }
    return newFood!;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setSpeed(INITIAL_SPEED);
    setFood(generateFood(INITIAL_SNAKE));
    setGameOver(false);
    setIsPaused(false);
    gameAreaRef.current?.focus();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
      if (e.key === ' ' && !gameOver) { setIsPaused(p => !p); return; }
      if (isPaused || gameOver) return;

      switch (e.key) {
        case 'ArrowUp': case 'w': case 'W': if (directionRef.current !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': case 's': case 'S': if (directionRef.current !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': case 'a': case 'A': if (directionRef.current !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': case 'd': case 'D': if (directionRef.current !== 'LEFT') setDirection('RIGHT'); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPaused, gameOver]);

  useEffect(() => { directionRef.current = direction; }, [direction]);

  useEffect(() => {
    if (isPaused || gameOver) return;
    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = { ...head };
        switch (directionRef.current) {
          case 'UP': newHead.y -= 1; break;
          case 'DOWN': newHead.y += 1; break;
          case 'LEFT': newHead.x -= 1; break;
          case 'RIGHT': newHead.x += 1; break;
        }
        if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) { handleGameOver(); return prevSnake; }
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) { handleGameOver(); return prevSnake; }
        
        const newSnake = [newHead, ...prevSnake];
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 1);
          setSpeed(s => Math.max(MIN_SPEED, s - SPEED_INCREMENT));
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }
        return newSnake;
      });
    };
    const intervalId = setInterval(moveSnake, speed);
    return () => clearInterval(intervalId);
  }, [isPaused, gameOver, direction, food, speed, generateFood]);

  const handleGameOver = () => {
    setGameOver(true);
    setIsPaused(true);
    if (score > highScore) setHighScore(score);
  };

  return (
    <div className="bg-black p-6 relative flex flex-col items-center">
      <div className="absolute top-0 left-0 bg-magenta-glitch text-black px-2 py-1 font-pixel text-[10px]">MODULE: EXECUTION</div>
      
      <div className="w-full flex justify-between items-start mb-6 mt-4 gap-4">
        <div className="flex-1 border-2 border-cyan-glitch p-2 bg-black">
          <div className="text-cyan-glitch font-pixel text-[8px] mb-1">ENTITIES_CONSUMED</div>
          <div className="text-4xl text-white glitch" data-text={score}>{score}</div>
        </div>
        <div className="flex-1 border-2 border-magenta-glitch p-2 bg-black text-right">
          <div className="text-magenta-glitch font-pixel text-[8px] mb-1">MAX_EFFICIENCY</div>
          <div className="text-4xl text-white glitch" data-text={highScore}>{highScore}</div>
        </div>
      </div>

      <div 
        ref={gameAreaRef}
        className="relative bg-black border-4 border-cyan-glitch outline-none screen-tear"
        style={{ width: GRID_SIZE * CELL_SIZE, height: GRID_SIZE * CELL_SIZE }}
        tabIndex={0}
      >
        {/* Grid Background */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(to right, var(--color-magenta-glitch) 1px, transparent 1px), linear-gradient(to bottom, var(--color-magenta-glitch) 1px, transparent 1px)`,
            backgroundSize: `${CELL_SIZE}px ${CELL_SIZE}px`
          }}
        ></div>

        {/* Food */}
        <div 
          className="absolute bg-magenta-glitch animate-pulse"
          style={{ width: CELL_SIZE, height: CELL_SIZE, left: food.x * CELL_SIZE, top: food.y * CELL_SIZE }}
        ></div>

        {/* Snake */}
        {snake.map((segment, index) => (
          <div 
            key={`${segment.x}-${segment.y}-${index}`}
            className={`absolute ${index === 0 ? 'bg-white' : 'bg-cyan-glitch'}`}
            style={{ width: CELL_SIZE, height: CELL_SIZE, left: segment.x * CELL_SIZE, top: segment.y * CELL_SIZE }}
          ></div>
        ))}

        {/* Overlays */}
        {(isPaused || gameOver) && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-20 p-4 text-center">
            {gameOver ? (
              <>
                <h3 className="text-3xl font-pixel text-magenta-glitch mb-4 glitch" data-text="SYS_FAILURE">SYS_FAILURE</h3>
                <p className="text-cyan-glitch text-xl mb-8">FINAL_YIELD: {score}</p>
                <button 
                  onClick={resetGame}
                  className="border-2 border-cyan-glitch bg-black text-cyan-glitch px-4 py-2 font-pixel text-[10px] hover:bg-cyan-glitch hover:text-black transition-colors"
                >
                  [ REBOOT_SEQUENCE ]
                </button>
              </>
            ) : (
              <>
                <button 
                  onClick={() => {
                    if (snake === INITIAL_SNAKE && direction === INITIAL_DIRECTION && score === 0) resetGame();
                    else { setIsPaused(false); gameAreaRef.current?.focus(); }
                  }}
                  className="border-2 border-magenta-glitch bg-black text-magenta-glitch px-6 py-3 font-pixel text-sm hover:bg-magenta-glitch hover:text-black transition-colors mb-6 glitch"
                  data-text={snake === INITIAL_SNAKE && score === 0 ? 'INITIATE' : 'RESUME'}
                >
                  {snake === INITIAL_SNAKE && score === 0 ? 'INITIATE' : 'RESUME'}
                </button>
                <div className="text-cyan-glitch font-pixel text-[8px] space-y-2">
                  <p>INPUT: W_A_S_D || ARROWS</p>
                  <p>INTERRUPT: SPACEBAR</p>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
