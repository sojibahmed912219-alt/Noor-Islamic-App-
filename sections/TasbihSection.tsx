import React, { useState, useEffect } from 'react';
import { Language } from '../types.ts';

interface TasbihProps {
  language: Language;
}

const TasbihSection: React.FC<TasbihProps> = ({ language }) => {
  const [sessionCount, setSessionCount] = useState(0);
  const [totalSession, setTotalSession] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const t = {
    en: {
      title: "Digital Tasbih",
      session: "Session",
      lifetime: "Total",
      tap: "TAP TO COUNT",
      desc: "Tap the center to count your Dhikr. High score is saved automatically.",
      reset: "Reset"
    },
    bn: {
      title: "ডিজিটাল তসবিহ",
      session: "সেশন",
      lifetime: "মোট",
      tap: "গণনা করতে চাপুন",
      desc: "জিকির গণনা করতে মাঝখানে চাপ দিন। সেরা স্কোর স্বয়ংক্রিয়ভাবে সংরক্ষিত হবে।",
      reset: "রিসেট"
    }
  }[language];

  useEffect(() => {
    const savedTotal = localStorage.getItem('noor_total_session');
    const savedHighScore = localStorage.getItem('noor_high_score');
    if (savedTotal) setTotalSession(parseInt(savedTotal));
    if (savedHighScore) setHighScore(parseInt(savedHighScore));
    setSessionCount(0);
  }, []);

  const handleTap = (e: React.MouseEvent | React.TouchEvent) => {
    if (e.type === 'touchstart') e.preventDefault();
    
    const newSessionCount = sessionCount + 1;
    const newTotal = totalSession + 1;
    
    setSessionCount(newSessionCount);
    setTotalSession(newTotal);
    
    if ('vibrate' in navigator) {
      navigator.vibrate(40);
    }
    
    localStorage.setItem('noor_total_session', newTotal.toString());
    
    if (newSessionCount > highScore) {
      setHighScore(newSessionCount);
      localStorage.setItem('noor_high_score', newSessionCount.toString());
    }
    
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    let clientX, clientY;
    
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }
    
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const id = Date.now();
    
    setRipples(prev => [...prev, { id, x, y }]);
    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== id));
    }, 600);
  };

  const handleReset = (e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation(); 
    setSessionCount(0);
    if ('vibrate' in navigator) navigator.vibrate([20, 50, 20]);
  };

  return (
    <div className="p-6 h-full flex flex-col items-center select-none overflow-hidden">
      <header className="w-full flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
          {t.title}
        </h2>
        <div className="flex items-center space-x-2 bg-purple-500/10 px-3 py-1.5 rounded-full border border-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.1)]">
          <span className="text-xl">🏆</span>
          <span className="font-bold text-cyan-300 neon-text-cyan">{highScore}</span>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-4 w-full mb-10 relative">
        <div className="glass-panel p-4 rounded-3xl flex flex-col items-center relative overflow-hidden transition-all hover:bg-white/10 group">
          <span className="text-[10px] text-purple-300/60 uppercase tracking-widest mb-1">{t.session}</span>
          <span className="text-3xl font-bold text-white transition-all group-active:scale-110">{sessionCount}</span>
          
          <button 
            onClick={handleReset}
            className="absolute top-2 right-2 p-2 rounded-xl bg-red-500/10 text-red-400 opacity-60 hover:opacity-100 hover:bg-red-500/20 active:scale-90 transition-all z-20"
            title={t.reset}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </div>
        
        <div className="glass-panel p-4 rounded-3xl flex flex-col items-center transition-all hover:bg-white/10">
          <span className="text-[10px] text-purple-300/60 uppercase tracking-widest mb-1">{t.lifetime}</span>
          <span className="text-3xl font-bold text-white">{totalSession}</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center w-full">
        <div 
          onPointerDown={handleTap}
          style={{ touchAction: 'manipulation' }}
          className="relative w-64 h-64 rounded-full flex items-center justify-center cursor-pointer transition-transform active:scale-95 group touch-none"
        >
          <div className="absolute inset-0 bg-purple-600/10 rounded-full scale-110 group-active:scale-125 transition-transform duration-300 blur-sm"></div>
          <div className="absolute inset-0 border-2 border-dashed border-purple-500/20 rounded-full animate-[spin_30s_linear_infinite]"></div>
          
          <div className="w-56 h-56 bg-gradient-to-br from-purple-600 to-cyan-500 rounded-full flex flex-col items-center justify-center shadow-[0_0_50px_rgba(168,85,247,0.3)] z-10 relative overflow-hidden group-active:shadow-[0_0_80px_rgba(168,85,247,0.5)] transition-all">
             <div className="absolute inset-0 bg-black/10 opacity-0 group-active:opacity-100 transition-opacity"></div>
             <span className="text-7xl font-black text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.3)]">{sessionCount}</span>
             <span className="text-[10px] text-white/80 uppercase tracking-[0.2em] font-bold mt-2">{t.tap}</span>

             {ripples.map(ripple => (
               <div
                 key={ripple.id}
                 className="absolute bg-white/40 rounded-full pointer-events-none animate-ripple"
                 style={{ left: ripple.x, top: ripple.y, width: '20px', height: '20px', transform: 'translate(-50%, -50%)' }}
               />
             ))}
          </div>
        </div>
      </div>

      <p className="mt-8 text-purple-300/40 text-xs text-center leading-relaxed px-10 max-w-sm">
        {t.desc}
      </p>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes ripple {
          from { transform: translate(-50%, -50%) scale(0); opacity: 0.8; }
          to { transform: translate(-50%, -50%) scale(20); opacity: 0; }
        }
        .animate-ripple {
          animation: ripple 0.6s cubic-bezier(0.23, 1, 0.32, 1) forwards;
        }
      `}} />
    </div>
  );
};

export default TasbihSection;