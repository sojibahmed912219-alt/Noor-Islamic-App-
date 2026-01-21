
import React from 'react';

const SplashScreen: React.FC = () => {
  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center bg-[#0D0221] relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-600 rounded-full blur-[100px] opacity-20"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-cyan-400 rounded-full blur-[80px] opacity-10"></div>
      
      {/* Text with Fade-in Animation */}
      <div className="animate-[fadeIn_1.5s_ease-out_forwards] flex flex-col items-center">
        <div className="w-20 h-20 mb-6 bg-gradient-to-tr from-purple-600 to-cyan-400 rounded-3xl rotate-12 flex items-center justify-center shadow-lg shadow-purple-500/30">
          <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        </div>
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-purple-400 to-cyan-300 bg-clip-text text-transparent neon-text-purple">
          Noor Islamic App
        </h1>
        <p className="mt-4 text-purple-200/60 font-medium tracking-widest text-sm uppercase animate-pulse">
          Illuminating Your Path
        </p>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </div>
  );
};

export default SplashScreen;
