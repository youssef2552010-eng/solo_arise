
import React, { useState, useEffect } from 'react';
import { Quest } from '../types';
import { CheckCircle, Droplets, Dumbbell, Apple, Play, Plus, Minus, Info, Target, Check, Clock, Star } from 'lucide-react';

interface QuestWindowProps {
  quests: Quest[];
  onUpdate: (id: string, amount: number) => void;
  onStart: (id: string) => void;
}

const QuestTimer: React.FC<{ expiresAt?: number; completed: boolean }> = ({ expiresAt, completed }) => {
  const [timeLeft, setTimeLeft] = useState<string>('');
  const [isLow, setIsLow] = useState(false);

  useEffect(() => {
    if (!expiresAt || completed) return;

    const updateTimer = () => {
      const now = Date.now();
      const diff = expiresAt - now;

      if (diff <= 0) {
        setTimeLeft('انتهى الوقت');
        setIsLow(true);
        return;
      }

      const minutes = Math.floor(diff / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);
      
      if (minutes < 5) setIsLow(true);
      
      setTimeLeft(`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [expiresAt, completed]);

  if (!expiresAt || completed) return null;

  return (
    <div className={`flex items-center gap-1.5 px-3 py-1 rounded bg-slate-900 border ${isLow ? 'border-red-500/50 text-red-400 animate-pulse' : 'border-cyan-500/30 text-cyan-400'} font-bold system-font text-[10px]`}>
      <Clock size={12} />
      <span>{timeLeft}</span>
    </div>
  );
};

const QuestWindow: React.FC<QuestWindowProps> = ({ quests, onUpdate, onStart }) => {
  const allCompleted = quests.every(q => q.completed);

  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-500 space-y-6">
      <div className="flex items-center justify-between">
        <div className="text-right">
          <h2 className="text-2xl font-bold system-font text-cyan-400 glow-text uppercase tracking-widest">المهمات اليومية</h2>
          <p className="text-xs text-slate-500 mt-1 uppercase tracking-tighter">Daily Quests for Personal Growth</p>
        </div>
        {allCompleted ? (
           <div className="flex items-center gap-2 bg-yellow-500/20 text-yellow-400 border border-yellow-500/40 px-4 py-2 rounded-lg animate-pulse">
             <Star size={16} fill="currentColor" />
             <span className="text-xs font-bold uppercase tracking-widest">جميع المهمات مكتملة!</span>
           </div>
        ) : (
          <div className="text-[10px] md:text-xs text-cyan-400 font-bold uppercase bg-slate-900 px-4 py-2 rounded-lg border border-cyan-500/30 shadow-[0_0_10px_rgba(6,182,212,0.1)]">
            الوقت المتبقي لليوم: 14:22:01
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {quests.map((quest) => (
          <div 
            key={quest.id} 
            className={`system-gradient glow-border rounded-xl p-5 transition-all duration-500 flex flex-col md:flex-row md:items-center gap-6 relative overflow-hidden ${
              quest.completed ? 'opacity-60 bg-slate-900/40 grayscale' : 
              !quest.isStarted ? 'border-dashed border-slate-700/50 hover:border-cyan-500/30' : 'hover:bg-slate-900/40 animate-in fade-in zoom-in'
            }`}
          >
            {/* Background Icon */}
            <div className="absolute -right-4 -bottom-4 opacity-[0.03] pointer-events-none">
              {quest.type === 'exercise' ? <Dumbbell size={120} /> : <Droplets size={120} />}
            </div>

            {/* Reward Badge & Timer */}
            <div className="absolute top-2 right-2 flex items-center gap-2">
              <QuestTimer expiresAt={quest.expiresAt} completed={quest.completed} />
              <div className="flex items-center gap-1 bg-cyan-950/40 border border-cyan-500/20 px-2 py-0.5 rounded text-[10px] font-bold text-cyan-400 uppercase">
                <span>{quest.xpReward}</span>
                <span className="text-[8px] opacity-70">XP</span>
              </div>
            </div>

            <div className={`p-4 rounded-xl flex items-center justify-center shrink-0 shadow-inner transition-transform duration-300 ${
              quest.type === 'exercise' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' :
              quest.type === 'hydration' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
              'bg-green-500/10 text-green-400 border border-green-500/20'
            } ${quest.isStarted && !quest.completed ? 'scale-110' : 'scale-100'}`}>
              {quest.type === 'exercise' ? <Dumbbell size={28} /> :
               quest.type === 'hydration' ? <Droplets size={28} /> :
               <Apple size={28} />}
            </div>

            <div className="flex-1 space-y-2 z-10 text-right">
              <div className="flex items-center justify-end gap-3">
                {quest.completed && <CheckCircle size={18} className="text-green-500 animate-in zoom-in" />}
                <h3 className="text-lg font-bold text-cyan-100 tracking-tight">{quest.title}</h3>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed max-w-md ml-auto">{quest.description}</p>
              
              {quest.isStarted && (
                <div className="space-y-1.5 pt-2 animate-in slide-in-from-top-2">
                  <div className="flex justify-between text-[10px] font-bold text-cyan-500/80 uppercase tracking-tighter">
                    <span>{quest.current} / {quest.target}</span>
                    <span className="flex items-center gap-1">التقدم الحالي <Target size={10} /></span>
                  </div>
                  <div className="h-2.5 w-full bg-slate-800/50 rounded-full overflow-hidden border border-white/5 shadow-inner">
                    <div 
                      className={`h-full transition-all duration-700 ease-out relative ${quest.completed ? 'bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.4)]' : 'bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.4)]'}`}
                      style={{ width: `${(quest.current / quest.target) * 100}%` }}
                    >
                      <div className="absolute top-0 bottom-0 right-0 w-8 bg-white/20 skew-x-[-20deg] animate-pulse"></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 z-10">
              {!quest.isStarted && !quest.completed ? (
                <button 
                  onClick={() => onStart(quest.id)}
                  className="w-full md:w-auto flex items-center justify-center gap-2 px-10 py-3 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold transition-all shadow-lg shadow-cyan-900/50 active:scale-95 group"
                >
                  <Play size={18} fill="currentColor" className="group-hover:scale-110 transition-transform" />
                  <span className="uppercase tracking-widest text-sm font-bold">بدء المهمة</span>
                </button>
              ) : (
                <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2 w-full md:w-auto">
                  {!quest.completed && (
                    <button 
                      onClick={() => onUpdate(quest.id, quest.target - quest.current)}
                      className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-green-600/20 text-green-400 border border-green-500/40 font-bold hover:bg-green-600/40 transition-all shadow-lg shadow-green-950/20 active:scale-95"
                    >
                      <Check size={18} />
                      <span className="text-sm font-bold">إتمام</span>
                    </button>
                  )}
                  
                  <div className="flex items-center gap-2">
                    <button 
                      disabled={quest.completed || quest.current <= 0}
                      onClick={() => onUpdate(quest.id, -10)}
                      className="p-2.5 rounded-lg bg-slate-800 text-slate-400 hover:text-red-400 hover:bg-slate-700 disabled:opacity-20 transition-all border border-slate-700/50"
                    >
                      <Minus size={20} />
                    </button>
                    <button 
                      disabled={quest.completed}
                      onClick={() => onUpdate(quest.id, 10)}
                      className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-8 py-2.5 rounded-lg font-bold transition-all active:scale-95 disabled:opacity-30 ${
                        quest.completed ? 'bg-green-600/10 text-green-500 border border-green-500/30' : 'bg-cyan-600/10 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-600/30'
                      }`}
                    >
                      <Plus size={20} />
                      <span className="text-sm font-bold">{quest.completed ? 'مكتمل' : 'إضافة'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="p-6 bg-red-950/10 border border-red-500/20 rounded-xl flex items-start gap-4 text-right transition-colors duration-500 hover:bg-red-950/20">
        <div className="space-y-1 flex-1">
          <p className="text-red-400 text-xs font-bold uppercase tracking-[0.2em]">بروتوكول العقوبة</p>
          <p className="text-slate-400 text-[11px] leading-relaxed">
            بمجرد بدء المهمة، لديك 60 دقيقة فقط لإكمالها. الفشل في الإنجاز سيؤدي إلى فقدان نقاط الخبرة وتفعيل مهمة العقوبة. النظام يراقب كل ثانية.
          </p>
        </div>
        <Info className="text-red-500 shrink-0 mt-1 animate-pulse" size={20} />
      </div>
    </div>
  );
};

export default QuestWindow;
