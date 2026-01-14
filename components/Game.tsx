import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Obstacle, ObstacleType } from '../types';
import { Cloud, Zap } from 'lucide-react';

interface GameProps {
  onWin: (score: number) => void;
  onLose: () => void;
}

const GAME_SPEED = 6;
const JUMP_FORCE = 15;
const GRAVITY = 0.8;
const OBSTACLE_INTERVAL = 200; 
const TOTAL_OBSTACLES_TO_WIN = 8;

export const Game: React.FC<GameProps> = ({ onWin, onLose }) => {
  const playerY = useRef(0);
  const playerVelocity = useRef(0);
  const isJumping = useRef(false);
  const obstacles = useRef<Obstacle[]>([]);
  const frameId = useRef<number>(0);
  const scoreRef = useRef(0);
  const obstaclesPassed = useRef(0);
  const gameRunning = useRef(true);

  const [displayScore, setDisplayScore] = useState(0);
  const [displayObstacles, setDisplayObstacles] = useState<Obstacle[]>([]);
  const [playerHeight, setPlayerHeight] = useState(0);

  const spawnObstacle = useCallback(() => {
    const type = Math.random() > 0.5 ? ObstacleType.INTERNAL : ObstacleType.EXTERNAL;
    const label = type === ObstacleType.INTERNAL ? "自我怀疑" : "流言蜚语";
    
    const newObstacle: Obstacle = {
      id: Date.now(),
      type,
      x: 1000, 
      width: 60,
      height: 60,
      label
    };
    obstacles.current.push(newObstacle);
  }, []);

  const jump = useCallback(() => {
    if (!isJumping.current) {
      isJumping.current = true;
      playerVelocity.current = JUMP_FORCE;
    }
  }, []);

  const checkCollision = (pY: number, obs: Obstacle[]) => {
    const pX = 100;
    const pWidth = 40; // slightly narrower hit box for the dog
    
    for (const ob of obs) {
        // More forgiving collision box
        const collisionX = pX < ob.x + ob.width - 10 && pX + pWidth > ob.x + 10;
        const collisionY = pY < ob.height - 10; 
        
        if (collisionX && collisionY) {
            return true;
        }
    }
    return false;
  };

  const gameLoop = useCallback(() => {
    if (!gameRunning.current) return;

    if (isJumping.current) {
      playerY.current += playerVelocity.current;
      playerVelocity.current -= GRAVITY;

      if (playerY.current <= 0) {
        playerY.current = 0;
        isJumping.current = false;
        playerVelocity.current = 0;
      }
    }
    setPlayerHeight(playerY.current);

    if (Math.random() < 0.015 && obstacles.current.length < 3) {
        const lastOb = obstacles.current[obstacles.current.length - 1];
        if (!lastOb || (1000 - lastOb.x > 300)) {
             spawnObstacle();
        }
    }
    if (obstacles.current.length === 0 && Math.random() < 0.05) {
        spawnObstacle();
    }

    obstacles.current.forEach(ob => {
        ob.x -= GAME_SPEED;
    });

    if (obstacles.current.length > 0 && obstacles.current[0].x < -100) {
        obstacles.current.shift();
        scoreRef.current += 100;
        obstaclesPassed.current += 1;
        setDisplayScore(scoreRef.current);
    }

    setDisplayObstacles([...obstacles.current]);

    if (checkCollision(playerY.current, obstacles.current)) {
        gameRunning.current = false;
        onLose();
        return;
    }

    if (obstaclesPassed.current >= TOTAL_OBSTACLES_TO_WIN) {
        gameRunning.current = false;
        onWin(scoreRef.current);
        return;
    }

    frameId.current = requestAnimationFrame(gameLoop);
  }, [onLose, onWin, spawnObstacle]);

  useEffect(() => {
    gameRunning.current = true;
    frameId.current = requestAnimationFrame(gameLoop);
    
    const handleKeyDown = (e: KeyboardEvent) => {
        if (e.code === 'Space' || e.code === 'ArrowUp') {
            e.preventDefault();
            jump();
        }
    };
    
    const handleTouch = (e: TouchEvent | MouseEvent) => {
        jump();
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('touchstart', handleTouch);
    window.addEventListener('mousedown', handleTouch);

    return () => {
        cancelAnimationFrame(frameId.current);
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('touchstart', handleTouch);
        window.removeEventListener('mousedown', handleTouch);
        gameRunning.current = false;
    };
  }, [gameLoop, jump]);

  return (
    <div className="w-full h-full relative overflow-hidden flex flex-col select-none bg-sky-100">
      {/* HUD */}
      <div className="absolute top-4 left-4 z-50 bg-white/80 p-3 rounded-full shadow-lg border-2 border-blue-200">
        <p className="font-bold text-lg text-blue-600 px-2">✨ 得分: {displayScore}</p>
      </div>

      {/* Ground */}
      <div className="absolute bottom-0 w-full h-1/4 bg-[#a3d9a5] border-t-8 border-[#8bc34a]">
         {/* Decorative flowers/grass */}
         {[...Array(5)].map((_, i) => (
             <div key={i} className="absolute -top-3 w-4 h-4 bg-yellow-300 rounded-full flex items-center justify-center" style={{ left: `${10 + i * 20}%` }}>
                 <div className="w-2 h-2 bg-white rounded-full"></div>
             </div>
         ))}
      </div>

      {/* Game Area */}
      <div className="relative flex-1 w-full max-w-4xl mx-auto">
        
        {/* Player: Cute CSS Samoyed */}
        <div 
            className="absolute left-[100px] w-[60px] h-[50px] transition-transform duration-75 ease-linear z-10"
            style={{ bottom: '25%', transform: `translateY(${-playerHeight}px)` }}
        >
             <div className="relative w-full h-full">
                {/* Body */}
                <div className="absolute bottom-0 w-12 h-10 bg-white rounded-2xl shadow-sm border border-gray-100"></div>
                {/* Head */}
                <div className="absolute -top-4 -right-1 w-10 h-10 bg-white rounded-2xl border border-gray-100 flex items-center justify-center">
                    {/* Ears */}
                    <div className="absolute -top-2 left-0 w-3 h-3 bg-white rounded-full border border-gray-100"></div>
                    <div className="absolute -top-2 right-0 w-3 h-3 bg-white rounded-full border border-gray-100"></div>
                    {/* Face */}
                    <div className="flex flex-col items-center mt-2">
                         <div className="flex space-x-2">
                             <div className="w-1 h-1 bg-black rounded-full"></div>
                             <div className="w-1 h-1 bg-black rounded-full"></div>
                         </div>
                         <div className="w-2 h-1 bg-pink-300 rounded-full mt-1"></div>
                    </div>
                </div>
                {/* Tail */}
                <div className="absolute bottom-4 -left-2 w-4 h-4 bg-white rounded-full animate-pulse"></div>
                {/* Legs */}
                <div className="absolute -bottom-1 left-1 w-3 h-3 bg-white rounded-full"></div>
                <div className="absolute -bottom-1 right-5 w-3 h-3 bg-white rounded-full"></div>
             </div>
        </div>

        {/* Obstacles */}
        {displayObstacles.map((ob) => (
            <div
                key={ob.id}
                className="absolute bottom-[25%] flex flex-col items-center justify-end"
                style={{ left: ob.x, width: ob.width, height: ob.height }}
            >
                <div className="relative animate-bounce">
                    {ob.type === ObstacleType.INTERNAL ? (
                        // Internal: Cute Angry Cloud
                        <div className="relative">
                            <Cloud size={50} className="text-gray-400 fill-gray-200" />
                            <div className="absolute top-4 left-3 flex space-x-2">
                                <div className="w-2 h-1 bg-black rotate-12"></div>
                                <div className="w-2 h-1 bg-black -rotate-12"></div>
                            </div>
                        </div>
                    ) : (
                        // External: Spiky Ball (Gossip)
                        <div className="relative">
                             <Zap size={50} className="text-yellow-500 fill-yellow-300 rotate-12" />
                        </div>
                    )}
                </div>
                <div className="mt-2 text-xs font-bold text-gray-500 bg-white/80 px-2 py-1 rounded-xl shadow-sm whitespace-nowrap">
                    {ob.label}
                </div>
            </div>
        ))}

      </div>
      
      {/* Background Decor */}
      <div className="absolute top-10 left-1/4 opacity-60"><Cloud size={100} className="text-white fill-white" /></div>
      <div className="absolute top-20 left-3/4 opacity-60"><Cloud size={80} className="text-white fill-white" /></div>
    </div>
  );
};