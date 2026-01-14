import React, { useState } from 'react';
import { Button } from './Button';
import { PartyPopper } from 'lucide-react';

interface SuccessProps {
  onNext: () => void;
}

export const Success: React.FC<SuccessProps> = ({ onNext }) => {
  const [candlesLit, setCandlesLit] = useState(false);
  const [showText, setShowText] = useState(false);

  const lightCandles = () => {
    setCandlesLit(true);
    setTimeout(() => {
        setShowText(true);
    }, 1500);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-3xl mx-auto p-4 text-center">
      {!showText ? (
        <div className="flex flex-col items-center animate-pop-up">
            <h2 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg mb-8">
                耶耶王国成立纪念日快乐！
            </h2>
            
            {/* Interactive Cake - Blue Theme */}
            <div className="relative mt-8 cursor-pointer group scale-125" onClick={lightCandles}>
                {/* Plate */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-64 h-8 bg-white/30 rounded-[50%] shadow-lg backdrop-blur-sm"></div>
                
                {/* Base Layer */}
                <div className="w-56 h-24 bg-blue-200 rounded-lg mx-auto relative border-4 border-blue-300 shadow-inner">
                     <div className="absolute top-1/2 w-full h-4 bg-white/50 border-y border-blue-300/50"></div>
                     <div className="absolute -bottom-2 w-full flex justify-around">
                        <div className="w-6 h-6 bg-blue-200 rounded-full"></div>
                        <div className="w-6 h-6 bg-blue-200 rounded-full"></div>
                        <div className="w-6 h-6 bg-blue-200 rounded-full"></div>
                        <div className="w-6 h-6 bg-blue-200 rounded-full"></div>
                     </div>
                </div>
                {/* Top Layer */}
                <div className="w-40 h-20 bg-blue-100 rounded-lg mx-auto -mt-2 relative border-4 border-blue-200 shadow-md">
                     <div className="absolute top-1/2 w-full h-4 bg-white/50"></div>
                     {/* Frosting drips */}
                     <div className="absolute -top-2 w-full flex justify-around">
                        <div className="w-4 h-6 bg-white rounded-full"></div>
                        <div className="w-4 h-5 bg-white rounded-full"></div>
                        <div className="w-4 h-7 bg-white rounded-full"></div>
                        <div className="w-4 h-5 bg-white rounded-full"></div>
                     </div>
                </div>

                {/* Candles */}
                <div className="absolute top-[-30px] left-1/2 -translate-x-1/2 flex space-x-6">
                     {[1, 2, 3].map((i) => (
                        <div key={i} className="flex flex-col items-center">
                            {/* Flame */}
                            <div className={`w-4 h-6 bg-yellow-400 rounded-full rounded-t-none blur-[2px] transition-opacity duration-500 shadow-[0_0_10px_orange] ${candlesLit ? 'opacity-100 animate-pulse' : 'opacity-0'}`}></div>
                            {/* Stick */}
                            <div className="w-2 h-8 bg-pink-300 border border-pink-400 stripes"></div>
                        </div>
                     ))}
                </div>

                {!candlesLit && (
                    <div className="absolute -bottom-20 w-full text-center text-white font-bold animate-bounce bg-black/20 rounded-full px-4 py-1">
                        点击蛋糕插上蜡烛庆祝！
                    </div>
                )}
            </div>
        </div>
      ) : (
        <div className="space-y-8 animate-fade-in px-8 py-12 bg-white/95 rounded-3xl shadow-2xl border-4 border-blue-200 max-w-xl relative overflow-hidden">
           <div className="absolute -top-10 -right-10 w-20 h-20 bg-yellow-200 rounded-full opacity-50"></div>
           <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-blue-200 rounded-full opacity-50"></div>
           
           <div className="flex justify-center mb-4 text-blue-500">
             <PartyPopper size={48} className="animate-bounce" />
           </div>
           
           <div className="space-y-4">
             <p className="text-xl md:text-2xl font-medium leading-relaxed text-slate-700">
               感谢您对耶耶王国的支持 💙
             </p>
             <p className="text-lg text-slate-600">
               希望您在耶耶王国中玩得愉快
             </p>
             <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 mt-4">
                <span className="text-blue-600 font-bold text-xl block">
                  ✨ 耶耶王国永远是大家的后盾 ✨
                </span>
             </div>
           </div>

           <div className="pt-8">
             <Button onClick={onNext} className="w-full text-lg shadow-blue-200/50">
                🎫 领取耶耶王国通行证
             </Button>
           </div>
        </div>
      )}
    </div>
  );
};