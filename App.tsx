import React, { useState, useEffect, useRef, useMemo } from 'react';
import { AppSection, NotificationPreferences, Language } from './types.ts';
import SplashScreen from './components/SplashScreen.tsx';
import Layout from './components/Layout.tsx';
import TasbihSection from './sections/TasbihSection.tsx';
import HadithRulesSection from './sections/HadithRulesSection.tsx';
import CalendarSection from './sections/CalendarSection.tsx';
import { fetchPrayerTimes, fetchVerseOfDay } from './services/geminiService.ts';

const translations = {
  en: {
    tasbih: "Tasbih",
    hadith: "Hadith",
    rules: "Rules",
    calendar: "Calendar",
  },
  bn: {
    tasbih: "তসবিহ",
    hadith: "হাদিস",
    rules: "বিধিবিধান",
    calendar: "ক্যালেন্ডার",
  }
};

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [currentSection, setCurrentSection] = useState<AppSection>(AppSection.TASBIH);
  const [language, setLanguage] = useState<Language>('en');
  const [preferences, setPreferences] = useState<NotificationPreferences>({
    prayerTimes: false,
    eventReminders: false,
    verseOfDay: false
  });
  
  const hasInitialized = useRef(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);

    const savedPrefs = localStorage.getItem('noor_preferences');
    if (savedPrefs) {
      try {
        setPreferences(JSON.parse(savedPrefs));
      } catch (e) {
        console.error("Failed to parse preferences", e);
      }
    }
    
    const savedLang = localStorage.getItem('noor_lang') as Language;
    if (savedLang) setLanguage(savedLang);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (showSplash) return;
    
    const checkNotifications = async () => {
      try {
        if (preferences.verseOfDay) {
          const lastDate = localStorage.getItem('noor_last_verse_date');
          const today = new Date().toDateString();
          
          if (lastDate !== today) {
            const verse = await fetchVerseOfDay(language);
            sendNotification(language === 'bn' ? "আজকের আয়াত" : "Verse of the Day", `${verse.text} - ${verse.reference}`);
            localStorage.setItem('noor_last_verse_date', today);
          }
        }

        if (preferences.prayerTimes) {
          navigator.geolocation.getCurrentPosition(async (pos) => {
            const { latitude, longitude } = pos.coords;
            await fetchPrayerTimes(latitude, longitude, language);
          }, (err) => console.debug("Geo error:", err));
        }
      } catch (e) {
        console.error("Background task error:", e);
      }
    };

    if (!hasInitialized.current) {
        checkNotifications();
        hasInitialized.current = true;
    }
    const interval = setInterval(checkNotifications, 1000 * 60 * 60 * 6); 
    return () => clearInterval(interval);
  }, [preferences, showSplash, language]);

  const sendNotification = (title: string, body: string) => {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification(title, { body });
    }
  };

  const updatePreferences = (newPrefs: NotificationPreferences) => {
    setPreferences(newPrefs);
    localStorage.setItem('noor_preferences', JSON.stringify(newPrefs));
    if (newPrefs.prayerTimes) {
      navigator.geolocation.getCurrentPosition(() => {}, (err) => console.error("Location access denied", err));
    }
  };

  const updateLanguage = (newLang: Language) => {
    setLanguage(newLang);
    localStorage.setItem('noor_lang', newLang);
  };

  const sectionContent = useMemo(() => {
    switch (currentSection) {
      case AppSection.TASBIH:
        return <TasbihSection language={language} />;
      case AppSection.HADITH:
      case AppSection.RULES:
        return <HadithRulesSection key={currentSection} section={currentSection} language={language} />;
      case AppSection.CALENDAR:
        return <CalendarSection language={language} />;
      default:
        return <TasbihSection language={language} />;
    }
  }, [currentSection, language]);

  if (showSplash) {
    return <SplashScreen />;
  }

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#0D0221] text-white flex flex-col font-['Outfit']">
      <Layout 
        currentSection={currentSection} 
        onNavigate={setCurrentSection}
        preferences={preferences}
        onUpdatePreferences={updatePreferences}
        language={language}
        onUpdateLanguage={updateLanguage}
        t={translations[language]}
      >
        <div className="animate-[fadeSlideIn_0.4s_ease-out] h-full overflow-y-auto scroll-smooth">
          {sectionContent}
        </div>
      </Layout>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        body {
          background-color: #0D0221;
          overscroll-behavior: none;
        }
      `}} />
    </div>
  );
};

export default App;