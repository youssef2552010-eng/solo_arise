
import React, { useState, useEffect } from 'react';
import { User, Stats } from '../types';
import { Shield, Sword, Zap, Brain, Eye, Plus, Ruler, Weight, Flame } from 'lucide-react';

interface StatRowProps { 
  label: string; 
  value: number; 
  icon: React.ReactNode; 
  canUpgrade: boolean; 
  onUpgrade: () => void 
}

const StatRow: React.FC<StatRowProps> = ({ label, value, icon, canUpgrade, onUpgrade }) => {
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    setIsUpdating(true);
    const timer = setTimeout(() => setIsUpdating(false), 300);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <div className={`flex items-center justify-between p-3.5 rounded-lg border transition-all duration-300 ${
      isUpdating 
        ? 'bg-cyan-500/20 border-cyan-400 scale-[1.02] shadow-[0_0_15px_rgba(34,211,238,0.3)]' 
        : 'bg-slate-900/50 border-cyan-900/30 hover:border-cyan-500/30'
    } group`}>
      <div className="flex items-center gap-3">
        <div className={`p-2.5 rounded-md transition-all duration-300 ${isUpdating ? 'bg-cyan-400 text-slate-950 scale-110' : 'bg-cyan-900/30 text-cyan-400 group-hover:scale-110'}`}>
          {icon}
        </div>
        <div>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest text-right">{label}</p>
          <p className={`text-lg font-bold system-font transition-colors duration-300 ${isUpdating ? 'text-cyan-400' : 'text-cyan-100'}`}>{value}</p>
        </div>
      </div>
      {canUpgrade && (
        <button 
          onClick={onUpgrade}
          className="w-8 h-8 rounded-full bg-cyan-600 flex items-center justify-center text-white hover:bg-cyan-500 active:scale-90 transition-all shadow-lg shadow-cyan-900/50"
        >
          <Plus size={16} />
        </button>
      )}
    </div>
  );
}

interface StatusWindowProps {
  user: User;
  onAllocate: (statName: keyof Stats) => void;
}

