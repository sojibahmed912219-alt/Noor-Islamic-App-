
export enum AppSection {
  TASBIH = 'TASBIH',
  HADITH = 'HADITH',
  RULES = 'RULES',
  CALENDAR = 'CALENDAR'
}

export type Language = 'en' | 'bn';

export interface HadithItem {
  text: string;
  source: string;
  book: string;
  page: string;
  line: string;
}

export interface RuleItem {
  title: string;
  description: string;
  reference: string;
}

export interface IslamicEvent {
  day: number;
  title: string;
  type: 'major' | 'minor';
}

export interface NotificationPreferences {
  prayerTimes: boolean;
  eventReminders: boolean;
  verseOfDay: boolean;
}

export interface PrayerTime {
  name: string;
  time: string;
}
