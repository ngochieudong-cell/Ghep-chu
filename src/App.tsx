import React, { useState, useEffect, useCallback } from 'react';
import { RefreshCw, CheckCircle, XCircle, Volume2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';

// Dictionary with more friendly metadata
const DICTIONARY: Record<string, { emoji: string; text: string; word: string; english: string }> = {
  'ba': { emoji: '👨', text: 'ba mẹ', word: 'ba', english: 'parents / dad' },
  'ca': { emoji: '🥤', text: 'cái ca', word: 'ca', english: 'cup / mug' },
  'da': { emoji: '✋', text: 'làn da', word: 'da', english: 'skin' },
  'ga': { emoji: '🚉', text: 'nhà ga', word: 'ga', english: 'train station' },
  'la': { emoji: '🗣️', text: 'la hét', word: 'la', english: 'shout' },
  'ma': { emoji: '👻', text: 'con ma', word: 'ma', english: 'ghost' },
  'na': { emoji: '🍈', text: 'quả na', word: 'na', english: 'custard apple' },
  'ni': { emoji: '📿', text: 'ni cô', word: 'ni', english: 'Buddhist nun' },
  'ra': { emoji: '🚪', text: 'đi ra', word: 'ra', english: 'go out' },
  'sa': { emoji: '🏜️', text: 'sa mạc', word: 'sa', english: 'desert' },
  'se': { emoji: '🧣', text: 'se lạnh', word: 'se', english: 'chilly' },
  'ta': { emoji: '🫂', text: 'chúng ta', word: 'ta', english: 'we / us' },
  'xa': { emoji: '🔭', text: 'ở xa', word: 'xa', english: 'far away' },
  'xe': { emoji: '🚗', text: 'chiếc xe', word: 'xe', english: 'car' },
  've': { emoji: '🪲', text: 'con ve', word: 've', english: 'cicada bug' },
  'me': { emoji: '🌳', text: 'trái me', word: 'me', english: 'tamarind' },
  'de': { emoji: '🐑', text: 'con dê', word: 'de', english: 'goat' },
  'đe': { emoji: '🔨', text: 'cái đe', word: 'đe', english: 'anvil' },
  'bi': { emoji: '🎱', text: 'viên bi', word: 'bi', english: 'marble' },
  'di': { emoji: '➡️', text: 'di chuyển', word: 'di', english: 'move' },
  'đi': { emoji: '🚶', text: 'đi chơi', word: 'đi', english: 'go / walk' },
  'hi': { emoji: '🌟', text: 'hi vọng', word: 'hi', english: 'hope' },
  'hy': { emoji: '🕊️', text: 'hy sinh', word: 'hy', english: 'sacrifice' },
  'li': { emoji: '🌪️', text: 'li tán', word: 'li', english: 'scattered / dispersed' },
  'ti': { emoji: '📺', text: 'ti vi', word: 'ti', english: 'television' },
  'mi': { emoji: '👁️', text: 'lông mi', word: 'mi', english: 'eyelash' },
  'ni': { emoji: '🙏', text: 'ni cô', word: 'ni', english: 'nun' },
  'vi': { emoji: '🦠', text: 'vi khuẩn', word: 'vi', english: 'bacteria' },
  'co': { emoji: '🦵', text: 'co chân', word: 'co', english: 'bend your leg' },
  'do': { emoji: '❓', text: 'lý do', word: 'do', english: 'reason' },
  'đo': { emoji: '📏', text: 'đo lường', word: 'đo', english: 'measure' },
  'ho': { emoji: '😷', text: 'bị ho', word: 'ho', english: 'cough' },
  'lo': { emoji: '😟', text: 'lo lắng', word: 'lo', english: 'worry' },
  'no': { emoji: '🤰', text: 'ăn no', word: 'no', english: 'full' },
  'to': { emoji: '🐘', text: 'to lớn', word: 'to', english: 'big' },
  'vo': { emoji: '🍚', text: 'vo gạo', word: 'vo', english: 'wash rice' },
  'va': { emoji: '💥', text: 'va chạm', word: 'va', english: 'collision / bump' },
  'vu': { emoji: '👈', text: 'vu khống', word: 'vu', english: 'slander' },
  'bu': { emoji: '🪰', text: 'bu lại', word: 'bu', english: 'gather around' },
  'du': { emoji: '🧳', text: 'du lịch', word: 'du', english: 'travel' },
  'đu': { emoji: '🐒', text: 'đu cây', word: 'đu', english: 'swing' },
  'lu': { emoji: '🏺', text: 'cái lu', word: 'lu', english: 'water jar' },
  'nu': { emoji: '🪵', text: 'nu gỗ', word: 'nu', english: 'wood burl' },
  'ru': { emoji: '👶', text: 'ru ngủ', word: 'ru', english: 'lull to sleep' },
  'su': { emoji: '🍐', text: 'trái su su', word: 'su', english: 'chayote' },
  'tu': { emoji: '🐦', text: 'tu hú', word: 'tu', english: 'cuckoo bird' },
  'xi': { emoji: '🏗️', text: 'xi măng', word: 'xi', english: 'cement' },
  'xu': { emoji: '🪙', text: 'đồng xu', word: 'xu', english: 'coin' },
  'ly': { emoji: '🥛', text: 'cái ly', word: 'ly', english: 'glass' },
  'ty': { emoji: '🏢', text: 'công ty', word: 'ty', english: 'company' },
  'vy': { emoji: '💐', text: 'hoa tường vy', word: 'vy', english: 'climbing rose' },
  'xy': { emoji: '💉', text: 'xy lanh', word: 'xy', english: 'syringe' }
};

const CONSONANTS = ['b', 'c', 'd', 'g', 'h', 'l', 'm', 'n', 'p', 'r', 's', 't', 'v', 'x'];
const VOWELS = ['a', 'e', 'i', 'o', 'u', 'y'];

type GameStatus = 'idle' | 'success' | 'error';

export default function SpellingGame() {
  const [consonant, setConsonant] = useState('');
  const [vowel, setVowel] = useState('');
  const [status, setStatus] = useState<GameStatus>('idle');
  const [resultData, setResultData] = useState<typeof DICTIONARY[string] | null>(null);

  const handleReset = useCallback(() => {
    setConsonant('');
    setVowel('');
    setStatus('idle');
    setResultData(null);
  }, []);

  useEffect(() => {
    if (consonant && vowel) {
      const word = (consonant + vowel).toLowerCase();
      if (DICTIONARY[word]) {
        setStatus('success');
        setResultData(DICTIONARY[word]);
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#4F46E5', '#F59E0B', '#EF4444', '#10B981']
        });
      } else {
        setStatus('error');
        setResultData(null);
        const timer = setTimeout(() => {
          handleReset();
        }, 1500);
        return () => clearTimeout(timer);
      }
    }
  }, [consonant, vowel, handleReset]);

  const renderHighlightedText = (fullText: string, targetWord: string) => {
    const parts = fullText.split(new RegExp(`(${targetWord})`, 'gi'));
    return (
      <span className="flex flex-wrap justify-center items-center gap-1">
        {parts.map((part, i) =>
          part.toLowerCase() === targetWord.toLowerCase() ? (
            <motion.span
              key={i}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.1, opacity: 1 }}
              className="text-indigo-600 font-black uppercase text-3xl sm:text-4xl px-2 py-0.5 bg-indigo-50 rounded-lg border-2 border-indigo-200"
            >
              {part}
            </motion.span>
          ) : (
            <span key={i} className="uppercase text-slate-700 font-bold text-2xl sm:text-3xl">
              {part}
            </span>
          )
        )}
      </span>
    );
  };

  return (
    <div className="relative h-[100dvh] bg-[#f8fafc] font-sans flex flex-col items-center overflow-hidden">
      {/* Background blobs for a playful look */}
      <div className="absolute top-[-5%] left-[-5%] w-[40%] h-[40%] bg-blue-100/20 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-[-5%] right-[-5%] w-[40%] h-[40%] bg-pink-100/20 rounded-full blur-3xl -z-10" />

      {/* Header - Compact */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full flex-none text-center pt-3 pb-1"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white rounded-full shadow-sm border border-slate-200 mb-1">
          <Sparkles className="w-3 h-3 text-amber-500" />
          <span className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-widest leading-none">Học vui mỗi ngày</span>
          <Sparkles className="w-3 h-3 text-amber-500" />
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-indigo-900 drop-shadow-sm">
          Bé Tập Ghép Chữ
        </h1>
      </motion.header>

      {/* Main Game Stage - Flexible */}
      <div className="flex-1 w-full max-w-5xl px-4 flex flex-col justify-center items-center py-2 min-h-0">
        <motion.div 
          layout
          className="relative w-full bg-white rounded-[2rem] sm:rounded-[3rem] shadow-xl shadow-indigo-100/60 border-4 sm:border-8 border-white p-4 sm:p-6 flex flex-col items-center justify-center h-full max-h-[450px] md:max-h-[550px]"
        >
          {/* Reset Button */}
          <motion.button 
            whileHover={{ rotate: 180, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleReset}
            className="absolute top-4 right-4 p-2 sm:p-3 bg-slate-50 hover:bg-slate-100 text-slate-400 rounded-xl transition-colors border border-slate-200 shadow-sm z-20"
            title="Chơi lại"
          >
            <RefreshCw size={20} className="sm:w-6 sm:h-6" />
          </motion.button>

          {/* Combined Display */}
          <div className="flex flex-col items-center justify-center w-full gap-4 sm:gap-6">
            <div className="flex items-center justify-center gap-3 sm:gap-6">
              <motion.div 
                animate={consonant ? { scale: [1, 1.05, 1] } : {}}
                className={`w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 flex items-center justify-center text-4xl sm:text-6xl md:text-7xl font-black rounded-[1.2rem] sm:rounded-[2rem] border-[4px] sm:border-[6px] uppercase transition-all duration-300
                  ${consonant ? 'bg-blue-50 border-blue-500 text-blue-600 shadow-lg shadow-blue-50' : 'bg-slate-50 border-dashed border-slate-200 text-slate-200'}`}>
                {consonant || '?'}
              </motion.div>
              
              <div className="text-2xl sm:text-4xl md:text-5xl font-black text-slate-200">+</div>
              
              <motion.div 
                animate={vowel ? { scale: [1, 1.05, 1] } : {}}
                className={`w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 flex items-center justify-center text-4xl sm:text-6xl md:text-7xl font-black rounded-[1.2rem] sm:rounded-[2rem] border-[4px] sm:border-[6px] uppercase transition-all duration-300
                  ${vowel ? 'bg-red-50 border-red-500 text-red-600 shadow-lg shadow-red-50' : 'bg-slate-50 border-dashed border-slate-200 text-slate-200'}`}>
                {vowel || '?'}
              </motion.div>
            </div>

            {/* Status & Result Content */}
            <div className="h-[120px] sm:h-[180px] flex flex-col items-center justify-center w-full relative">
              <AnimatePresence mode="wait">
                {status === 'idle' && (
                  <motion.div 
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center"
                  >
                    <p className="text-slate-400 font-bold text-base sm:text-xl">Bé chọn chữ nhé!</p>
                  </motion.div>
                )}

                {status === 'error' && (
                  <motion.div 
                    key="error"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 1.2, opacity: 0 }}
                    className="flex flex-col items-center text-rose-500"
                  >
                    <div className="bg-rose-50 p-3 rounded-full mb-2">
                       <XCircle size={32} className="animate-bounce sm:w-10 sm:h-10" />
                    </div>
                    <p className="text-xl sm:text-2xl font-black">Chưa đúng rồi!</p>
                  </motion.div>
                )}

                {status === 'success' && resultData && (
                  <motion.div 
                    key="success"
                    initial={{ scale: 0.5, opacity: 0, y: 10 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    className="flex flex-col items-center w-full"
                  >
                    <motion.div 
                      animate={{ scale: [1, 1.1, 1] }}
                      className="text-6xl sm:text-8xl md:text-[110px] mb-2 sm:mb-4 drop-shadow-xl select-none"
                    >
                      {resultData.emoji}
                    </motion.div>
                    
                    <motion.div 
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="bg-amber-50 px-6 py-2 sm:px-8 sm:py-3 rounded-[1.5rem] sm:rounded-[2rem] border-[2px] border-amber-200 text-center shadow-lg"
                    >
                      <div className="mb-1">
                        {renderHighlightedText(resultData.text, resultData.word)}
                      </div>
                      <div className="text-amber-800/60 font-black italic text-xs sm:text-sm tracking-widest uppercase">
                        {resultData.english}
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Keypad Section - Compact */}
      <div className="flex-none w-full max-w-6xl px-4 pb-4 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          
          {/* Consonants Keypad */}
          <div className="bg-blue-50/60 p-3 sm:p-4 rounded-[2rem] border-[2px] border-blue-100 flex flex-col items-center shadow-inner">
            <h2 className="text-xs sm:text-sm font-black text-blue-800 uppercase tracking-widest mb-2">Phụ Âm</h2>
            <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
              {CONSONANTS.map(letter => (
                <motion.button
                  key={letter}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                     setConsonant(letter);
                     if (status === 'success') handleReset();
                  }}
                  className={`w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center text-lg sm:text-xl font-black uppercase rounded-xl transition-all
                    ${consonant === letter 
                      ? 'bg-blue-600 text-white shadow-md' 
                      : 'bg-white text-blue-600 hover:bg-blue-100'}`}
                >
                  {letter}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Vowels Keypad */}
          <div className="bg-rose-50/60 p-3 sm:p-4 rounded-[2rem] border-[2px] border-rose-100 flex flex-col items-center shadow-inner">
            <h2 className="text-xs sm:text-sm font-black text-rose-800 uppercase tracking-widest mb-2">Nguyên Âm</h2>
            <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
              {VOWELS.map(letter => (
                <motion.button
                  key={letter}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                     setVowel(letter);
                     if (status === 'success') handleReset();
                  }}
                  className={`w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center text-lg sm:text-xl font-black uppercase rounded-xl transition-all
                    ${vowel === letter 
                      ? 'bg-rose-600 text-white shadow-md' 
                      : 'bg-white text-rose-600 hover:bg-rose-100'}`}
                >
                  {letter}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
