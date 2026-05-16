import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy,
  ChevronRight, 
  Home, 
  Book, 
  Settings, 
  User,
  ArrowLeft,
  Medal,
  Dumbbell as Gym,
  Flag,
  Zap,
  Star,
  Users,
  Check
} from 'lucide-react';
import { GOR_POOL_DATA, Level } from './verbData';
import GameSession from './GameSession';

type Screen = 'dashboard' | 'game' | 'theory' | 'dictionary';

export default function App() {
  const [screen, setScreen] = useState<Screen>('dashboard');
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);
  const [lives, setLives] = useState(5);
  const [jersey, setJersey] = useState<string>('emerald');
  const [pants, setPants] = useState<string>('black');

  const jerseys = [
    { id: 'emerald', color: 'bg-emerald-700', name: 'Pool Master' },
    { id: 'blue', color: 'bg-indigo-600', name: 'Pro Player' },
    { id: 'black', color: 'bg-slate-900', name: 'Classic' },
    { id: 'red', color: 'bg-rose-800', name: 'Hotshot' },
    { id: 'gold', color: 'bg-amber-500', name: 'Champion' },
  ];

  const pantsOptions = [
    { id: 'black', color: 'bg-slate-950' },
    { id: 'gray', color: 'bg-slate-700' },
    { id: 'blue', color: 'bg-indigo-950' },
  ];

  const handleLevelSelect = (level: Level) => {
    setSelectedLevel(level);
    setScreen('game');
  };

  return (
    <div className={`min-h-screen font-sans text-slate-100 overflow-x-hidden pt-safe pb-32 transition-colors duration-700 selection:bg-emerald-500/30 selection:text-white leading-relaxed relative ${
      jersey === 'emerald' ? 'bg-[#064e1c]' : 
      jersey === 'blue' ? 'bg-[#1e1b4b]' : 
      jersey === 'black' ? 'bg-[#020617]' : 
      jersey === 'red' ? 'bg-[#4c0519]' : 'bg-[#451a03]'
    }`}>
      {/* Billiard Club Theme Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br transition-colors duration-700 ${
          jersey === 'emerald' ? 'from-[#064e1c] via-[#065f2a] to-[#064e1c]' : 
          jersey === 'blue' ? 'from-[#1e1b4b] via-[#312e81] to-[#1e1b4b]' : 
          jersey === 'black' ? 'from-[#020617] via-[#0f172a] to-[#020617]' : 
          jersey === 'red' ? 'from-[#4c0519] via-[#881337] to-[#4c0519]' : 'from-[#451a03] via-[#78350f] to-[#451a03]'
        }`} />
        
        {/* Pool Table Texture Accent */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/felt.png')]" />
        
        <motion.div 
           animate={{ 
             scale: [1, 1.1, 1],
             opacity: [0.3, 0.5, 0.3] 
           }}
           transition={{ duration: 10, repeat: Infinity }}
           className="absolute top-1/4 -left-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]" 
        />
      </div>

      <AnimatePresence mode="wait">
        {screen === 'dashboard' && (
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="max-w-md mx-auto p-6 space-y-10 pt-10 relative z-10"
          >
            {/* Header / Gor Visualization */}
            <div className="flex flex-col items-center gap-6 mb-12">
                <motion.div 
                  initial={{ rotate: -10 }}
                  animate={{ rotate: 0 }}
                  className={`w-44 h-44 rounded-full shadow-[0_0_50px_rgba(16,185,129,0.2)] flex items-center justify-center border-8 relative group ${
                    jersey === 'emerald' ? 'border-emerald-400 bg-emerald-900 shadow-emerald-500/20' : 
                    jersey === 'blue' ? 'border-indigo-400 bg-indigo-900 shadow-indigo-500/20' : 
                    jersey === 'black' ? 'border-slate-400 bg-slate-900 shadow-slate-500/20' : 
                    jersey === 'red' ? 'border-rose-400 bg-rose-900 shadow-rose-500/20' : 'border-amber-400 bg-amber-900 shadow-amber-500/20'
                  }`}
                >
                   <img 
                     src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Gor&hairColor=2c1b18&clothing=collarAndSweater&clothingColor=${
                       jersey === 'emerald' ? '064e3b' : 
                       jersey === 'blue' ? '1e1b4b' : 
                       jersey === 'black' ? '0f172a' : 
                       jersey === 'red' ? '881337' : '78350f'
                     }`} 
                     alt="Gor"
                     className="w-full h-full object-cover relative z-10 p-2"
                   />
                </motion.div>
                
                <div className="text-center">
                   <h1 className="text-4xl font-black tracking-tighter text-white italic drop-shadow-lg">ԳՈՌ</h1>
                   <div className="flex items-center justify-center gap-2 mt-1">
                      <p className="text-emerald-400 text-xs font-black uppercase tracking-[0.3em]">Pool Legend</p>
                      <div className="flex">
                         {[...Array(5)].map((_, i) => <Star key={i} size={10} className="text-emerald-400 fill-emerald-400" />)}
                      </div>
                   </div>
                </div>
            </div>

            {/* Club Customization */}
            <div className="bg-black/40 backdrop-blur-2xl p-8 rounded-[3.5rem] border border-white/10 space-y-8">
               <div className="space-y-4">
                  <h3 className="text-emerald-300 font-black text-[10px] uppercase tracking-[0.3em] px-2 flex items-center gap-2">
                    <Zap size={12} className="text-emerald-400" /> Գոռի Հանդերձարան
                  </h3>
                  <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                     {jerseys.map((j) => (
                       <button 
                         key={j.id}
                         onClick={() => setJersey(j.id)}
                         className={`flex-shrink-0 w-14 h-14 rounded-full border-4 transition-all flex items-center justify-center ${
                           jersey === j.id ? 'border-white scale-110 shadow-xl' : 'border-white/5 hover:border-white/20'
                         } ${j.color}`}
                       >
                         {jersey === j.id && <div className="w-2 h-2 bg-white rounded-full animate-ping" />}
                       </button>
                     ))}
                  </div>
               </div>

               <div className="space-y-4">
                  <h3 className="text-emerald-300 font-black text-[10px] uppercase tracking-[0.3em] px-2 flex items-center gap-2">
                    <Medal size={12} /> Ակումբային Ոճ
                  </h3>
                  <div className="flex gap-4">
                     {pantsOptions.map((p) => (
                       <button 
                         key={p.id}
                         onClick={() => setPants(p.id)}
                         className={`flex-1 py-4 rounded-3xl border-2 transition-all ${
                           pants === p.id ? 'border-white bg-white/20' : 'border-white/5 hover:bg-white/5'
                         }`}
                       >
                         <div className={`w-4 h-4 rounded-full mx-auto mb-1 ${p.color}`} />
                         {p.id}
                       </button>
                     ))}
                  </div>
               </div>
            </div>

            {/* Levels */}
            <div className="grid gap-4 mt-12">
               <h3 className="text-emerald-300/40 font-black text-[10px] uppercase tracking-[0.4em] px-4">Մրցաշարեր</h3>
               {GOR_POOL_DATA.levels.map((level, i) => (
                 <motion.button
                   key={level.id}
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: 0.1 * i }}
                   onClick={() => handleLevelSelect(level)}
                   className="w-full bg-black/20 border border-white/5 p-5 rounded-[2.5rem] flex items-center gap-4 hover:bg-black/40 transition-all group shadow-xl"
                 >
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                      level.type === 'pool-shot' ? 'bg-emerald-500/20 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 
                      'bg-yellow-500/20 text-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.3)]'
                    }`}>
                       {level.type === 'pool-shot' ? <Zap size={24} /> : <Trophy size={24} />}
                    </div>
                    <div className="flex-1 text-left">
                       <h3 className="text-white font-black text-base italic">{level.title}</h3>
                       <p className="text-white/40 text-[10px] font-bold uppercase tracking-tight">{level.description}</p>
                    </div>
                    <ChevronRight size={16} className="text-white/20 group-hover:text-white group-hover:translate-x-1 transition-all" />
                 </motion.button>
               ))}
            </div>

            {/* Irregular Verbs Theory */}
            <div className="space-y-6 pt-6">
               <div className="flex items-center justify-between px-2">
                 <h2 className="text-white font-black text-xl italic flex items-center gap-2">
                   <Book size={20} className="text-emerald-400" /> Անկանոն Բայեր
                 </h2>
               </div>
               <div className="grid gap-3">
                  {GOR_POOL_DATA.irregulars.map((item, i) => (
                    <div key={i} className="bg-black/40 p-5 rounded-[2.5rem] border border-white/5 flex items-center justify-between group hover:bg-emerald-900/40 transition-all shadow-lg">
                       <div>
                          <span className="text-[8px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400">
                             {item.verb}
                          </span>
                          <h3 className="text-xl font-black text-white mt-1 italic tracking-tighter">{item.participle}</h3>
                       </div>
                       <p className="text-white/40 font-bold italic text-xs text-right max-w-[120px]">{item.translation}</p>
                    </div>
                  ))}
               </div>
            </div>
          </motion.div>
        )}

        {screen === 'game' && selectedLevel && (
          <GameSession 
            key="game-session"
            level={selectedLevel} 
            onClose={() => setScreen('dashboard')} 
            lives={lives}
            setLives={setLives}
          />
        )}
      </AnimatePresence>

      {/* Nav */}
      <motion.nav 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className={`fixed bottom-0 inset-x-0 backdrop-blur-2xl border-t border-white/5 p-4 pb-8 flex items-center justify-around z-40 rounded-t-[3rem] transition-colors duration-700 ${
          jersey === 'emerald' ? 'bg-[#064e1c]/90' : 
          jersey === 'blue' ? 'bg-[#1e1b4b]/90' : 
          jersey === 'black' ? 'bg-[#020617]/90' : 
          jersey === 'red' ? 'bg-[#4c0519]/90' : 'bg-[#451a03]/90'
        }`}
      >
        <button onClick={() => setScreen('dashboard')} className={`flex flex-col items-center gap-1 ${screen === 'dashboard' ? 'text-white' : 'opacity-40'}`}>
          <Home size={24} />
          <span className="text-[10px] font-black uppercase">Ակումբ</span>
        </button>
        <button className="flex flex-col items-center gap-1 opacity-40">
          <Book size={24} />
          <span className="text-[10px] font-black uppercase">Տակտիկա</span>
        </button>
        <button className="flex flex-col items-center gap-1 opacity-40">
          <Settings size={24} />
          <span className="text-[10px] font-black uppercase">Սրահ</span>
        </button>
        <button className="flex flex-col items-center gap-1 opacity-40">
          <User size={24} />
          <span className="text-[10px] font-black uppercase">Խաղացող</span>
        </button>
      </motion.nav>
    </div>
  );
}
