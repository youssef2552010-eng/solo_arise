
import React, { useEffect, useState } from 'react';
import { Terminal } from 'lucide-react';

interface SystemWindowProps {
  message: string;
}

const SystemWindow: React.FC<SystemWindowProps> = ({ message }) => {
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    setDisplayText('');
    setIsTyping(true);
    let i = 0;
    const interval = setInterval(() => {
      if (i < message.length) {
        setDisplayText((prev) => prev + message.charAt(i));
        i++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, 30);
    return () => clearInterval(interval);
  }, [message]);

  return (
    <div className="animate-in fade-in duration-700 max-w-2xl mx-auto py-12">
      <div className="system-gradient glow-border rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,242,255,0.1)]">
        <div className="bg-cyan-900/30 px-6 py-3 border-b border-cyan-500/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Terminal size={18} className="text-cyan-400" />
            <span className="system-font text-xs font-bold text-cyan-400 tracking-widest uppercase">The System</span>
          </div>
          <div className="flex gap-1.5">
            <div className="w-2 h-2 rounded-full bg-cyan-500/50 animate-pulse"></div>
            <div className="w-2 h-2 rounded-full bg-cyan-500/30"></div>
          </div>
        </div>
        
        <div className="p-10 min-h-[250px] flex flex-col justify-center items-center text-center space-y-6">
          <div className="text-2xl font-bold leading-relaxed text-cyan-100 system-font">
            {displayText}
            {isTyping && <span className="inline-block w-2 h-6 bg-cyan-400 ml-1 animate-pulse"></span>}
          </div>
          
          {!isTyping && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-1000 mt-8">
              <div className="text-[10px] text-cyan-600 font-bold uppercase tracking-[0.5em] mb-4">Verification Completed</div>
              <button 
                onClick={() => window.location.reload()} 
                className="px-8 py-3 bg-cyan-950/50 border border-cyan-500/50 rounded text-cyan-400 hover:bg-cyan-900/50 transition-all text-sm uppercase tracking-widest font-bold"
              >
                Accept Rewards
              </button>
            </div>
          )}
        </div>
        
        <div className="bg-slate-900/50 p-4 border-t border-cyan-900/30 flex justify-center">
          <p className="text-[10px] text-slate-500 font-bold uppercase">Authorized Access Only. Violation will be penalized.</p>
        </div>
      </div>
    </div>
  );
};

export default SystemWindow;
