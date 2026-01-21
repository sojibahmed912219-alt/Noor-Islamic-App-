import React, { useState, useEffect } from 'react';
import { NotificationPreferences, Language } from '../types.ts';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  preferences: NotificationPreferences;
  onUpdatePreferences: (prefs: NotificationPreferences) => void;
  language: Language;
  onUpdateLanguage: (lang: Language) => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ isOpen, onClose, preferences, onUpdatePreferences, language, onUpdateLanguage }) => {
  const [permissionStatus, setPermissionStatus] = useState<string>('prompt');

  useEffect(() => {
    if ("Notification" in window) {
      setPermissionStatus(Notification.permission);
    }
  }, []);

  const requestNotificationPermission = async () => {
    if ("Notification" in window) {
      const permission = await Notification.requestPermission();
      setPermissionStatus(permission);
    }
  };

  const togglePreference = (key: keyof NotificationPreferences) => {
    onUpdatePreferences({
      ...preferences,
      [key]: !preferences[key]
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-[#0D0221]/80 backdrop-blur-md" onClick={onClose}></div>
      
      <div className="relative w-full max-w-md glass-panel rounded-[2.5rem] p-8 animate-[scaleIn_0.3s_ease-out_forwards] max-h-[90vh] overflow-y-auto">
        <header className="flex justify-between items-center mb-8">
          <h3 className="text-2xl font-bold text-white">
            {language === 'bn' ? 'সেটিংস' : 'Settings'}
          </h3>
          <button onClick={onClose} className="p-2 text-white/40 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </header>

        <div className="space-y-6">
          {/* Language Selection */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <p className="text-[10px] text-white/40 uppercase tracking-widest mb-3">
              {language === 'bn' ? 'ভাষা নির্বাচন করুন' : 'Select Language'}
            </p>
            <div className="flex bg-black/20 p-1 rounded-xl">
              <button 
                onClick={() => onUpdateLanguage('en')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${language === 'en' ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20' : 'text-white/40 hover:text-white/60'}`}
              >
                English
              </button>
              <button 
                onClick={() => onUpdateLanguage('bn')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${language === 'bn' ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20' : 'text-white/40 hover:text-white/60'}`}
              >
                বাংলা
              </button>
            </div>
          </div>

          {/* Notification Permission */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-xl">🔔</span>
              <div>
                <p className="text-sm font-bold">{language === 'bn' ? 'নোটিফিকেশন' : 'Notifications'}</p>
                <p className="text-[10px] text-white/40 uppercase tracking-widest">
                  {permissionStatus === 'granted' ? (language === 'bn' ? 'চালু' : 'Enabled') : (language === 'bn' ? 'বন্ধ' : 'Disabled')}
                </p>
              </div>
            </div>
            {permissionStatus !== 'granted' && (
              <button 
                onClick={requestNotificationPermission}
                className="px-4 py-1.5 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-[10px] font-bold uppercase tracking-wider"
              >
                {language === 'bn' ? 'চালু করুন' : 'Enable'}
              </button>
            )}
          </div>

          <div className="space-y-4">
            <PreferenceToggle 
              label={language === 'bn' ? "নামাজের সময়" : "Prayer Times"} 
              description={language === 'bn' ? "নামাজের ওয়াক্তের নোটিফিকেশন" : "Notifications for daily prayers"}
              enabled={preferences.prayerTimes}
              onClick={() => togglePreference('prayerTimes')}
            />
            <PreferenceToggle 
              label={language === 'bn' ? "ইসলামিক ইভেন্ট" : "Islamic Events"} 
              description={language === 'bn' ? "গুরুত্বপূর্ণ দিন সমূহের রিমাইন্ডার" : "Reminders for holy days"}
              enabled={preferences.eventReminders}
              onClick={() => togglePreference('eventReminders')}
            />
            <PreferenceToggle 
              label={language === 'bn' ? "আজকের আয়াত" : "Verse of the Day"} 
              description={language === 'bn' ? "প্রতিদিন একটি কোরআনিক আয়াত" : "Daily Quranic inspiration"}
              enabled={preferences.verseOfDay}
              onClick={() => togglePreference('verseOfDay')}
            />
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}} />
    </div>
  );
};

const PreferenceToggle: React.FC<{ label: string; description: string; enabled: boolean; onClick: () => void }> = ({ label, description, enabled, onClick }) => (
  <div className="flex items-center justify-between group cursor-pointer" onClick={onClick}>
    <div className="flex-1 pr-4">
      <h4 className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">{label}</h4>
      <p className="text-xs text-white/40 leading-tight">{description}</p>
    </div>
    <div className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${enabled ? 'bg-gradient-to-r from-purple-600 to-cyan-500' : 'bg-white/10'}`}>
      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 shadow-sm ${enabled ? 'translate-x-7' : 'translate-x-1'}`}></div>
    </div>
  </div>
);

export default SettingsPanel;