const StatusWindow: React.FC<StatusWindowProps> = ({ user, onAllocate }) => {
  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500 space-y-6">
      {/* Level Header */}
      <div className="system-gradient glow-border rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none select-none">
          <h2 className="system-font text-9xl font-black">PLAYER</h2>
        </div>
        
        <div className="flex flex-col items-center md:items-end z-10 text-center md:text-right">
          <h2 className="text-4xl font-bold system-font text-cyan-400 glow-text mb-2 tracking-tighter">LV. {user.level}</h2>
          <div className="flex items-center gap-2 mb-1 justify-center md:justify-end">
            <p className="text-xl text-slate-300 font-bold uppercase tracking-[0.2em]">{user.username}</p>
            {user.dailyStreak > 0 && (
              <div className="flex items-center gap-1 bg-orange-500/20 text-orange-400 px-2 py-0.5 rounded-md border border-orange-500/30 animate-pulse">
                <Flame size={14} fill="currentColor" />
                <span className="text-xs font-black system-font">{user.dailyStreak}</span>
              </div>
            )}
          </div>
          <div className="mt-4 flex flex-wrap justify-center md:justify-end gap-4">
            <span className="px-3 py-1 bg-cyan-900/40 border border-cyan-500/30 rounded text-xs text-cyan-300 font-bold">رتبة: {user.rank}</span>
            <span className="px-3 py-1 bg-purple-900/40 border border-purple-500/30 rounded text-xs text-purple-300 font-bold">الفئة: لاعب</span>
          </div>
        </div>

        <div className="w-full md:w-72 space-y-3 z-10 bg-slate-900/40 p-5 rounded-xl border border-white/5">
          <div className="flex justify-between items-center text-[11px] font-bold text-cyan-400 uppercase tracking-widest">
            <span>{user.xp} / {user.maxXp}</span>
            <span>الخبرة (XP)</span>
          </div>
          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden border border-cyan-900/50 relative">
            <div 
              className="h-full bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.6)] transition-all duration-700 ease-out relative"
              style={{ width: `${(user.xp / user.maxXp) * 100}%` }}
            >
              <div className="absolute top-0 right-0 bottom-0 w-2 bg-white/40 blur-sm animate-pulse"></div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-4 text-[10px] text-center uppercase text-slate-400">
            <div className="flex flex-col gap-1 border-r border-slate-800">
              <span className="text-cyan-500 font-bold">{user.age}</span>
              <span>السن</span>
            </div>
            <div className="flex flex-col gap-1 border-r border-slate-800">
              <span className="text-cyan-500 font-bold">{user.height}cm</span>
              <span>الطول</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-cyan-500 font-bold">{user.weight}kg</span>
              <span>الوزن</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats and Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="system-gradient glow-border rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-cyan-400 system-font uppercase tracking-widest border-b border-cyan-500/20 pb-2 flex-1 text-right">إحصائيات القدرة</h3>
            {user.statPoints > 0 && (
              <span className="mr-4 text-[10px] bg-yellow-500/20 text-yellow-400 border border-yellow-500/40 px-3 py-1 rounded-full animate-pulse font-bold">
                نقاط متاحة: {user.statPoints}
              </span>
            )}
          </div>
          
          <div className="grid grid-cols-1 gap-3">
            <StatRow label="القوة (STR)" value={user.stats.strength} icon={<Sword size={20} />} canUpgrade={user.statPoints > 0} onUpgrade={() => onAllocate('strength')} />
            <StatRow label="السرعة (AGI)" value={user.stats.agility} icon={<Zap size={20} />} canUpgrade={user.statPoints > 0} onUpgrade={() => onAllocate('agility')} />
            <StatRow label="الحيوية (VIT)" value={user.stats.vitality} icon={<Shield size={20} />} canUpgrade={user.statPoints > 0} onUpgrade={() => onAllocate('vitality')} />
            <StatRow label="الذكاء (INT)" value={user.stats.intelligence} icon={<Brain size={20} />} canUpgrade={user.statPoints > 0} onUpgrade={() => onAllocate('intelligence')} />
            <StatRow label="الإدراك (SEN)" value={user.stats.sense} icon={<Eye size={20} />} canUpgrade={user.statPoints > 0} onUpgrade={() => onAllocate('sense')} />
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="system-gradient glow-border rounded-xl p-6 flex-1">
            <h3 className="text-lg font-bold text-cyan-400 system-font uppercase mb-4 border-b border-cyan-500/20 pb-2 text-right">المهارات المكتسبة</h3>
            <div className="space-y-3">
              {user.skills.length === 0 ? (
                <div className="text-center py-8 opacity-30">
                  <p className="text-sm italic">لا توجد مهارات نشطة حالياً</p>
                  <p className="text-[10px] uppercase mt-1">ارتقِ بمستواك لاكتساب قدرات خاصة</p>
                </div>
              ) : (
                user.skills.map((skill, idx) => (
                  <div key={idx} className="p-3.5 bg-slate-900/80 rounded border border-cyan-500/20 flex items-center justify-end gap-4 animate-in fade-in slide-in-from-right-2">
                    <div className="text-right">
                      <p className="text-sm font-bold text-cyan-400">{skill.name} (مستوى {skill.level})</p>
                      <p className="text-[10px] text-slate-500 italic mt-0.5">{skill.description}</p>
                    </div>
                    <div className="text-2xl">{skill.icon}</div>
                  </div>
                ))
              )}
            </div>
          </div>
          
          <div className="system-gradient glow-border rounded-xl p-6 h-32 flex flex-col justify-center items-center relative overflow-hidden text-right">
            <div className="absolute inset-0 bg-cyan-500/5 animate-pulse"></div>
            <p className="text-slate-500 uppercase tracking-tighter text-xs mb-2 z-10">إجمالي نقاط الحالة</p>
            <p className="text-3xl font-bold system-font text-cyan-100 z-10">
              {(Object.values(user.stats) as number[]).reduce((a: number, b: number) => a + b, 0)}
            </p>
            {user.dailyStreak > 1 && (
              <p className="text-[9px] text-orange-500 font-bold uppercase mt-1 z-10 tracking-widest">مكافأة السلسلة نشطة!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatusWindow;
