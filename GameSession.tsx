import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Trophy, 
  Zap,
  AlertCircle,
  Target,
  Circle,
  ChevronRight,
  TrendingDown
} from 'lucide-react';
import { GOR_POOL_DATA, Level, SentenceChallenge } from './verbData';

interface GameSessionProps {
  level: Level;
  onClose: () => void;
  lives: number;
  setLives: (l: number) => void;
}

export default function GameSession({ level, onClose, lives, setLives }: GameSessionProps) {
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [currentSentenceIdx, setCurrentSentenceIdx] = useState(0);
  const [sentenceChallenges, setSentenceChallenges] = useState<SentenceChallenge[]>([]);
  const [poolOptions, setPoolOptions] = useState<{ label: string; value: string }[]>([]);
  const [currentPoolTarget, setCurrentPoolTarget] = useState<{ label: string; value: string } | null>(null);

  const [currentLevelIrregulars, setCurrentLevelIrregulars] = useState<{ label: string; value: string }[]>([]);

  useEffect(() => {
    if (level.type === 'pool-shot') {
      if (level.id === '1') {
        const h = [...GOR_POOL_DATA.haber].sort(() => Math.random() - 0.5);
        setPoolOptions(GOR_POOL_DATA.haber);
        setCurrentPoolTarget(h[0]);
      } else {
        const ir = GOR_POOL_DATA.irregulars.map(i => ({ label: i.verb, value: i.participle }));
        setCurrentLevelIrregulars(ir);
        const shuffled = [...ir].sort(() => Math.random() - 0.5);
        const options = shuffled.slice(0, 6);
        setPoolOptions(options);
        setCurrentPoolTarget(options[0]);
      }
    } else {
      const shuffled = [...GOR_POOL_DATA.sentences].sort(() => Math.random() - 0.5);
      setSentenceChallenges(shuffled);
    }
  }, [level.type, level.id]);

  const progress = level.type === 'pool-shot' 
    ? (currentSentenceIdx / 5) * 100 
    : (currentSentenceIdx / sentenceChallenges.length) * 100;

  const handlePoolShot = (val: string) => {
    if (feedback) return;
    const isCorrect = val === currentPoolTarget?.value;
    if (isCorrect) {
      setFeedback('correct');
    } else {
      setFeedback('wrong');
      if (lives > 0) setLives(lives - 1);
    }
  };

  const handleSentenceAnswer = (ans: string) => {
    if (feedback) return;
    const isCorrect = ans === sentenceChallenges[currentSentenceIdx].answer;
    if (isCorrect) {
      setFeedback('correct');
    } else {
      setFeedback('wrong');
      if (lives > 0) setLives(lives - 1);
    }
  };

  const nextAction = () => {
    if (level.type === 'pool-shot') {
      if (currentSentenceIdx + 1 < 5) {
        setCurrentSentenceIdx(prev => prev + 1);
        if (level.id === '1') {
            const h = [...GOR_POOL_DATA.haber].sort(() => Math.random() - 0.5);
            setCurrentPoolTarget(h[0]);
        } else {
            const shuffled = [...currentLevelIrregulars].sort(() => Math.random() - 0.5);
            const options = shuffled.slice(0, 6);
            setPoolOptions(options);
            setCurrentPoolTarget(options[0]);
        }
        setFeedback(null);
      } else {
        onClose();
      }
    } else {
      if (currentSentenceIdx + 1 < sentenceChallenges.length) {
        setCurrentSentenceIdx(prev => prev + 1);
        setFeedback(null);
      } else {
        onClose();
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-[#064e1c] z-[100] flex flex-col pt-safe overflow-hidden font-sans">
      {/* Billiard Table Top UI */}
      <div className="bg-[#052e16] shadow-2xl border-b border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/felt.png')]" />
        
        <div className="relative z-50 flex items-center gap-4 p-4">
          <button onClick={onClose} className="p-2 bg-white/10 rounded-2xl text-white hover:bg-white/20 transition-colors">
            <X size={24} />
          </button>
          <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden border border-white/10 shadow-inner">
            <motion.div 
              className="h-full bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.6)]" 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center gap-2 bg-emerald-950 px-4 py-2 rounded-2xl border border-emerald-400/30">
            <Zap className="text-emerald-400 fill-emerald-400" size={18} />
            <span className="text-white font-black text-lg">{lives}</span>
          </div>
        </div>

        {/* Action Header */}
        <div className="h-[15vh] flex flex-col items-center justify-center relative overflow-hidden">
           <motion.div 
              animate={{ 
                scale: feedback === 'correct' ? [1, 1.2, 1] : 1,
                rotate: feedback === 'wrong' ? [0, -10, 10, 0] : 0
              }}
              className="relative"
           >
              <Target size={60} className="text-emerald-400 opacity-20" />
              {feedback === 'correct' && (
                <div className="absolute inset-0 flex items-center justify-center text-emerald-400">
                   <Trophy size={48} className="drop-shadow-[0_0_20px_rgba(52,211,153,0.5)]" />
                </div>
              )}
           </motion.div>
           <h2 className="text-white/60 text-[10px] uppercase font-black tracking-[0.4em] mt-2 italic shadow-md">Գոռի Բիլիարդի Ակումբ</h2>
        </div>
      </div>

      {/* Game Content - Billiard Table Feel */}
      <div className="flex-1 flex flex-col p-6 w-full max-w-xl mx-auto overflow-y-auto pb-48 relative z-10 scrollbar-hide">
        {level.type === 'pool-shot' ? (
          <div className="flex-1 flex flex-col gap-10 py-4 justify-center">
            <div className="text-center space-y-2">
                 <h2 className="text-white font-black text-3xl italic tracking-tighter shadow-sm">
                    {currentPoolTarget?.label}
                 </h2>
                 <p className="text-emerald-400/60 text-xs font-bold uppercase tracking-widest">
                   {level.id === '1' ? 'Ընտրիր ճիշտ Haber-ը' : 'Գտիր անկանոն մասնիկը'}
                 </p>
            </div>

            {/* 3D Pool Balls Grid */}
            <div className="grid grid-cols-2 gap-8 px-4">
               {poolOptions.map((opt, i) => (
                 <motion.button
                   key={i}
                   whileHover={{ scale: 1.05, rotate: 5 }}
                   whileTap={{ scale: 0.9 }}
                   onClick={() => handlePoolShot(opt.value)}
                   className={`aspect-square rounded-full border-4 shadow-2xl flex flex-col items-center justify-center relative overflow-hidden transition-all ${
                     !feedback 
                       ? 'bg-gradient-to-br from-emerald-400 to-emerald-900 border-white/20' 
                       : opt.value === currentPoolTarget?.value 
                         ? 'bg-yellow-400 border-white shadow-[0_0_30px_rgba(251,191,36,0.8)] scale-110' 
                         : 'opacity-20 bg-slate-800'
                   }`}
                 >
                    {/* Ball Number/Label Highlight */}
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-inner mb-1">
                       <span className="text-black font-black text-xs">{i + 1}</span>
                    </div>
                    <span className={`font-black text-sm uppercase tracking-tighter text-white drop-shadow-md ${feedback ? 'hidden' : ''}`}>
                       {opt.value}
                    </span>
                    
                    {/* Gloss Effect */}
                    <div className="absolute top-2 left-4 w-6 h-3 bg-white/30 rounded-full blur-[2px] transform -rotate-12" />
                 </motion.button>
               ))}
            </div>
          </div>
        ) : (
          /* Tournament Challenge */
          sentenceChallenges[currentSentenceIdx] && (
            <div className="flex-1 flex flex-col gap-6 py-4">
              <div className="text-center space-y-2">
                 <h2 className="text-white font-black text-2xl italic tracking-tighter shadow-sm flex items-center justify-center gap-3">
                    <Trophy size={28} className="text-emerald-400" /> Չեմպիոնի Քյու
                 </h2>
                 <p className="text-emerald-400/60 text-xs font-bold uppercase">Բիլիարդի Մրցաշար</p>
              </div>
              
              <div className="space-y-8">
                 <div className="bg-emerald-950/50 backdrop-blur-3xl p-10 rounded-[3rem] shadow-2xl border-2 border-emerald-400/20 text-center relative overflow-hidden">
                    <div className="space-y-6">
                       <p className="text-2xl sm:text-3xl font-black text-white leading-tight italic">
                          {sentenceChallenges[currentSentenceIdx].sentence.split('___').map((part, i) => (
                            <React.Fragment key={i}>
                              {part}
                              {i === 0 && <span className="text-emerald-400 border-b-4 border-emerald-400/30 mx-2 px-1">___</span>}
                            </React.Fragment>
                          ))}
                       </p>
                       <div className="pt-2">
                          <p className="text-emerald-500/60 font-bold italic text-sm">{sentenceChallenges[currentSentenceIdx].translation}</p>
                       </div>
                    </div>
                 </div>

                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {sentenceChallenges[currentSentenceIdx].options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => handleSentenceAnswer(opt)}
                        disabled={!!feedback}
                        className={`p-6 rounded-2xl border-b-[6px] font-black text-lg transition-all active:scale-95 active:border-b-0 ${
                          !feedback 
                            ? 'bg-white/5 border-white/10 text-white hover:bg-emerald-600 hover:border-emerald-800 shadow-xl' 
                            : opt === sentenceChallenges[currentSentenceIdx].answer 
                              ? 'bg-yellow-400 border-yellow-600 text-emerald-950' 
                              : 'bg-white/5 opacity-20 border-white/5 text-emerald-800'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                 </div>
              </div>
            </div>
          )
        )}
      </div>

      {/* Billiard Feedback */}
      <AnimatePresence>
        {feedback && (
          <motion.div 
            initial={{ y: 200 }}
            animate={{ y: 0 }}
            exit={{ y: 200 }}
            className={`fixed bottom-0 inset-x-0 p-10 pt-12 rounded-t-[5rem] shadow-[0_-20px_100px_rgba(0,0,0,0.8)] z-[110] border-t-8 ${
              feedback === 'correct' ? 'bg-emerald-700 border-emerald-400' : 'bg-red-800 border-red-500'
            }`}
          >
             <div className="max-w-xl mx-auto space-y-8">
                <div className="flex items-center gap-6 text-white">
                   <div className="bg-white/10 p-5 rounded-[2rem] backdrop-blur-xl shadow-inner">
                     {feedback === 'correct' ? <Trophy size={48} className="text-yellow-300 drop-shadow-2xl" /> : <AlertCircle size={48} />}
                   </div>
                   <div className="flex-1">
                      <h3 className="text-4xl font-black italic tracking-tighter uppercase leading-none">
                        {feedback === 'correct' ? 'ՃԻՇՏ ՀԱՐՎԱԾ!' : 'ՎՐԻՊՈՒՄ!'}
                      </h3>
                      <p className="font-bold opacity-80 mt-1 italic tracking-tight">
                        {feedback === 'correct' ? 'Գնդակը գրպանում է, հրաշալի է!' : 'Սխալ հաշվարկ, փորձիր նորից:'}
                      </p>
                   </div>
                </div>

                <button 
                  onClick={nextAction}
                  className={`w-full py-7 rounded-[3rem] font-black uppercase tracking-[0.4em] shadow-2xl transition-all hover:scale-[1.02] active:scale-[0.98] text-xl ${
                    feedback === 'correct' ? 'bg-yellow-400 text-emerald-950' : 'bg-white text-red-700'
                  }`}
                >
                  {feedback === 'correct' ? 'Շարունակել' : 'Կրկնել'}
                </button>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
