"use client";

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  ArrowUp, 
  ArrowDown, 
  ArrowLeft, 
  ArrowRight,
  Trophy
} from 'lucide-react';
import { 
  Position, 
  Direction, 
  GameStatus, 
  GRID_SIZE, 
  CELL_SIZE, 
  INITIAL_SNAKE, 
  INITIAL_DIRECTION,
  generateFood,
  moveSnake,
  checkFoodCollision
} from '@/data/snake-game';

const SnakeGame = () => {
  const [snake, setSnake] = useState<Position[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Position>(generateFood(INITIAL_SNAKE));
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [gameStatus, setGameStatus] = useState<GameStatus>('IDLE');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const directionRef = useRef<Direction>(direction);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  // Handle keyboard controls
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (gameStatus !== 'PLAYING') return;
    
    switch (e.key) {
      case 'ArrowUp':
        if (directionRef.current !== 'DOWN') {
          setDirection('UP');
          directionRef.current = 'UP';
        }
        break;
      case 'ArrowDown':
        if (directionRef.current !== 'UP') {
          setDirection('DOWN');
          directionRef.current = 'DOWN';
        }
        break;
      case 'ArrowLeft':
        if (directionRef.current !== 'RIGHT') {
          setDirection('LEFT');
          directionRef.current = 'LEFT';
        }
        break;
      case 'ArrowRight':
        if (directionRef.current !== 'LEFT') {
          setDirection('RIGHT');
          directionRef.current = 'RIGHT';
        }
        break;
      case ' ':
        togglePause();
        break;
    }
  }, [gameStatus]);

  // Game loop
  const gameLoop = useCallback(() => {
    setSnake(prevSnake => {
      const newSnake = moveSnake(prevSnake, directionRef.current);
      
      // Game over condition
      if (newSnake.length === 0) {
        setGameStatus('GAME_OVER');
        if (score > highScore) {
          setHighScore(score);
          localStorage.setItem('snakeHighScore', score.toString());
        }
        return prevSnake;
      }
      
      // Check if snake ate food
      if (checkFoodCollision(newSnake[0], food)) {
        // Grow snake by adding the last segment back
        const grownSnake = [...newSnake, prevSnake[prevSnake.length - 1]];
        setSnake(grownSnake);
        setFood(generateFood(grownSnake));
        setScore(prev => prev + 10);
        return grownSnake;
      }
      
      return newSnake;
    });
  }, [food, score, highScore]);

  // Start game
  const startGame = () => {
    if (gameStatus === 'GAME_OVER') {
      resetGame();
    }
    setGameStatus('PLAYING');
    directionRef.current = INITIAL_DIRECTION;
  };

  // Toggle pause
  const togglePause = () => {
    if (gameStatus === 'PLAYING') {
      setGameStatus('PAUSED');
    } else if (gameStatus === 'PAUSED') {
      setGameStatus('PLAYING');
    }
  };

  // Reset game
  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setFood(generateFood(INITIAL_SNAKE));
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setGameStatus('IDLE');
  };

  // Handle direction buttons
  const handleDirectionChange = (newDirection: Direction) => {
    if (gameStatus !== 'PLAYING') return;
    
    // Prevent 180-degree turns
    if (
      (newDirection === 'UP' && directionRef.current !== 'DOWN') ||
      (newDirection === 'DOWN' && directionRef.current !== 'UP') ||
      (newDirection === 'LEFT' && directionRef.current !== 'RIGHT') ||
      (newDirection === 'RIGHT' && directionRef.current !== 'LEFT')
    ) {
      setDirection(newDirection);
      directionRef.current = newDirection;
    }
  };

  // Initialize game
  useEffect(() => {
    // Load high score from localStorage
    const savedHighScore = localStorage.getItem('snakeHighScore');
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore, 10));
    }
    
    // Add keyboard event listeners
    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [handleKeyDown]);

  // Game loop management
  useEffect(() => {
    if (gameLoopRef.current) {
      clearInterval(gameLoopRef.current);
    }
    
    if (gameStatus === 'PLAYING') {
      gameLoopRef.current = setInterval(gameLoop, 150);
    }
    
    return () => {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    };
  }, [gameStatus, gameLoop]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-4">
      <Card className="w-full max-w-2xl shadow-xl bg-white/80 backdrop-blur-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
            Snake Game
          </CardTitle>
          <div className="flex justify-center gap-8 mt-2">
            <div className="flex items-center gap-2">
              <Trophy className="text-yellow-500" size={20} />
              <span className="font-semibold">High Score: {highScore}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="font-semibold">Score: {score}</span>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="flex flex-col items-center">
          {/* Game Board */}
          <div 
            className="relative bg-gray-800 rounded-lg border-4 border-gray-700 mb-6"
            style={{
              width: GRID_SIZE * CELL_SIZE,
              height: GRID_SIZE * CELL_SIZE,
            }}
          >
            {/* Food */}
            <div
              className="absolute bg-red-500 rounded-full animate-pulse"
              style={{
                width: CELL_SIZE - 4,
                height: CELL_SIZE - 4,
                left: food.x * CELL_SIZE + 2,
                top: food.y * CELL_SIZE + 2,
                boxShadow: '0 0 8px 2px rgba(239, 68, 68, 0.7)',
              }}
            />
            
            {/* Snake */}
            {snake.map((segment, index) => (
              <div
                key={index}
                className={`absolute rounded-sm ${
                  index === 0 
                    ? 'bg-green-500'  // Head
                    : 'bg-green-400'  // Body
                }`}
                style={{
                  width: CELL_SIZE - 2,
                  height: CELL_SIZE - 2,
                  left: segment.x * CELL_SIZE + 1,
                  top: segment.y * CELL_SIZE + 1,
                  zIndex: snake.length - index,
                }}
              />
            ))}
            
            {/* Game Over Overlay */}
            {gameStatus === 'GAME_OVER' && (
              <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center rounded-lg">
                <h2 className="text-3xl font-bold text-red-500 mb-2">Game Over!</h2>
                <p className="text-white text-xl mb-4">Score: {score}</p>
                <Button 
                  onClick={startGame}
                  className="bg-green-500 hover:bg-green-600"
                >
                  Play Again
                </Button>
              </div>
            )}
            
            {/* Pause Overlay */}
            {gameStatus === 'PAUSED' && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-lg">
                <h2 className="text-3xl font-bold text-white">PAUSED</h2>
              </div>
            )}
            
            {/* Start Overlay */}
            {gameStatus === 'IDLE' && (
              <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center rounded-lg">
                <h2 className="text-3xl font-bold text-white mb-4">Ready to Play?</h2>
                <Button 
                  onClick={startGame}
                  className="bg-green-500 hover:bg-green-600"
                >
                  Start Game
                </Button>
              </div>
            )}
          </div>
          
          {/* Game Controls */}
          <div className="w-full max-w-md">
            {/* Action Buttons */}
            <div className="flex justify-center gap-4 mb-6">
              {gameStatus === 'PLAYING' ? (
                <Button 
                  onClick={togglePause}
                  className="bg-yellow-500 hover:bg-yellow-600"
                  size="lg"
                >
                  <Pause className="mr-2" /> Pause
                </Button>
              ) : (
                <Button 
                  onClick={startGame}
                  className="bg-green-500 hover:bg-green-600"
                  size="lg"
                  disabled={gameStatus === 'GAME_OVER'}
                >
                  <Play className="mr-2" /> {gameStatus === 'GAME_OVER' ? 'Restart' : 'Play'}
                </Button>
              )}
              
              <Button 
                onClick={resetGame}
                variant="outline"
                size="lg"
              >
                <RotateCcw className="mr-2" /> Reset
              </Button>
            </div>
            
            {/* Direction Controls */}
            <div className="flex flex-col items-center">
              <p className="text-sm text-gray-600 mb-2">Use arrow keys or buttons to control the snake</p>
              <div className="grid grid-cols-3 gap-2">
                <div></div>
                <Button 
                  onClick={() => handleDirectionChange('UP')}
                  disabled={gameStatus !== 'PLAYING'}
                  className="bg-gray-200 hover:bg-gray-300 p-4"
                  size="icon"
                >
                  <ArrowUp size={24} />
                </Button>
                <div></div>
                
                <Button 
                  onClick={() => handleDirectionChange('LEFT')}
                  disabled={gameStatus !== 'PLAYING'}
                  className="bg-gray-200 hover:bg-gray-300 p-4"
                  size="icon"
                >
                  <ArrowLeft size={24} />
                </Button>
                <div></div>
                <Button 
                  onClick={() => handleDirectionChange('RIGHT')}
                  disabled={gameStatus !== 'PLAYING'}
                  className="bg-gray-200 hover:bg-gray-300 p-4"
                  size="icon"
                >
                  <ArrowRight size={24} />
                </Button>
                
                <div></div>
                <Button 
                  onClick={() => handleDirectionChange('DOWN')}
                  disabled={gameStatus !== 'PLAYING'}
                  className="bg-gray-200 hover:bg-gray-300 p-4"
                  size="icon"
                >
                  <ArrowDown size={24} />
                </Button>
                <div></div>
              </div>
            </div>
          </div>
          
          {/* Game Instructions */}
          <div className="mt-6 text-center text-sm text-gray-600">
            <p>Guide the snake to eat the red food. Avoid walls and yourself!</p>
            <p className="mt-1">Each food gives you 10 points. Good luck!</p>
          </div>
        </CardContent>
      </Card>
      
      <div className="mt-6 text-center text-sm text-gray-500">
        Use arrow keys to control the snake or click the direction buttons
      </div>
    </div>
  );
};

export default SnakeGame;