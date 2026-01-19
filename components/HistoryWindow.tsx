
import React from 'react';
import { HistoryQuest } from '../types';
import { Trophy, Calendar, Zap, CheckCircle2, ChevronLeft } from 'lucide-react';

interface HistoryWindowProps {
  history: HistoryQuest[];
}

const HistoryWindow: React.FC<HistoryWindowProps> = ({ history }) => {
  const sortedHistory = [...history].sort((a, b) => 
    new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
  );

  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-500 space-y-6 text-right">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-cyan-500/20 pb-6">
        <div className="text-center md:text-right">
          <h2 className="text-2xl font-bold system-font text-cyan-400 glow-text uppercase tracking-widest">سجل المهمات المكتملة</h2>
          <p className="text-xs text-slate-500 mt-1 uppercase tracking-tighter">Chronicles of your ascension</p>
        </div>
        <div className="flex items-center gap-3 bg-slate-900 px-6 py-3 rounded-lg border border-cyan-500/30">
          <Trophy size={20} className="text-yellow-500" />
          <div className="text-right">
            <p className="text-[10px] text-slate-500 uppercase tracking-tighter">إجمالي الإنجازات</p>
            <p className="text-lg font-bold system-font text-cyan-100">{history.length}</p>
          </div>
        </div>
      </div>

      {history.length === 0 ? (
        <div className="py-20 text-center space-y-4 opacity-30">
          <CheckCircle2 size={64} className="mx-auto text-slate-700" />
          <p className="text-xl font-bold">لا توجد سجلات حالياً</p>
          <p className="text-sm">أكمل مهمتك الأولى لبدء كتابة تاريخك.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {sortedHistory.map((item, idx) => (
            <div 
              key={`${item.id}-${idx}`}
              className="group system-gradient glow-border p-4 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4 hover:bg-slate-900/40 transition-all animate-in fade-in slide-in-from-bottom-2 duration-300"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <div className="flex items-center gap-4 order-2 md:order-1">
                 <div className="text-right md:text-left">
                   <div className="bg-cyan-900/20 border border-cyan-500/30 px-3 py-1 rounded-md text-xs font-bold text-cyan-400 system-font flex items-center gap-2">
                     <Zap size={12} fill="currentColor" />
                     +{item.xpReward} XP
                   </div>
                 </div>
                 <ChevronLeft className="text-slate-700 hidden md:block" />
              </div>

              <div className="flex-1 space-y-1 text-center md:text-right order-1 md:order-2">
                <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                  {item.title}
                </h3>
                <div className="flex items-center justify-center md:justify-end gap-2 text-slate-500 text-[10px] uppercase font-bold tracking-widest">
                  <span>{new Date(item.completedAt).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                  <Calendar size={12} className="text-cyan-600" />
                </div>
              </div>

              <div className={`p-3 rounded-lg border order-0 md:order-3 ${
                item.type === 'exercise' ? 'bg-orange-500/10 border-orange-500/30 text-orange-400' :
                item.type === 'hydration' ? 'bg-blue-500/10 border-blue-500/30 text-blue-400' :
                'bg-green-500/10 border-green-500/30 text-green-400'
              }`}>
                <CheckCircle2 size={24} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HistoryWindow;
