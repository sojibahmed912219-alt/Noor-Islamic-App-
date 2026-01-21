import React, { useState } from 'react';
import { Language } from '../types.ts';

interface CalendarProps {
  language: Language;
}

const CalendarSection: React.FC<CalendarProps> = ({ language }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [selectedEvent, setSelectedEvent] = useState<any | null>(null);

  const monthNames = {
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    bn: ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"]
  }[language];

  const t = {
    en: {
      hijriSuffix: "1447-1448 AH",
      upcoming: "Islamic Events & Significance",
      weekdays: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
      analysis: "Spiritual Insight",
      close: "Close",
      hijriDay: "Hijri"
    },
    bn: {
      hijriSuffix: "১৪৪৭-১৪৪৮ হিজরি",
      upcoming: "ইসলামিক দিবস ও তাৎপর্য",
      weekdays: ['র', 'সো', 'ম', 'বু', 'বৃ', 'শু', 'শ'],
      analysis: "আধ্যাত্মিক বিশ্লেষণ",
      close: "বন্ধ করুন",
      hijriDay: "হিজরি"
    }
  }[language];

  const allEvents = [
    { 
      month: 0, 
      day: 20, 
      title: language === 'bn' ? '১ রজব ১৪৪৭' : '1st Rajab 1447', 
      type: 'major', 
      desc: language === 'bn' ? 
        'পবিত্র রজব মাসের শুরু। এটি ইসলামের চারটি পবিত্র মাসের একটি। রাসূলুল্লাহ (সা.) এই মাসে রমজানের বরকত লাভের জন্য দোয়া করতেন।' : 
        'The arrival of Rajab, one of the four sacred months. It marks the first step toward Ramadan, where the Prophet (PBUH) would pray for divine blessings in preparation for the holy month.',
      analysis: language === 'bn' ? 'রজব হলো বীজ বপনের মাস, শাবান হলো পানি দেওয়ার মাস এবং রমজান হলো ফসল কাটার মাস।' : 'Rajab is the month of sowing seeds, Sha’ban is the month of watering, and Ramadan is the month of harvesting.'
    },
    { 
      month: 1, 
      day: 14, 
      title: language === 'bn' ? 'শবে মেরাজ' : 'Shab-e-Meraj', 
      type: 'major', 
      desc: language === 'bn' ? 
        'ইসরা ও মেরাজ। এই রাতে রাসূলুল্লাহ (সা.) মক্কা থেকে বায়তুল মুকাদ্দাস এবং সেখান থেকে সপ্ত আকাশ ভ্রমণ করেন। উম্মতের জন্য পাঁচ ওয়াক্ত নামাজ এই রাতেই ফরজ হয়।' : 
        'The Night of Ascension. The Prophet Muhammad (PBUH) journeyed from Makkah to Jerusalem and through the seven heavens. It was during this night that the five daily prayers were established.',
      analysis: language === 'bn' ? '২৭ শে রজব ১৪৪৭ হিজরি। এটি মুমিনদের জন্য নামাজের মাধ্যমে আল্লাহর সান্নিধ্য লাভের এক অনন্য নিদর্শন।' : '27th Rajab 1447 AH. It serves as a reminder that Salah is the Mi’raj of a believer, our direct connection to the Divine.'
    },
    { 
      month: 2, 
      day: 5, 
      title: language === 'bn' ? 'শবে বরাত' : 'Shab-e-Barat', 
      type: 'major', 
      desc: language === 'bn' ? 
        'মধ্য-শাবানের রাত। এটি ক্ষমা ও তওবার রাত। বিশ্বাস করা হয় এই রাতে আগামী বছরের রিজিক ও মৃত্যু নির্ধারিত হয়।' : 
        'The Night of Forgiveness. Also known as Mid-Sha’ban, it is a night for intense prayer and seeking mercy. Tradition holds that Allah sets the decrees for the coming year.',
      analysis: language === 'bn' ? '১৫ ই শাবান ১৪৪৭ হিজরি। এই রাতে ক্ষমা প্রার্থনার মাধ্যমে আমরা আমাদের আধ্যাত্মিক পথ পরিষ্কার করতে পারি।' : '15th Sha’ban 1447 AH. A golden opportunity to reset our intentions and seek closure from past mistakes.'
    },
    { 
      month: 2, 
      day: 20, 
      title: language === 'bn' ? 'রমজান শুরু' : 'Ramadan Starts', 
      type: 'major', 
      desc: language === 'bn' ? 
        'রহমত, মাগফেরাত ও নাজাতের মাস। এই মাসে কুরআন নাজিল হয়েছে। এটি আত্মশুদ্ধি ও ত্যাগের মাস।' : 
        'The month of mercy, forgiveness, and salvation. The Quran was revealed to the world during this month, inviting believers to fast and reflect.',
      analysis: language === 'bn' ? '১ লা রমজান ১৪৪৭ হিজরি। রোজা কেবল খাদ্য ত্যাগ নয়, বরং জিহ্বা ও মনের অপবিত্রতা ত্যাগের নাম।' : '1st Ramadan 1447 AH. Fasting is not just abstaining from food, but training the soul to abstain from negativity and ego.'
    },
    { 
      month: 3, 
      day: 18, 
      title: language === 'bn' ? 'শবে কদর' : 'Laylat al-Qadr', 
      type: 'major', 
      desc: language === 'bn' ? 
        'হাজার মাসের চেয়ে উত্তম রাত। এই রাতেই প্রথম কুরআন নাজিল হয়েছিল। এটি ফেরেশতাদের আগমনের রাত।' : 
        'The Night of Power, better than a thousand months. It is the night the first verses of the Quran descended, filling the earth with peace and divine light.',
      analysis: language === 'bn' ? 'রমজানের শেষ দশ দিনের বেজোড় রাতে এটি তালাশ করা হয়। সাধারণত ২৭ শে রমজান হিসেবে পালন করা হয়।' : 'Sought in the odd nights of the last ten days of Ramadan, typically observed on the 27th night.'
    },
    { 
      month: 3, 
      day: 19, 
      title: language === 'bn' ? 'ঈদুল ফিতর' : 'Eid-ul-Fitr', 
      type: 'major', 
      desc: language === 'bn' ? 
        'দীর্ঘ এক মাস সিয়াম সাধনার পর মহান আল্লাহর পক্ষ থেকে পুরস্কারের দিন। এটি আনন্দ, ভ্রাতৃত্ব ও সংহতির উৎসব।' : 
        'The festival of breaking the fast. A day of joy, gratitude, and community bonding after the rigorous discipline of Ramadan.',
      analysis: language === 'bn' ? '১ লা শাওয়াল ১৪৪৭ হিজরি। ঈদের দিনে সদকাতুল ফিতর আদায়ের মাধ্যমে গরিবদের আনন্দ ভাগ করে নেওয়া হয়।' : '1st Shawwal 1447 AH. A celebration of victory over the self, shared through charity (Zakat al-Fitr).'
    },
    { 
      month: 5, 
      day: 15, 
      title: language === 'bn' ? 'ঈদুল আযহা' : 'Eid-ul-Adha', 
      type: 'major', 
      desc: language === 'bn' ? 
        'কুরবানির ঈদ। হযরত ইব্রাহিম (আ.)-এর মহান আত্মত্যাগের স্মরণে পশু কুরবানি করা হয়।' : 
        'The Festival of Sacrifice, honoring the ultimate obedience of Prophet Ibrahim (AS). It marks the peak of the Hajj season.',
      analysis: language === 'bn' ? '১০ ই জিলহজ ১৪৪৭ হিজরি। কুরবানির মাংসের তিন ভাগের এক ভাগ গরিবদের মাঝে বিতরণ করা আবশ্যক।' : '10th Dhu al-Hijjah 1447 AH. The sacrifice represents our willingness to let go of what we love for the sake of Allah.'
    },
    { 
      month: 6, 
      day: 16, 
      title: language === 'bn' ? 'ইসলামিক নববর্ষ ১৪৪৮' : 'Islamic New Year 1448', 
      type: 'major', 
      desc: language === 'bn' ? 
        'হিজরি নববর্ষের প্রথম দিন। এটি রাসূলুল্লাহ (সা.)-এর হিজরতের ইতিহাস মনে করিয়ে দেয়।' : 
        '1st of Muharram. The beginning of a new Islamic chapter, commemorating the migration (Hijrah) from Makkah to Madinah.',
      analysis: language === 'bn' ? '১ লা মহররম ১৪৪৮ হিজরি। নতুন বছরে আত্মসংশোধনের শপথ নেওয়ার দিন।' : '1st Muharram 1448 AH. A time to reflect on the legacy of resilience and faith that defines the Hijri calendar.'
    },
    { 
      month: 6, 
      day: 25, 
      title: language === 'bn' ? 'আশুরা' : 'Ashura', 
      type: 'major', 
      desc: language === 'bn' ? 
        '১০ ই মহররম। এই দিনে ফেরাউন থেকে মুসা (আ.) মুক্তি পান এবং কারবালার ঐতিহাসিক ঘটনা সংঘটিত হয়।' : 
        'The 10th of Muharram. A day of immense historical weight, from the salvation of Prophet Musa (AS) to the martyrdom of Imam Hussain (RA) at Karbala.',
      analysis: language === 'bn' ? '১০ ই মহররম ১৪৪৭ হিজরি। এই দিনে নফল রোজা রাখা অত্যন্ত সওয়াবের কাজ।' : '10th Muharram 1447 AH. Fasting on this day is a Sunnah that expiates the sins of the previous year.'
    }
  ];

  const getDaysInMonth = (month: number, year: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (month: number, year: number) => new Date(year, month, 1).getDay();

  const getHijriDay = (day: number, month: number, year: number) => {
    try {
      const date = new Date(year, month, day);
      return new Intl.DateTimeFormat('en-u-ca-islamic-uma', { day: 'numeric' }).format(date);
    } catch (e) {
      return '';
    }
  };

  const getHijriFull = (day: number, month: number, year: number) => {
    try {
      const date = new Date(year, month, day);
      return new Intl.DateTimeFormat(language === 'bn' ? 'bn-u-ca-islamic-uma' : 'en-u-ca-islamic-uma', { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
      }).format(date);
    } catch (e) {
      return '';
    }
  };

  const daysInMonth = getDaysInMonth(currentMonth, 2026);
  const startDayOffset = getFirstDayOfMonth(currentMonth, 2026);

  const handleMonthChange = (dir: number) => {
    setCurrentMonth(prev => {
      const next = prev + dir;
      return next < 0 ? 0 : next > 11 ? 11 : next;
    });
  };

  const currentEvents = allEvents.filter(e => e.month === currentMonth);

  const renderDays = () => {
    const days = [];
    for (let i = 0; i < startDayOffset; i++) {
      days.push(<div key={`empty-${i}`} className="h-16 sm:h-20"></div>);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const event = allEvents.find(e => e.month === currentMonth && e.day === d);
      const isMajor = event?.type === 'major';
      const hijriDay = getHijriDay(d, currentMonth, 2026);
      
      days.push(
        <div 
          key={d} 
          onClick={() => event && setSelectedEvent(event)}
          className={`h-16 sm:h-20 flex flex-col items-center justify-center rounded-2xl transition-all relative group cursor-pointer border ${
            isMajor ? 'bg-gradient-to-tr from-purple-600/30 to-cyan-500/30 border-purple-400/50 shadow-[0_0_20px_rgba(168,85,247,0.2)] scale-[1.03] z-10' : 
            event ? 'bg-purple-500/10 border-purple-500/30' : 'bg-white/2 border-white/5 hover:bg-white/5'
          }`}
        >
          <span className={`text-sm sm:text-lg font-bold ${isMajor ? 'text-white neon-text-purple' : 'text-white/80'}`}>{d}</span>
          <span className={`text-[9px] sm:text-[10px] absolute bottom-2 right-2 font-black ${isMajor ? 'text-cyan-300' : 'text-cyan-400/40'}`}>
            {hijriDay}
          </span>
          {event && (
            <div className={`absolute top-2 right-2 w-1.5 h-1.5 rounded-full ${isMajor ? 'bg-cyan-400 animate-pulse' : 'bg-purple-500'}`}></div>
          )}
        </div>
      );
    }
    return days;
  };

  return (
    <div className="p-4 sm:p-6 pb-36 max-w-lg mx-auto overflow-x-hidden">
      <header className="mb-8 flex justify-between items-end animate-[fadeIn_0.5s_ease-out]">
        <div>
          <h2 className="text-3xl font-black tracking-tighter text-white mb-1">
            {monthNames[currentMonth]} 2026
          </h2>
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_rgba(34,211,238,1)]"></span>
            <p className="text-cyan-400 font-black uppercase tracking-[0.2em] text-[10px]">
              {t.hijriSuffix}
            </p>
          </div>
        </div>
        <div className="flex space-x-2">
          <button 
            onClick={() => handleMonthChange(-1)} 
            disabled={currentMonth === 0}
            className="w-11 h-11 glass-panel rounded-2xl flex items-center justify-center disabled:opacity-20 active:scale-90 transition-all hover:bg-white/10"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7"/></svg>
          </button>
          <button 
            onClick={() => handleMonthChange(1)} 
            disabled={currentMonth === 11}
            className="w-11 h-11 glass-panel rounded-2xl flex items-center justify-center disabled:opacity-20 active:scale-90 transition-all hover:bg-white/10"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7"/></svg>
          </button>
        </div>
      </header>

      <div className="glass-panel p-5 sm:p-7 rounded-[2.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.5)] relative overflow-hidden animate-[fadeIn_0.7s_ease-out] border-white/10">
        <div className="grid grid-cols-7 gap-2 mb-6">
          {t.weekdays.map(w => (
            <div key={w} className="text-center text-[10px] font-black text-purple-300/40 uppercase tracking-widest">
              {w}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-2">{renderDays()}</div>
      </div>

      <div className="mt-12 space-y-6">
        <div className="flex items-center px-2">
          <h3 className="text-[10px] font-black text-white/50 uppercase tracking-[0.3em]">
            {t.upcoming}
          </h3>
          <div className="flex-1 h-[1px] bg-gradient-to-r from-white/10 to-transparent ml-4"></div>
        </div>
        
        <div className="space-y-4">
          {currentEvents.length > 0 ? currentEvents.map((e, idx) => (
            <div 
              key={idx} 
              onClick={() => setSelectedEvent(e)}
              className="glass-panel px-6 py-5 rounded-[2rem] flex items-center justify-between group hover:border-cyan-500/40 transition-all cursor-pointer hover:translate-x-1 border-white/5"
            >
              <div className="flex items-center space-x-5">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-bold ${e.type === 'major' ? 'bg-gradient-to-tr from-purple-600/20 to-cyan-500/20 text-white border border-white/10 shadow-lg' : 'bg-white/5 text-white/30'}`}>
                  {e.day}
                </div>
                <div>
                  <h4 className="font-bold text-white group-hover:text-cyan-300 transition-colors text-base">{e.title}</h4>
                  <p className="text-[10px] text-white/30 uppercase font-black tracking-widest mt-1 flex items-center">
                    <span className="text-cyan-500/50 mr-2">✦</span>
                    {getHijriDay(e.day, currentMonth, 2026)} {t.hijriDay}
                  </p>
                </div>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-cyan-500/20 transition-all">
                <svg className="w-4 h-4 text-white/20 group-hover:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7"/></svg>
              </div>
            </div>
          )) : (
            <div className="text-center py-14 glass-panel rounded-[2rem] border-dashed border-white/5">
              <span className="text-white/10 text-4xl block mb-2">🌙</span>
              <p className="opacity-20 italic text-xs uppercase tracking-widest">Peaceful Days Ahead</p>
            </div>
          )}
        </div>
      </div>

      {selectedEvent && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 animate-[fadeIn_0.3s_ease-out]">
          <div className="absolute inset-0 bg-[#0D0221]/95 backdrop-blur-2xl" onClick={() => setSelectedEvent(null)}></div>
          <div className="relative w-full max-w-md glass-panel rounded-[3rem] p-10 overflow-y-auto max-h-[85vh] border-white/20 shadow-[0_0_100px_rgba(0,0,0,1)] animate-[scaleIn_0.3s_ease-out]">
            <header className="mb-10">
              <div className="w-20 h-1.5 bg-gradient-to-r from-purple-600 to-cyan-400 rounded-full mb-8"></div>
              <h3 className="text-3xl font-black text-white leading-tight tracking-tighter">{selectedEvent.title}</h3>
              <div className="mt-4 flex flex-col space-y-1">
                <p className="text-cyan-400 font-black uppercase tracking-widest text-[10px] flex items-center">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 mr-2 shadow-[0_0_8px_rgba(34,211,238,1)]"></span>
                  {selectedEvent.day} {monthNames[selectedEvent.month]} 2026
                </p>
                <p className="text-white/40 text-[11px] font-bold uppercase tracking-tight">
                  {getHijriFull(selectedEvent.day, selectedEvent.month, 2026)}
                </p>
              </div>
            </header>
            
            <div className="space-y-10">
              <div className="relative">
                <span className="absolute -top-6 -left-4 text-white/5 text-8xl font-serif leading-none select-none">“</span>
                <p className="text-base text-white/90 leading-relaxed font-medium italic relative z-10">
                  {selectedEvent.desc}
                </p>
              </div>
              
              <div className="p-7 rounded-[2rem] bg-gradient-to-br from-white/5 to-transparent border border-white/10 relative overflow-hidden group shadow-inner">
                <div className="absolute -top-4 -right-4 p-8 opacity-5">
                   <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/></svg>
                </div>
                <h5 className="text-[10px] font-black uppercase text-cyan-400 tracking-[0.3em] mb-4 flex items-center">
                   <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mr-2"></span>
                   {t.analysis}
                </h5>
                <p className="text-sm text-purple-200/70 leading-relaxed">
                  {selectedEvent.analysis}
                </p>
              </div>
            </div>

            <button 
              onClick={() => setSelectedEvent(null)}
              className="w-full mt-12 py-5 rounded-[1.5rem] bg-white/5 border border-white/10 text-white font-black text-[11px] uppercase tracking-[0.3em] hover:bg-white/10 active:scale-95 transition-all shadow-xl"
            >
              {t.close}
            </button>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
      `}} />
    </div>
  );
};

export default CalendarSection;