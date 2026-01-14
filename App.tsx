import React, { useState, useCallback } from 'react';
import { AppStage } from './types';
import { Intro } from './components/Intro';
import { Game } from './components/Game';
import { Success } from './components/Success';
import { Passport } from './components/Passport';
import { Shell, Star, Music } from 'lucide-react';

const App: React.FC = () => {
  const [stage, setStage] = useState<AppStage>(AppStage.INTRO);
  const [score, setScore] = useState(0);
  const [gameKey, setGameKey] = useState(0);

  const handleStartGame = useCallback(() => {
    setStage(AppStage.GAME);
    setGameKey(prev => prev + 1);
  }, []);

  const handleGameWin = useCallback((finalScore: number) => {
    setScore(finalScore);
    setStage(AppStage.SUCCESS);
  }, []);

  const handleGameLost = useCallback(() => {
    alert("闯关失败，不要灰心，耶耶永远支持你！再试一次吧！");
    setGameKey(prev => prev + 1); 
    setStage(AppStage.GAME); 
  }, []);

  const handleProceedToPassport = useCallback(() => {
    setStage(AppStage.PASSPORT);
  }, []);

  // Determine background class based on stage
  const getBackgroundClass = () => {
    switch (stage) {
      case AppStage.GAME:
        return "bg-sky-100"; // Lighter for gameplay visibility
      default:
        return "bg-[#6fa8dc]"; // Song Yaxuan inspired Blue (Quiet Blue-ish)
    }
  };

  return (
    <div className={`w-full h-screen relative flex flex-col items-center justify-center text-slate-800 overflow-hidden transition-colors duration-1000 ${getBackgroundClass()}`}>
      
      {/* Floating Background Elements (Shells, Stars, Music) representing Song Yaxuan/Music theme */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div key={`shell-${i}`} className="absolute opacity-20 text-white animate-float" 
               style={{ 
                 top: `${Math.random() * 100}%`, 
                 left: `${Math.random() * 100}%`, 
                 animationDuration: `${5 + Math.random() * 5}s`,
                 animationDelay: `${Math.random() * 5}s`
               }}>
            <Shell size={30 + Math.random() * 40} />
          </div>
        ))}
        {[...Array(8)].map((_, i) => (
          <div key={`star-${i}`} className="absolute opacity-30 text-yellow-200 animate-pulse" 
               style={{ 
                 top: `${Math.random() * 100}%`, 
                 left: `${Math.random() * 100}%`, 
                 animationDelay: `${Math.random() * 2}s`
               }}>
            <Star size={10 + Math.random() * 20} fill="currentColor" />
          </div>
        ))}
        {[...Array(5)].map((_, i) => (
          <div key={`note-${i}`} className="absolute opacity-15 text-pink-200 animate-bounce" 
               style={{ 
                 top: `${Math.random() * 100}%`, 
                 left: `${Math.random() * 100}%`, 
                 animationDuration: `${3 + Math.random() * 3}s`
               }}>
            <Music size={20 + Math.random() * 30} />
          </div>
        ))}
      </div>

      <div className="z-10 w-full h-full flex flex-col items-center justify-center">
        {stage === AppStage.INTRO && <Intro onStart={handleStartGame} />}
        {stage === AppStage.GAME && <Game key={gameKey} onWin={handleGameWin} onLose={handleGameLost} />}
        {stage === AppStage.SUCCESS && <Success onNext={handleProceedToPassport} />}
        {stage === AppStage.PASSPORT && <Passport />}
      </div>
      
    </div>
  );
};

export default App;