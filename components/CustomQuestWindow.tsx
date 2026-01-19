
import React, { useState } from 'react';
import { Quest } from '../types';
import { Plus, Trash2, CheckCircle, Sparkles, Target, Info, Award } from 'lucide-react';

interface CustomQuestWindowProps {
  quests: Quest[];
  onAdd: (title: string, description: string, target: number) => void;
  onUpdate: (id: string, amount: number) => void;
  onDelete: (id: string) => void;
}

const CustomQuestWindow: React.FC<CustomQuestWindowProps> = ({ quests, onAdd, onUpdate, onDelete }) => {
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newTarget, setNewTarget] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTitle.trim()) {
      onAdd(newTitle.trim(), newDesc.trim(), newTarget);
      setNewTitle('');
      setNewDesc('');
      setNewTarget(1);
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
      <div className="text-right">
        <h2 className="text-2xl font-bold system-font text-cyan-400 glow-text uppercase tracking-widest flex items-center justify-end gap-3">
           مهمات التطوير الذاتي <Sparkles className="text-yellow-500 animate-pulse" />
        </h2>
        <p className="text-xs text-slate-500 mt-1 uppercase tracking-tighter italic">Create your own destiny and acquire legendary skills</p>
      </div>

      {/* Add Quest Form */}
      <form onSubmit={handleSubmit} className="system-gradient glow-border p-6 rounded-2xl space-y-4 border-cyan-500/20">
        <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-widest text-right mb-4 border-b border-cyan-500/10 pb-2">صياغة مهمة جديدة</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2 text-right">
            <label className="text-[10px] text-slate-500 uppercase font-bold">عنوان المهمة</label>
            <input 
              type="text" 
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full bg-slate-900 border border-cyan-500/20 rounded-lg p-3 text-cyan-100 focus:outline-none focus:border-cyan-500 transition-all text-right"
              placeholder="مثال: تعلم لغة جديدة..."
              required
            />
          </div>
          <div className="space-y-2 text-right">
            <label className="text-[10px] text-slate-500 uppercase font-bold">الهدف العددي (مرات/ساعات)</label>
            <input 
              type="number" 
              min="1"
              value={newTarget}
              onChange={(e) => setNewTarget(parseInt(e.target.value) || 1)}
              className="w-full bg-slate-900 border border-cyan-500/20 rounded-lg p-3 text-cyan-100 focus:outline-none focus:border-cyan-500 transition-all text-right"
              required
            />
          </div>
        </div>
        
        <div className="space-y-2 text-right">
          <label className="text-[10px] text-slate-500 uppercase font-bold">وصف المهمة</label>
          <textarea 
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            className="w-full bg-slate-900 border border-cyan-500/20 rounded-lg p-3 text-cyan-100 focus:outline-none focus:border-cyan-500 transition-all text-right h-20 resize-none"
            placeholder="اكتب تفاصيل ما تريد تحقيقه..."
          />
        </div>

        <button 
          type="submit"
          className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-900/20"
        >
          <Plus size={18} />
          تسجيل المهمة في النظام
        </button>
      </form>

      {/* List of Custom Quests */}
      <div className="grid gap-4">
        {quests.length === 0 ? (
          <div className="py-12 text-center opacity-30 bg-slate-900/50 rounded-2xl border border-dashed border-slate-700">
            <Award size={48} className="mx-auto mb-4" />
            <p className="text-sm font-bold">لم تضف أي مهمات خاصة بعد</p>
            <p className="text-[10px] uppercase mt-1">المهمات الخاصة هي طريقك للحصول على مهارات فريدة</p>
          </div>
        ) : (
          quests.map((q) => (
            <div key={q.id} className={`system-gradient glow-border p-5 rounded-xl transition-all relative overflow-hidden ${q.completed ? 'opacity-50 grayscale' : 'hover:bg-slate-900/60'}`}>
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="w-14 h-14 rounded-full bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center text-yellow-500 shrink-0 shadow-[0_0_15px_rgba(234,179,8,0.1)]">
                   <Target size={28} />
                </div>

                <div className="flex-1 text-center md:text-right space-y-1">
                  <div className="flex items-center justify-center md:justify-end gap-3">
                     {q.completed && <CheckCircle size={18} className="text-green-500" />}
                     <h3 className="text-lg font-bold text-slate-100">{q.title}</h3>
                  </div>
                  <p className="text-xs text-slate-400 max-w-lg md:ml-auto">{q.description || 'لا يوجد وصف لهذه المهمة'}</p>
                  
                  <div className="mt-4 h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-700 ${q.completed ? 'bg-green-500' : 'bg-cyan-500'} shadow-[0_0_10px_rgba(6,182,212,0.3)]`}
                      style={{ width: `${(q.current / q.target) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between mt-1 text-[10px] font-bold text-slate-500 uppercase">
                    <span>{q.current} / {q.target}</span>
                    <span>التقدم</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {!q.completed && (
                    <button 
                      onClick={() => onUpdate(q.id, 1)}
                      className="px-6 py-2 bg-cyan-600/20 hover:bg-cyan-600/40 text-cyan-400 border border-cyan-500/30 rounded-lg transition-all text-xs font-bold uppercase"
                    >
                      تحديث التقدم
                    </button>
                  )}
                  <button 
                    onClick={() => onDelete(q.id)}
                    className="p-2.5 text-slate-600 hover:text-red-500 transition-colors"
                    title="حذف المهمة"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="p-4 bg-yellow-950/10 border border-yellow-500/20 rounded-xl flex items-start gap-4 text-right">
        <div className="space-y-1 flex-1">
          <p className="text-yellow-500 text-[10px] font-bold uppercase tracking-widest">تحذير المهارة</p>
          <p className="text-slate-500 text-[11px] leading-relaxed">
            عند إكمال أي مهمة من "مهمات التطوير"، سيقوم النظام تلقائياً بمنحك "مهارة جديدة" تعكس طبيعة إنجازك. المهارات تعزز من رتبتك كلاعب وتفتح لك آفاقاً جديدة.
          </p>
        </div>
        <Info className="text-yellow-600 shrink-0 mt-1" size={16} />
      </div>
    </div>
  );
};

export default CustomQuestWindow;
