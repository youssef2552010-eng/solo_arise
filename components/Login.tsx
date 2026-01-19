
import React, { useState, useEffect } from 'react';

interface LoginProps {
  onLogin: (displayName: string, id: string, isGoogle: boolean, picture?: string, password?: string) => void;
}

function parseJwt(token: string) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');

  useEffect(() => {
    const initializeGoogle = () => {
      // @ts-ignore
      if (typeof google !== 'undefined') {
        // @ts-ignore
        google.accounts.id.initialize({
          client_id: "688094857463-m5l2m26t8f2e2n5q8722h27p2j097t44.apps.googleusercontent.com",
          callback: handleCredentialResponse,
          auto_select: false
        });
        // @ts-ignore
        google.accounts.id.renderButton(
          document.getElementById("googleBtn"),
          { theme: "filled_black", size: "large", text: "continue_with", width: "320", shape: "pill" }
        );
      } else {
        // Re-check after 1s if script not yet ready
        setTimeout(initializeGoogle, 1000);
      }
    };

    initializeGoogle();
  }, []);

  const handleCredentialResponse = (response: any) => {
    const userObject = parseJwt(response.credential);
    if (userObject) {
      // id = email (unique), username = name (display)
      onLogin(userObject.name, userObject.email, true, userObject.picture);
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (usernameInput.trim()) {
      // For manual login, id and username are the same
      onLogin(usernameInput.trim(), usernameInput.trim(), false, undefined, passwordInput);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 relative overflow-hidden text-right">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px]"></div>
      
      <div className="w-full max-w-md z-10 space-y-8 animate-in fade-in zoom-in duration-1000">
        <div className="text-center space-y-2">
          <h1 className="system-font text-6xl font-bold tracking-[0.2em] text-cyan-400 glow-text mb-4">ARISE</h1>
          <p className="text-cyan-600 font-bold tracking-widest uppercase text-xs">نظام الارتقاء الذاتي - بوابة الوصول</p>
        </div>

        <div className="space-y-6">
          <div className="flex flex-col items-center gap-4">
            <div id="googleBtn" className="shadow-2xl shadow-cyan-900/20 hover:scale-105 transition-transform"></div>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest">المزامنة عبر جوجل مفعلة</p>
          </div>
          
          <div className="flex items-center gap-4 text-slate-800">
            <div className="h-[1px] flex-1 bg-slate-800"></div>
            <span className="text-[10px] uppercase font-bold text-slate-600">أو التسجيل اليدوي</span>
            <div className="h-[1px] flex-1 bg-slate-800"></div>
          </div>

          <form onSubmit={handleManualSubmit} className="system-gradient glow-border p-8 rounded-2xl space-y-6 border-cyan-500/20">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-cyan-500/60 block uppercase tracking-widest">اسم اللاعب (المعرف)</label>
              <input 
                type="text" 
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                className="w-full bg-slate-950/50 border border-cyan-500/20 rounded-lg p-3.5 text-cyan-100 focus:outline-none focus:border-cyan-500 transition-all text-right text-sm"
                placeholder="أدخل اسمك المميز..."
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-cyan-500/60 block uppercase tracking-widest">كلمة السر</label>
              <input 
                type="password" 
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full bg-slate-950/50 border border-cyan-500/20 rounded-lg p-3.5 text-cyan-100 focus:outline-none focus:border-cyan-500 transition-all text-right text-sm"
                placeholder="••••••••"
                required
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-4 rounded-lg transition-all transform active:scale-95 glow-border mt-4 shadow-xl"
            >
              دخول النظام
            </button>
          </form>
        </div>

        <div className="flex justify-center gap-8 opacity-40">
           <div className="h-0.5 w-12 bg-cyan-500"></div>
           <div className="h-0.5 w-12 bg-cyan-500"></div>
           <div className="h-0.5 w-12 bg-cyan-500"></div>
        </div>
      </div>
    </div>
  );
};

export default Login;
