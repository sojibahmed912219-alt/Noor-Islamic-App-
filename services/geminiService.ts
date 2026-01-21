import { GoogleGenAI, Type } from "@google/genai";
import { Language } from "../types.ts";

const getLangInstruction = (lang: Language) => 
  lang === 'bn' ? "Please provide the response in Bengali (বাংলা)." : "Please provide the response in English.";

const fallbackHadiths = {
  en: [
    { text: "Kindness is a mark of faith.", source: "Sahih Muslim", book: "Faith", page: "159", line: "4" }
  ],
  bn: [
    { text: "দয়া ঈমানের লক্ষণ।", source: "সহীহ মুসলিম", book: "ঈমান", page: "১৫৯", line: "৪" }
  ]
};

const parseJsonSafe = (text: string, fallback: any) => {
  try {
    const cleanedText = text.replace(/```json|```/g, '').trim();
    return JSON.parse(cleanedText);
  } catch (e) {
    return fallback;
  }
};

export const fetchHadiths = async (lang: Language) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `List 5 authentic Hadiths. ${getLangInstruction(lang)}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              text: { type: Type.STRING },
              source: { type: Type.STRING },
              book: { type: Type.STRING },
              page: { type: Type.STRING },
              line: { type: Type.STRING },
            },
            required: ["text", "source", "book", "page", "line"]
          }
        }
      }
    });
    return parseJsonSafe(response.text || "[]", fallbackHadiths[lang]);
  } catch (error) {
    return fallbackHadiths[lang];
  }
};

export const fetchRules = async (lang: Language) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `List 5 Islamic daily rules. ${getLangInstruction(lang)}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              reference: { type: Type.STRING },
            },
            required: ["title", "description", "reference"]
          }
        }
      }
    });
    return parseJsonSafe(response.text || "[]", []);
  } catch (error) {
    return [];
  }
};

export const fetchPrayerTimes = async (lat: number, lng: number, lang: Language) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Prayer times for lat ${lat}, lng ${lng}. ${getLangInstruction(lang)}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              time: { type: Type.STRING },
            },
            required: ["name", "time"]
          }
        }
      }
    });
    return parseJsonSafe(response.text || "[]", []);
  } catch (error) {
    return [];
  }
};

export const fetchVerseOfDay = async (lang: Language) => {
  const fallback = { text: "The help of Allah is near.", reference: "Al-Baqarah 214" };
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Short inspiring Quranic verse. ${getLangInstruction(lang)}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            text: { type: Type.STRING },
            reference: { type: Type.STRING },
          },
          required: ["text", "reference"]
        }
      }
    });
    return parseJsonSafe(response.text || "{}", fallback);
  } catch (error) {
    return fallback;
  }
};