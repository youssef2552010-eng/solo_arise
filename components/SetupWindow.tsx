
import React, { useState } from 'react';
import { Activity, Ruler, Weight } from 'lucide-react';

interface SetupWindowProps {
  onComplete: (data: { age: number; height: number; weight: number }) => void;
}

const SetupWindow: React.FC<SetupWindowProps> = ({ onComplete }) => {
  const [age, setAge] = useState<number>(20);
  const [height, setHeight] = useState<number>(175);
  const [weight, setWeight] = useState<number>(70);

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
      <div className="w-full max-w-lg space-y-8 animate-in fade-in zoom-in duration-700">
        <div className="text-center space-y-3">
          <h2 className="system-font text-3xl font-bold text-cyan-400 glow-text uppercase tracking-widest">فحص الحالة البيولوجية</h2>
          <p className="text-slate-500 text-sm">يقوم النظام الآن بجمع بياناتك الأساسية لتحديد مستوى القوة المناسب.</p>
        </div>

        <div className="system-gradient glow-border p-8 rounded-2xl space-y-8">
          <div className="space-y-6">
            <div className="space-y-4">
              <label className="flex items-center gap-3 text-sm font-bold text-cyan-300 uppercase">
                <Activity size={18} /> السن
              </label>
              <input 
                type="range" min="10" max="100" value={age} 
                onChange={(e) => setAge(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
              <div className="text-right system-font text-xl text-cyan-100">{age} سنة</div>
            </div>

            <div className="space-y-4">
              <label className="flex items-center gap-3 text-sm font-bold text-cyan-300 uppercase">
                <Ruler size={18} /> الطول (سم)
              </label>
              <input 
                type="range" min="100" max="250" value={height} 
                onChange={(e) => setHeight(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
              <div className="text-right system-font text-xl text-cyan-100">{height} سم</div>
            </div>

            <div className="space-y-4">
              <label className="flex items-center gap-3 text-sm font-bold text-cyan-300 uppercase">
                <Weight size={18} /> الوزن (كجم)
              </label>
              <input 
                type="range" min="30" max="200" value={weight} 
                onChange={(e) => setWeight(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
              <div className="text-right system-font text-xl text-cyan-100">{weight} كجم</div>
            </div>
          </div>

          <button 
            onClick={() => onComplete({ age, height, weight })}
            className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-4 rounded-lg transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] active:scale-95"
          >
            بدء تفعيل النظام
          </button>
        </div>
      </div>
    </div>
  );
};

export default SetupWindow;
