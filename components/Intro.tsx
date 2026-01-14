import React, { useEffect, useState } from 'react';
import { Button } from './Button';
import { Music, Star } from 'lucide-react';

interface IntroProps {
  onStart: () => void;
}

export const Intro: React.FC<IntroProps> = ({ onStart }) => {
  const [showDog, setShowDog] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowDog(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center space-y-12 text-center p-6 w-full max-w-2xl mx-auto">
      <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-wide drop-shadow-md animate-float font-['Comic_Sans_MS',_'Chalkboard_SE',_sans-serif]">
        ✨ 欢迎来到耶耶乐园 ✨
      </h1>

      <div className="relative w-64 h-64 flex items-end justify-center">
        {/* Radio Device - Pastel Blue/White theme */}
        <div className="relative z-20 bg-white/90 w-48 h-32 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.2)] border-4 border-blue-200 flex flex-col items-center justify-center backdrop-blur-sm">
          {/* Speaker Grills */}
          <div className="flex space-x-6 mt-2">
             <div className="w-10 h-10 bg-blue-100 rounded-full border-4 border-blue-50 shadow-inner flex items-center justify-center">
                <div className="w-6 h-6 bg-blue-200 rounded-full opacity-50"></div>
             </div>
             <div className="w-10 h-10 bg-blue-100 rounded-full border-4 border-blue-50 shadow-inner flex items-center justify-center">
                <div className="w-6 h-6 bg-blue-200 rounded-full opacity-50"></div>
             </div>
          </div>
          {/* Display */}
          <div className="w-32 h-8 bg-blue-900/10 rounded-full mt-3 flex items-center justify-center overflow-hidden">
             <div className="text-xs font-bold text-blue-500 animate-pulse">PLAYING: HAPPY DAY</div>
          </div>
          
          {/* Antenna */}
          <div className="absolute -top-8 right-6 w-1 h-12 bg-gray-300 origin-bottom rotate-12 z-0 rounded-full"></div>
          <div className="absolute -top-10 right-5 w-3 h-3 bg-red-400 rounded-full animate-pulse z-0"></div>
          
          {/* Decor */}
          <Music className="absolute -top-12 -left-4 text-white w-8 h-8 animate-bounce drop-shadow-md" />
          <Star className="absolute -top-4 -right-8 text-yellow-300 w-6 h-6 animate-spin-slow" />
        </div>

        {/* Cuter Samoyed Dog */}
        <div 
          className={`absolute z-10 transition-all duration-1000 cubic-bezier(0.34, 1.56, 0.64, 1) ${
            showDog ? 'bottom-24 opacity-100 scale-100' : 'bottom-0 opacity-0 scale-50'
          }`}
        >
          {/* Head */}
          <div className="relative w-28 h-24 bg-white rounded-[40px] shadow-lg flex items-center justify-center">
             {/* Ears */}
             <div className="absolute -top-3 left-1 w-8 h-8 bg-white rounded-xl rotate-[-20deg]"></div>
             <div className="absolute -top-3 right-1 w-8 h-8 bg-white rounded-xl rotate-[20deg]"></div>
             
             {/* Face Features */}
             <div className="absolute top-8 w-full flex justify-center space-x-8">
                {/* Eyes - Happy Arches */}
                <div className="w-3 h-3 border-t-4 border-r-4 border-slate-800 rounded-full rotate-45 transform translate-y-1"></div>
                <div className="w-3 h-3 border-t-4 border-r-4 border-slate-800 rounded-full rotate-45 transform translate-y-1"></div>
             </div>
             
             {/* Nose & Mouth */}
             <div className="absolute top-12 flex flex-col items-center">
                <div className="w-3 h-2 bg-slate-800 rounded-full"></div>
                <div className="w-4 h-4 border-b-2 border-slate-800 rounded-full -mt-2"></div>
             </div>

             {/* Blush */}
             <div className="absolute top-10 left-4 w-4 h-2 bg-pink-200 rounded-full opacity-60"></div>
             <div className="absolute top-10 right-4 w-4 h-2 bg-pink-200 rounded-full opacity-60"></div>
             
             {/* Paws holding radio edge */}
             <div className="absolute bottom-[-10px] left-2 w-8 h-6 bg-white rounded-full shadow-sm border-b-2 border-gray-100"></div>
             <div className="absolute bottom-[-10px] right-2 w-8 h-6 bg-white rounded-full shadow-sm border-b-2 border-gray-100"></div>
          </div>
        </div>
      </div>

      <div className={`transition-opacity duration-1000 ${showDog ? 'opacity-100' : 'opacity-0'}`}>
        <p className="text-lg text-blue-50 mb-8 max-w-md bg-blue-500/20 p-4 rounded-xl backdrop-blur-sm border border-blue-300/30">
          在这个充满爱与勇气的世界里，只有最勇敢的耶耶才能找到真正的宝藏。<br/>准备好开始你的冒险了吗？
        </p>
        <Button onClick={onStart} className="text-xl px-10 py-3 bg-yellow-400 hover:bg-yellow-300 text-blue-900 border-yellow-200 shadow-[0_4px_0_rgb(202,138,4)] active:translate-y-1 active:shadow-none transition-all">
          🚀 进入游戏
        </Button>
      </div>
    </div>
  );
};