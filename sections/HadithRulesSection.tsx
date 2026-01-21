import React, { useState, useEffect } from 'react';
import { AppSection, Language } from '../types.ts';
import { fetchHadiths, fetchRules } from '../services/geminiService.ts';

interface HadithRulesProps {
  section: AppSection;
  language: Language;
}

const HadithRulesSection: React.FC<HadithRulesProps> = ({ section, language }) => {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const t = {
    en: {
      hadithTitle: "AI Hadith",
      rulesTitle: "Islamic Rules",
      source: "Sourced from authentic texts",
      disclaimer: "These are sourced from Sahih Islamic texts using AI assistance. For 100% accuracy, please consult qualified scholars. We apologize for any unintentional errors.",
      book: "Book",
      page: "Page",
      line: "Line",
      ref: "Ref",
      error: "Unable to reach AI server. Showing offline content.",
      retry: "Retry"
    },
    bn: {
      hadithTitle: "এআই হাদিস",
      rulesTitle: "ইসলামিক বিধিবিধান",
      source: "নির্ভরযোগ্য উৎস থেকে সংগৃহীত",
      disclaimer: "এগুলো এআই এর সাহায্যে নির্ভরযোগ্য ইসলামিক কিতাব থেকে সংগৃহীত। শতভাগ নির্ভুলতার জন্য ওলামায়ে কেরামের সাথে পরামর্শ করুন। অনিচ্ছাকৃত ভুলের জন্য আমরা ক্ষমাপ্রার্থী।",
      book: "কিতাব",
      page: "পৃষ্ঠা",
      line: "লাইন",
      ref: "সূত্র",
      error: "সার্ভারে সংযোগ করা যাচ্ছে না। অফলাইন তথ্য দেখানো হচ্ছে।",
      retry: "আবার চেষ্টা করুন"
    }
  }[language];

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      let data = [];
      if (section === AppSection.HADITH) {
        data = await fetchHadiths(language);
      } else {
        data = await fetchRules(language);
      }
      
      if (!data || data.length === 0) {
        setError(t.error);
      }
      setItems(data || []);
    } catch (err) {
      console.error("Failed to load AI content:", err);
      setError(t.error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [section, language]);

  return (
    <div className="p-6 pb-44">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            {section === AppSection.HADITH ? t.hadithTitle : t.rulesTitle}
          </h2>
          <p className="text-[10px] uppercase tracking-widest text-purple-300/50 font-bold">{t.source}</p>
        </div>
        <button 
          onClick={loadData}
          disabled={loading}
          className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-cyan-500 shadow-lg shadow-purple-500/30 active:scale-90 disabled:opacity-50 transition-all flex items-center justify-center"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : (
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          )}
        </button>
      </header>

      {error && (
        <div className="mb-8 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex justify-between items-center animate-pulse">
          <span className="font-medium">{error}</span>
          <button onClick={loadData} className="font-black underline uppercase tracking-widest text-[10px] ml-4">{t.retry}</button>
        </div>
      )}

      <div className="space-y-8">
        {items.map((item, idx) => (
          <div key={idx} className="glass-panel p-6 rounded-[2.5rem] relative overflow-hidden group hover:border-purple-500/40 transition-all duration-500 animate-[fadeInUp_0.5s_ease-out_forwards]" style={{ animationDelay: `${idx * 0.1}s` }}>
            <div className="absolute -top-6 -left-6 text-purple-500/10 group-hover:text-purple-500/20 transition-colors pointer-events-none select-none">
               <span className="text-[120px] font-serif leading-none">“</span>
            </div>
            
            <p className="text-lg leading-relaxed text-white/90 relative z-10 font-medium italic mb-8">
              {section === AppSection.HADITH ? item.text : item.description}
            </p>
            
            <div className="flex flex-wrap gap-2 relative z-10">
              {section === AppSection.HADITH ? (
                <>
                  <div className="flex flex-col">
                    <span className="text-[8px] uppercase font-black text-purple-400/60 ml-1 mb-1 tracking-tighter">{t.book}</span>
                    <div className="bg-purple-500/10 border border-purple-500/20 px-3 py-1.5 rounded-xl text-[10px] font-bold text-purple-300">
                      {item.book}
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[8px] uppercase font-black text-cyan-400/60 ml-1 mb-1 tracking-tighter">{t.page}</span>
                    <div className="bg-cyan-500/10 border border-cyan-500/20 px-3 py-1.5 rounded-xl text-[10px] font-bold text-cyan-300">
                      {item.page}
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[8px] uppercase font-black text-white/20 ml-1 mb-1 tracking-tighter">{t.line}</span>
                    <div className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-xl text-[10px] font-bold text-white/40">
                      {item.line}
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex flex-col w-full">
                  <h4 className="text-cyan-400 font-black text-[10px] mb-2 uppercase tracking-[0.2em] flex items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mr-2 shadow-[0_0_8px_rgba(34,211,238,0.5)]"></span>
                    {item.title}
                  </h4>
                  <div className="text-[9px] font-bold text-white/40 bg-white/5 inline-block px-3 py-1.5 rounded-xl self-start border border-white/5">
                     {t.ref}: {item.reference}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 p-8 rounded-[2rem] border border-white/5 bg-white/2 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500/20 to-transparent"></div>
        <p className="text-[10px] font-medium text-white/30 leading-relaxed italic">
          {t.disclaimer}
        </p>
      </div>
      
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </div>
  );
};

export default HadithRulesSection;