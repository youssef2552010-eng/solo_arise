
import React, { useEffect, useState } from 'react';

interface VictoryOverlayProps {
  show: boolean;
  onClose: () => void;
  xpEarned: number;
}

const VictoryOverlay: React.FC<VictoryOverlayProps> = ({ show, onClose, xpEarned }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (show) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
        setTimeout(onClose, 500);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show && !visible) return null;

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center pointer-events-none transition-opacity duration-500 ${visible ? 'opacity-100' : 'opacity-0'}`}>
      <div className="absolute inset-0 bg-cyan-950/40 backdrop-blur-sm"></div>
      
      <div className="relative flex flex-col items-center">
        {/* Animated Background Glow */}
        <div className="absolute inset-0 w-full h-full bg-cyan-400/20 blur-[100px] animate-pulse"></div>
        
        {/* Main Banner */}
        <div className="relative py-4 px-20 border-y-2 border-cyan-400/50 bg-slate-950/80 skew-x-[-20deg] animate-in zoom-in duration-300">
          <h2 className="system-font text-5xl md:text-7xl font-black italic tracking-tighter text-cyan-400 glow-text skew-x-[20deg]">
            QUEST CLEARED
          </h2>
        </div>

        {/* Subtitle */}
        <div className="mt-8 flex flex-col items-center animate-in slide-in-from-bottom-4 delay-300 duration-500">
          <div className="bg-cyan-900/40 border border-cyan-500/30 px-6 py-2 rounded-full">
            <span className="text-cyan-100 system-font font-bold tracking-widest text-lg">
              +{xpEarned} XP ACQUIRED
            </span>
          </div>
          <p className="text-cyan-500/60 system-font text-xs mt-4 tracking-[0.4em] uppercase">The System is evolving with you</p>
        </div>
      </div>

      {/* Side Decorative Lines */}
      <div className="absolute top-1/2 left-0 w-1/4 h-[1px] bg-gradient-to-r from-transparent to-cyan-400/50"></div>
      <div className="absolute top-1/2 right-0 w-1/4 h-[1px] bg-gradient-to-l from-transparent to-cyan-400/50"></div>
    </div>
  );
};

export default VictoryOverlay;
