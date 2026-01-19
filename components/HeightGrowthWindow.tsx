
import React, { useState } from 'react';
import { Quest } from '../types';
import { ArrowUp, Info, Play, Plus, CheckCircle, Flame, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';

interface HeightGrowthWindowProps {
  quests: Quest[];
  onUpdate: (id: string, amount: number) => void;
  onStart: (id: string) => void;
}

const HeightGrowthWindow: React.FC<HeightGrowthWindowProps> = ({ quests, onUpdate, onStart }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleGuide = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="animate-in fade-in slide-in-from-left-4 duration-500 space-y-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-cyan-500/20 pb-6">
        <div className="text-center md:text-right">
          <h2 className="text-2xl font-bold system-font text-cyan-400 glow-text uppercase tracking-widest flex items-center justify-center md:justify-end gap-3">
             مركز نمو الطول <ArrowUp className="animate-bounce" />
          </h2>
          <p className="text-xs text-slate-500 mt-1 uppercase tracking-tighter italic">Optional training for height optimization</p>
        </div>
        <div className="bg-orange-500/10 border border-orange-500/30 px-4 py-2 rounded-lg flex items-center gap-2">
           <Flame size={16} className="text-orange-500" />
           <span className="text-[10px] text-orange-400 font-bold uppercase">هذه التمارين اختيارية</span>
        </div>
      </div>

      <div className="grid gap-4">
        {quests.map((q) => (
          <div key={q.id} className={`system-gradient glow-border p-5 rounded-xl flex flex-col transition-all ${q.completed ? 'opacity-60 grayscale' : 'hover:bg-slate-900/40'}`}>
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-cyan-950/40 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                 <ArrowUp size={32} />
              </div>

              <div className="flex-1 text-center md:text-right space-y-1">
                <div className="flex items-center justify-center md:justify-end gap-3">
                   {q.completed && <CheckCircle size={16} className="text-green-500" />}
                   <h3 className="text-lg font-bold text-slate-100">{q.title}</h3>
                </div>
                <p className="text-sm text-slate-400 max-w-lg md:ml-auto">{q.description}</p>
                
                {q.isStarted && (
                  <div className="mt-3 h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)] transition-all duration-500"
                      style={{ width: `${(q.current / q.target) * 100}%` }}
                    />
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3">
                {!q.isStarted && !q.completed ? (
                  <button 
                    onClick={() => onStart(q.id)}
                    className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold uppercase rounded-lg transition-all"
                  >
                    بدء التدريب
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-cyan-500">{q.current}/{q.target}</span>
                    <button 
                      disabled={q.completed}
                      onClick={() => onUpdate(q.id, q.type === 'height' ? 10 : 1)}
                      className="p-2 bg-cyan-900/30 text-cyan-400 border border-cyan-500/20 rounded-md hover:bg-cyan-900/50 disabled:opacity-30"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Guide Section */}
            {q.guide && (
              <div className="mt-4 border-t border-cyan-500/10 pt-4">
                <button 
                  onClick={() => toggleGuide(q.id)}
                  className="flex items-center gap-2 text-[10px] font-bold text-cyan-500/70 hover:text-cyan-400 uppercase tracking-widest transition-colors mr-auto md:mr-0"
                >
                  <BookOpen size={14} />
                  <span>كيفية القيام بالتمرين</span>
                  {expandedId === q.id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                
                {expandedId === q.id && (
                  <div className="mt-3 bg-slate-950/50 p-4 rounded-lg border border-cyan-500/10 text-right animate-in slide-in-from-top-2 duration-300">
                    <p className="text-xs text-slate-300 leading-relaxed font-medium">
                      {q.guide}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="p-4 bg-slate-900/80 border border-cyan-500/10 rounded-xl flex items-start gap-4 text-right">
        <div className="space-y-1 flex-1">
          <p className="text-cyan-400 text-[10px] font-bold uppercase tracking-widest">معلومة النظام</p>
          <p className="text-slate-500 text-[11px] leading-relaxed">
            التمارين الاختيارية تمنحك نقاط خبرة (XP) إضافية ولكنها لا تساهم في "مكافأة الإنجاز اليومي الكامل". الاستمرارية هي مفتاح كسر حدودك الجينية.
          </p>
        </div>
        <Info className="text-cyan-600 shrink-0 mt-1" size={16} />
      </div>
    </div>
  );
};

export default HeightGrowthWindow;
