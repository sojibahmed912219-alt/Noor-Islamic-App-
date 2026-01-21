import React, { useState } from 'react';
import { AppSection, NotificationPreferences, Language } from '../types.ts';
import SettingsPanel from './SettingsPanel.tsx';

interface LayoutProps {
  children: React.ReactNode;
  currentSection: AppSection;
  onNavigate: (section: AppSection) => void;
  preferences: NotificationPreferences;
  onUpdatePreferences: (prefs: NotificationPreferences) => void;
  language: Language;
  onUpdateLanguage: (lang: Language) => void;
  t: any;
}

const Layout: React.FC<LayoutProps> = ({ children, currentSection, onNavigate, preferences, onUpdatePreferences, language, onUpdateLanguage, t }) => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const navItems = [
    { id: AppSection.TASBIH, label: t.tasbih, icon: '📿', aria: 'Digital Tasbih Counter' },
    { id: AppSection.HADITH, label: t.hadith, icon: '📜', aria: 'Authentic AI Hadiths' },
    { id: AppSection.RULES, label: t.rules, icon: '⚖️', aria: 'Islamic Rules and Guidelines' },
    { id: AppSection.CALENDAR, label: t.calendar, icon: '📅', aria: 'Islamic Calendar 2026' },
  ];

  return (
    <div className="flex-1 flex flex-col relative h-full">
      {/* Header */}
      <div className="px-6 pt-6 flex justify-between items-center z-40 bg-[#0D0221]/80 backdrop-blur-md pb-4 border-b border-white/5">
        <div className="flex items-center space-x-2">
           <div className="w-8 h-8 bg-gradient-to-tr from-purple-600 to-cyan-400 rounded-lg rotate-12 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.4)]">
             <span className="text-sm">✨</span>
           </div>
           <span className="font-black text-xl tracking-tighter text-white uppercase italic">Noor</span>
        </div>
        <button 
          onClick={() => setIsSettingsOpen(true)}
          className="w-10 h-10 glass-panel rounded-full flex items-center justify-center hover:border-purple-500/50 transition-all active:scale-90"
          aria-label="Open Settings"
        >
          <svg className="w-5 h-5 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
        </button>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden">
        {children}
      </main>

      {/* Floating Navigation Bar */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[92%] max-w-md h-20 glass-panel rounded-[2.5rem] flex items-center justify-around px-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-50 border-t border-white/10">
        {navItems.map((item) => {
          const isSelected = currentSection === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`relative flex flex-col items-center justify-center transition-all duration-300 ${isSelected ? 'scale-110' : 'opacity-40 grayscale hover:opacity-70'}`}
              aria-label={item.aria}
            >
              {isSelected && (
                <div className="absolute inset-0 bg-purple-500/30 rounded-full blur-xl animate-pulse"></div>
              )}
              <div className={`w-12 h-12 flex items-center justify-center rounded-2xl transition-all ${isSelected ? 'bg-gradient-to-tr from-purple-600/20 to-cyan-400/20 border border-white/10' : ''}`}>
                <span className="text-2xl z-10">{item.icon}</span>
              </div>
              <span className={`text-[10px] mt-1 font-bold tracking-tight transition-all uppercase ${isSelected ? 'text-cyan-300 opacity-100 neon-text-cyan' : 'opacity-0 h-0 overflow-hidden'}`}>
                {item.label}
              </span>
              {isSelected && (
                <div className="absolute -bottom-3 w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,1)]"></div>
              )}
            </button>
          );
        })}
      </div>

      {/* Overlays */}
      <SettingsPanel 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
        preferences={preferences}
        onUpdatePreferences={onUpdatePreferences}
        language={language}
        onUpdateLanguage={onUpdateLanguage}
      />
    </div>
  );
};

export default Layout;