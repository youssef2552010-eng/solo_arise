
export interface Stats {
  strength: number;
  agility: number;
  vitality: number;
  intelligence: number;
  sense: number;
}

export interface Skill {
  name: string;
  description: string;
  level: number;
  icon: string;
}

export interface HistoryQuest {
  id: string;
  title: string;
  xpReward: number;
  completedAt: string;
  type: string;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  guide?: string;
  target: number;
  current: number;
  type: 'exercise' | 'hydration' | 'diet' | 'habit' | 'height' | 'custom';
  completed: boolean;
  isStarted: boolean;
  xpReward: number;
  expiresAt?: number;
}

export interface User {
  id: string; // المعرف الفريد (الإيميل أو اسم مستخدم فريد)
  username: string; // اسم العرض في اللعبة
  email?: string;
  password?: string;
  isGoogleUser?: boolean;
  picture?: string;
  age: number;
  height: number;
  weight: number;
  level: number;
  xp: number;
  maxXp: number;
  stats: Stats;
  statPoints: number;
  rank: string;
  dailyQuests: Quest[];
  heightQuests: Quest[]; 
  customQuests: Quest[]; // المهمات التي يضيفها اللاعب بنفسه
  questHistory: HistoryQuest[];
  skills: Skill[];
  lastLogin: string;
  lastResetDate?: string; 
  dailyStreak: number;
  lastStreakDate?: string;
}

export enum AppScreen {
  LOGIN = 'LOGIN',
  SETUP = 'SETUP',
  STATUS = 'STATUS',
  QUESTS = 'QUESTS',
  HEIGHT_GROWTH = 'HEIGHT_GROWTH',
  CUSTOM_QUESTS = 'CUSTOM_QUESTS', // شاشة المهمات الخاصة
  HISTORY = 'HISTORY',
  SYSTEM_MESSAGES = 'SYSTEM_MESSAGES'
}
