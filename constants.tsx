
import React from 'react';
import { User, Scroll, MessageSquare, History, ArrowUpCircle, Sparkles } from 'lucide-react';
import { Quest, AppScreen } from './types';

export const INITIAL_STATS = {
  strength: 10,
  agility: 10,
  vitality: 10,
  intelligence: 10,
  sense: 10,
};

export const DEFAULT_DAILY_QUESTS: Quest[] = [
  { id: '1', title: 'تمارين الضغط (Push-ups)', description: 'تقوية عضلات الصدر والذراعين', target: 100, current: 0, type: 'exercise', completed: false, isStarted: false, xpReward: 500 },
  { id: '2', title: 'تمارين القرفصاء (Squats)', description: 'بناء قوة الانفجار في الأرجل', target: 100, current: 0, type: 'exercise', completed: false, isStarted: false, xpReward: 500 },
  { id: '3', title: 'تمارين البطن (Sit-ups)', description: 'تقوية العضلات المركزية (Core)', target: 100, current: 0, type: 'exercise', completed: false, isStarted: false, xpReward: 500 },
  { id: '8', title: 'ترطيب الجسم (Water)', description: 'اشرب الماء لتطهير النظام (مل)', target: 3000, current: 0, type: 'hydration', completed: false, isStarted: false, xpReward: 200 },
];

export const HEIGHT_EXERCISES: Quest[] = [
  { 
    id: 'h1', 
    title: 'التدلي من العارضة (Hanging)', 
    description: 'يساعد على فك ضغط العمود الفقري وإطالة الغضاريف.', 
    guide: 'امسك عارضة مرتفعة بكلتا يديك، اترك جسمك يتدلى بحرية مع إرخاء عضلات الظهر تماماً. تنفس بعمق واترك الجاذبية تمدد فقراتك. استمر لمدة 30-60 ثانية في كل مرة.',
    target: 180, 
    current: 0, 
    type: 'height', 
    completed: false, 
    isStarted: false, 
    xpReward: 300 
  },
  { 
    id: 'h2', 
    title: 'تمدد الكوبرا (Cobra Stretch)', 
    description: 'تمارين إطالة للعمود الفقري تزيد من مرونة الظهر.', 
    guide: 'استلقِ على بطنك، ضع يديك تحت كتفيك، ثم ادفع بجذعك للأعلى مع إبقاء الوركين ملامسين للأرض. انظر للسقف واشعر بالتمدد في عضلات البطن والظهر السفلي. اثبت لمدة 20 ثانية.',
    target: 10, 
    current: 0, 
    type: 'height', 
    completed: false, 
    isStarted: false, 
    xpReward: 250 
  },
  { 
    id: 'h3', 
    title: 'تمدد القطة (Cat-Cow)', 
    description: 'تمدد رائع للفقرات العنقية والظهرية.', 
    guide: 'ارتكز على يديك وركبتيك. عند الشهيق، ارفع رأسك وصدرك للسماء مع تقويس ظهرك للأسفل (وضعية البقرة). عند الزفير، اسحب سرتك للداخل وقوس ظهرك للأعلى مع خفض رأسك (وضعية القطة). كرر ببطء.',
    target: 15, 
    current: 0, 
    type: 'height', 
    completed: false, 
    isStarted: false, 
    xpReward: 200 
  },
];

export const NAV_ITEMS = [
  { id: AppScreen.STATUS, label: 'الحالة', icon: <User size={20} /> },
  { id: AppScreen.QUESTS, label: 'المهمات', icon: <Scroll size={20} /> },
  { id: AppScreen.HEIGHT_GROWTH, label: 'تمارين الطول', icon: <ArrowUpCircle size={20} /> },
  { id: AppScreen.CUSTOM_QUESTS, label: 'مهمات التطوير', icon: <Sparkles size={20} /> },
  { id: AppScreen.HISTORY, label: 'السجل', icon: <History size={20} /> },
  { id: AppScreen.SYSTEM_MESSAGES, label: 'النظام', icon: <MessageSquare size={20} /> },
];
