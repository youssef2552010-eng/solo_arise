
import React, { useEffect, useState } from 'react';

interface LevelUpOverlayProps {
  show: boolean;
  onClose: () => void;
  newLevel: number;
}

const LevelUpOverlay: React.FC<LevelUpOverlayProps> = ({ show, onClose, newLevel }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (show) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
        setTimeout(onClose, 500);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show && !visible) return null;

  return (
    <div className={`fixed inset-0 z-[110] flex items-center justify-center pointer-events-none transition-opacity duration-700 ${visible ? 'opacity-100' : 'opacity-0'}`}>
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"></div>
      
      <div className="relative flex flex-col items-center">
        {/* Violent Glow Effect */}
        <div className="absolute inset-0 w-full h-full bg-blue-500/30 blur-[120px] animate-pulse"></div>
        
        {/* Level Up Banner */}
        <div className="relative py-6 px-16 border-y-4 border-blue-400/70 bg-slate-900/90 skew-x-[-15deg] shadow-[0_0_50px_rgba(59,130,246,0.5)] animate-in zoom-in duration-500">
          <div className="skew-x-[15deg] text-center">
            <h2 className="system-font text-6xl md:text-8xl font-black italic tracking-tighter text-blue-400 glow-text drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)]">
              LEVEL UP
            </h2>
          </div>
        </div>

        {/* New Level Display */}
        <div className="mt-12 flex flex-col items-center animate-in slide-in-from-bottom-8 delay-500 duration-700">
          <div className="flex items-center gap-4 text-slate-100 system-font font-black italic">
             <span className="text-2xl opacity-50">LV.</span>
             <span className="text-6xl text-cyan-400 glow-text">{newLevel}</span>
          </div>
          
          <div className="mt-6 bg-blue-900/40 border border-blue-500/30 px-8 py-3 rounded-md shadow-[0_0_20px_rgba(59,130,246,0.2)]">
            <p className="text-blue-100 font-bold tracking-[0.3em] uppercase text-sm">
              Stats have been increased
            </p>
          </div>
          
          <p className="text-blue-500/60 system-font text-[10px] mt-8 tracking-[0.5em] uppercase animate-pulse">
            The system recognizes your growth
          </p>
        </div>
      </div>

      {/* Speed lines effect */}
      <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <div 
            key={i}
            className="absolute bg-white w-1 h-32"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              transform: `rotate(${Math.random() * 360}deg)`,
              opacity: Math.random(),
              animation: `pulse ${1 + Math.random()}s infinite`
            }}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default LevelUpOverlay;
