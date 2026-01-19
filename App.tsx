
import React, { useState, useEffect, useCallback } from 'react';
import { User, AppScreen, Quest, Stats, Skill, HistoryQuest } from './types';
import { INITIAL_STATS, DEFAULT_DAILY_QUESTS, NAV_ITEMS, HEIGHT_EXERCISES } from './constants';
import Login from './components/Login';
import StatusWindow from './components/StatusWindow';
import QuestWindow from './components/QuestWindow';
import HeightGrowthWindow from './components/HeightGrowthWindow';
import CustomQuestWindow from './components/CustomQuestWindow';
import HistoryWindow from './components/HistoryWindow';
import SystemWindow from './components/SystemWindow';
import SetupWindow from './components/SetupWindow';
import VictoryOverlay from './components/VictoryOverlay';
import LevelUpOverlay from './components/LevelUpOverlay';
import { getSystemMessage } from './services/gemini';
import { Bell, Menu, X } from 'lucide-react';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeScreen, setActiveScreen] = useState<AppScreen>(AppScreen.LOGIN);
  const [systemMessage, setSystemMessage] = useState<string>("جاري تحميل النظام...");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [tempAccount, setTempAccount] = useState<{displayName: string, id: string, isGoogle: boolean, picture?: string, password?: string} | null>(null);
  const [showVictory, setShowVictory] = useState(false);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [victoryXp, setVictoryXp] = useState(0);

  // Auto-login logic
  useEffect(() => {
    const activeUserId = localStorage.getItem('solo_active_id');
    if (activeUserId) {
      const library = JSON.parse(localStorage.getItem('solo_users_library') || '{}');
      if (library[activeUserId]) {
        const loadedUser = library[activeUserId];
        
        // DAILY RESET & STREAK CHECK
        const todayStr = new Date().toDateString();
        if (loadedUser.lastResetDate !== todayStr) {
           const yesterday = new Date();
           yesterday.setDate(yesterday.getDate() - 1);
           const yesterdayStr = yesterday.toDateString();
           
           if (loadedUser.lastStreakDate !== yesterdayStr) {
             loadedUser.dailyStreak = 0;
           }

           loadedUser.dailyQuests = DEFAULT_DAILY_QUESTS.map(q => ({...q}));
           loadedUser.heightQuests = HEIGHT_EXERCISES.map(q => ({...q}));
           loadedUser.lastResetDate = todayStr;
        }

        setCurrentUser(loadedUser);
        setActiveScreen(AppScreen.STATUS);
      }
    }
  }, []);

  // Sync with library
  useEffect(() => {
    if (currentUser) {
      const library = JSON.parse(localStorage.getItem('solo_users_library') || '{}');
      library[currentUser.id] = currentUser;
      localStorage.setItem('solo_users_library', JSON.stringify(library));
      localStorage.setItem('solo_active_id', currentUser.id);
    }
  }, [currentUser]);

  const fetchSystemMessage = useCallback(async () => {
    if (currentUser) {
      const msg = await getSystemMessage(currentUser.username, currentUser.level, currentUser.stats);
      setSystemMessage(msg);
    }
  }, [currentUser]);

  useEffect(() => {
    if (currentUser && activeScreen === AppScreen.SYSTEM_MESSAGES) {
      fetchSystemMessage();
    }
  }, [activeScreen, currentUser, fetchSystemMessage]);

  const handleLoginAttempt = (displayName: string, id: string, isGoogle: boolean, picture?: string, password?: string) => {
    const library = JSON.parse(localStorage.getItem('solo_users_library') || '{}');
    const existingUser = library[id];

    if (existingUser) {
      if (!isGoogle && existingUser.password !== password) {
        alert("كلمة السر خاطئة!");
        return;
      }
      const todayStr = new Date().toDateString();
      if (existingUser.lastResetDate !== todayStr) {
         existingUser.dailyQuests = DEFAULT_DAILY_QUESTS.map(q => ({...q}));
         existingUser.heightQuests = HEIGHT_EXERCISES.map(q => ({...q}));
         existingUser.lastResetDate = todayStr;
      }
      setCurrentUser(existingUser);
      setActiveScreen(AppScreen.STATUS);
    } else {
      setTempAccount({ displayName, id, isGoogle, picture, password });
      setActiveScreen(AppScreen.SETUP);
    }
  };

  const handleSetupComplete = (data: { age: number; height: number; weight: number }) => {
    if (!tempAccount) return;
    const newUser: User = {
      id: tempAccount.id,
      username: tempAccount.displayName,
      password: tempAccount.password,
      isGoogleUser: tempAccount.isGoogle,
      picture: tempAccount.picture,
      ...data,
      level: 1,
      xp: 0,
      maxXp: 1000,
      stats: { ...INITIAL_STATS },
      statPoints: 5,
      rank: 'E',
      dailyQuests: [...DEFAULT_DAILY_QUESTS],
      heightQuests: [...HEIGHT_EXERCISES],
      customQuests: [],
      questHistory: [],
      skills: [],
      lastLogin: new Date().toISOString(),
      lastResetDate: new Date().toDateString(),
      dailyStreak: 0,
    };
    setCurrentUser(newUser);
    setActiveScreen(AppScreen.STATUS);
    setTempAccount(null);
  };

  const addCustomQuest = (title: string, description: string, target: number) => {
    if (!currentUser) return;
    const newQuest: Quest = {
      id: `custom-${Date.now()}`,
      title,
      description,
      target,
      current: 0,
      type: 'custom',
      completed: false,
      isStarted: true,
      xpReward: Math.min(target * 100, 2000),
    };
    setCurrentUser({
      ...currentUser,
      customQuests: [newQuest, ...currentUser.customQuests]
    });
  };

  const deleteCustomQuest = (id: string) => {
    if (!currentUser) return;
    setCurrentUser({
      ...currentUser,
      customQuests: currentUser.customQuests.filter(q => q.id !== id)
    });
  };

  const updateQuest = (id: string, amount: number) => {
    if (!currentUser) return;
    const allLists = [currentUser.dailyQuests, currentUser.heightQuests, currentUser.customQuests];
    let xpGain = 0;
    let didCompleteOne = false;
    let completedQuestRef: Quest | null = null;
    let isCustom = false;

    const updateList = (list: Quest[], type: string) => list.map(q => {
      if (q.id === id) {
        if (q.completed) return q;
        const next = Math.min(q.target, q.current + amount);
        const newlyComp = next >= q.target && !q.completed;
        xpGain = Math.floor((next - q.current) * (q.xpReward / q.target));
        if (newlyComp) {
          xpGain += Math.floor(q.xpReward * 0.1);
          didCompleteOne = true;
          completedQuestRef = { ...q, current: next, completed: true };
          if (type === 'custom') isCustom = true;
          setVictoryXp(q.xpReward);
        }
        return { ...q, current: next, completed: newlyComp || q.completed };
      }
      return q;
    });

    const updDaily = updateList(currentUser.dailyQuests, 'daily');
    const updHeight = updateList(currentUser.heightQuests, 'height');
    const updCustom = updateList(currentUser.customQuests, 'custom');

    if (didCompleteOne) setShowVictory(true);

    let newSkills = [...currentUser.skills];
    if (didCompleteOne && isCustom && completedQuestRef) {
      // Award a new skill based on the custom quest
      const skillName = `إتقان: ${completedQuestRef.title}`;
      const existingSkill = newSkills.find(s => s.name === skillName);
      if (existingSkill) {
        existingSkill.level += 1;
      } else {
        newSkills.push({
          name: skillName,
          description: `مهارة مكتسبة من خلال إكمال مهمة تطوير ذاتي: ${completedQuestRef.title}`,
          level: 1,
          icon: "🔥"
        });
      }
      alert(`[نظام]: تم اكتساب مهارة جديدة: ${skillName}`);
    }

    // Daily clear bonus
    const allDailyDone = updDaily.every(q => q.completed);
    const wasAlreadyDone = currentUser.dailyQuests.every(q => q.completed);
    let bonusStat = 0;
    let bonusXp = 0;
    let newStreak = currentUser.dailyStreak;
    let newStreakDate = currentUser.lastStreakDate;

    if (allDailyDone && !wasAlreadyDone) {
      bonusStat += 10;
      const todayStr = new Date().toDateString();
      if (newStreakDate !== todayStr) {
        const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
        newStreak = (newStreakDate === yesterday.toDateString()) ? newStreak + 1 : 1;
        newStreakDate = todayStr;
        bonusXp += newStreak * 200;
      }
    }

    let nXp = currentUser.xp + xpGain + bonusXp;
    let nLvl = currentUser.level;
    let nStat = currentUser.statPoints + bonusStat;
    let nMaxXp = currentUser.maxXp;
    let nHistory = completedQuestRef ? [...currentUser.questHistory, { 
      id: completedQuestRef.id + '-' + Date.now(), 
      title: completedQuestRef.title, 
      xpReward: completedQuestRef.xpReward, 
      completedAt: new Date().toISOString(), 
      type: completedQuestRef.type 
    }] : currentUser.questHistory;

    while (nXp >= nMaxXp) {
      nXp -= nMaxXp; nLvl++; nStat += 5; nMaxXp = Math.floor(nMaxXp * 1.35); setShowLevelUp(true);
    }

    setCurrentUser({
      ...currentUser,
      dailyQuests: updDaily, heightQuests: updHeight, customQuests: updCustom,
      questHistory: nHistory, xp: nXp, level: nLvl, statPoints: nStat, maxXp: nMaxXp,
      dailyStreak: newStreak, lastStreakDate: newStreakDate, skills: newSkills
    });
  };

  const allocateStat = (s: keyof Stats) => {
    if (!currentUser || currentUser.statPoints <= 0) return;
    setCurrentUser({ ...currentUser, statPoints: currentUser.statPoints - 1, stats: { ...currentUser.stats, [s]: currentUser.stats[s] + 1 } });
  };

  const handleLogout = () => {
    localStorage.removeItem('solo_active_id');
    setCurrentUser(null);
    setActiveScreen(AppScreen.LOGIN);
  };

  if (activeScreen === AppScreen.LOGIN) return <Login onLogin={handleLoginAttempt} />;
  if (activeScreen === AppScreen.SETUP) return <SetupWindow onComplete={handleSetupComplete} />;

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 overflow-hidden relative font-sans">
      <VictoryOverlay show={showVictory} onClose={() => setShowVictory(false)} xpEarned={victoryXp} />
      <LevelUpOverlay show={showLevelUp} onClose={() => setShowLevelUp(false)} newLevel={currentUser?.level || 1} />
      
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
      
      <header className="h-16 flex items-center justify-between px-6 bg-slate-900 border-b border-cyan-500/30 z-20">
        <div className="flex items-center gap-3">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden text-cyan-400 p-2">
            {isMenuOpen ? <X /> : <Menu />}
          </button>
          <h1 className="system-font text-xl font-bold glow-text tracking-widest text-cyan-400">ARISE</h1>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-[10px] text-cyan-500 system-font uppercase font-bold">LV. {currentUser?.level} | {currentUser?.rank}-Rank</span>
            <span className="text-sm font-bold tracking-tight text-white">{currentUser?.username}</span>
          </div>
          <div className="w-10 h-10 rounded-full border border-cyan-500/50 flex items-center justify-center overflow-hidden bg-cyan-900/30">
            {currentUser?.picture ? (
               <img src={currentUser.picture} alt="User" className="w-full h-full object-cover" />
            ) : (
               <span className="text-cyan-400 font-bold system-font">{currentUser?.username.charAt(0).toUpperCase()}</span>
            )}
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <nav className={`fixed inset-0 z-30 transform transition-transform duration-300 lg:relative lg:translate-x-0 bg-slate-900/95 lg:bg-transparent lg:w-64 border-l border-cyan-500/20 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="p-6 flex flex-col h-full">
            <div className="space-y-2 flex-1 overflow-y-auto no-scrollbar">
              {NAV_ITEMS.map((item) => (
                <button key={item.id} onClick={() => { setActiveScreen(item.id as AppScreen); setIsMenuOpen(false); }} className={`w-full flex items-center gap-4 p-4 rounded-lg transition-all border ${activeScreen === item.id ? 'bg-cyan-900/20 border-cyan-500 text-cyan-400 glow-border' : 'border-transparent text-slate-400 hover:text-cyan-200 hover:bg-slate-800'}`}>
                  {item.icon} <span className="text-lg font-bold">{item.label}</span>
                </button>
              ))}
            </div>
            <button onClick={handleLogout} className="p-4 text-red-400/70 hover:text-red-300 transition-colors border border-red-900/30 rounded-lg text-sm font-bold uppercase tracking-widest mb-4">تسجيل الخروج</button>
          </div>
        </nav>

        <main className="flex-1 overflow-y-auto p-4 md:p-8 no-scrollbar relative">
          <div className="max-w-4xl mx-auto space-y-6">
            {activeScreen === AppScreen.STATUS && currentUser && <StatusWindow user={currentUser} onAllocate={allocateStat} />}
            {activeScreen === AppScreen.QUESTS && currentUser && <QuestWindow quests={currentUser.dailyQuests} onUpdate={updateQuest} onStart={(id) => {
              const ONE_HOUR = 60 * 60 * 1000;
              setCurrentUser({ ...currentUser, dailyQuests: currentUser.dailyQuests.map(q => q.id === id ? { ...q, isStarted: true, expiresAt: Date.now() + ONE_HOUR } : q)});
            }} />}
            {activeScreen === AppScreen.HEIGHT_GROWTH && currentUser && <HeightGrowthWindow quests={currentUser.heightQuests} onUpdate={updateQuest} onStart={(id) => {
              const ONE_HOUR = 60 * 60 * 1000;
              setCurrentUser({ ...currentUser, heightQuests: currentUser.heightQuests.map(q => q.id === id ? { ...q, isStarted: true, expiresAt: Date.now() + ONE_HOUR } : q)});
            }} />}
            {activeScreen === AppScreen.CUSTOM_QUESTS && currentUser && (
              <CustomQuestWindow 
                quests={currentUser.customQuests} 
                onAdd={addCustomQuest} 
                onUpdate={updateQuest} 
                onDelete={deleteCustomQuest} 
              />
            )}
            {activeScreen === AppScreen.HISTORY && currentUser && <HistoryWindow history={currentUser.questHistory} />}
            {activeScreen === AppScreen.SYSTEM_MESSAGES && <SystemWindow message={systemMessage} />}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
