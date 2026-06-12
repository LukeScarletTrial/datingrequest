import { motion } from 'motion/react';
import { Heart, Sparkles, Smile, PartyPopper } from 'lucide-react';
import { FUN_CUPID_QUOTES } from '../data';
import { useEffect, useState } from 'react';

interface YesCelebrationProps {
  onNext: () => void;
}

export default function YesCelebration({ onNext }: YesCelebrationProps) {
  const [randomQuote, setRandomQuote] = useState('');

  useEffect(() => {
    const quote = FUN_CUPID_QUOTES[Math.floor(Math.random() * FUN_CUPID_QUOTES.length)];
    setRandomQuote(quote);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[500px] w-full max-w-lg mx-auto p-6 text-center select-none">
      
      {/* Heavy animated background bursts / glowing ring */}
      <div className="relative mb-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: [1, 1.2, 1], rotate: 360 }}
          transition={{
            scale: { type: 'tween', ease: 'easeInOut', duration: 1.5 },
            rotate: { type: 'spring', duration: 1.5 }
          }}
          className="w-32 h-32 rounded-full bg-[#FFF5F7] flex items-center justify-center shadow-inner border border-[#FFD1DC]"
        >
          <PartyPopper className="w-16 h-16 text-[#FF1493] fill-[#FFD1DC] animate-bounce" />
        </motion.div>
        
        {/* Animated bubbles orbiting */}
        <motion.div
          animate={{ scale: [0.8, 1.2, 0.8], x: [-10, 10, -10], y: [-5, 5, -5] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="absolute -top-1 -right-2 text-3xl"
        >
          🎉
        </motion.div>
        <motion.div
          animate={{ scale: [1.2, 0.8, 1.2], x: [10, -10, 10], y: [5, -5, 5] }}
          transition={{ repeat: Infinity, duration: 2.5 }}
          className="absolute -bottom-2 -left-3 text-4xl"
        >
          💖
        </motion.div>
        <motion.div
          animate={{ scale: [1, 1.4, 1], y: [5, -10, 5] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="absolute -bottom-1 -right-4 text-3xl"
        >
          🥳
        </motion.div>
      </div>

      {/* Extreme Excitement Title */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', bounce: 0.6, delay: 0.1 }}
      >
        <h1 className="font-display font-black text-5xl sm:text-6xl text-[#FF1493] tracking-tight leading-none mb-4">
          OMG YAYYY! 🎉
        </h1>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="font-handwritten text-3xl sm:text-4xl text-[#FF69B4] font-bold mb-4 rotate-[-2deg]"
      >
        "My heart literally did a backflip!" 💖
      </motion.p>

      {/* Playful quote */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-[#FFF5F7] border border-[#FFD1DC] p-4 rounded-2xl max-w-sm mb-10 shadow-xs"
      >
        <p className="text-gray-700 text-sm italic font-sans flex items-center justify-center gap-1.5">
          <Smile className="w-4.5 h-4.5 text-[#FF69B4] shrink-0" />
          <span>{randomQuote}</span>
        </p>
      </motion.div>

      {/* Action to step into planner details */}
      <motion.button
        id="btn-start-planning"
        onClick={onNext}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, type: 'spring' }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative group w-full py-4.5 px-8 bg-gradient-to-r from-[#FF69B4] to-[#FF1493] hover:from-[#FF1493] hover:to-[#FF69B4] text-white font-display font-black text-lg rounded-full shadow-lg shadow-[#FF1493]/20 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
      >
        <span>Plan Our Dream Date Together!</span>
        <motion.span
          animate={{ x: [0, 4, 0] }}
          transition={{ repeat: Infinity, duration: 1.2 }}
        >
          👉
        </motion.span>
      </motion.button>
    </div>
  );
}
