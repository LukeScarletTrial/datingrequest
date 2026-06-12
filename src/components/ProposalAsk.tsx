import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Heart, Lock, Sparkles, Smile } from 'lucide-react';

interface ProposalAskProps {
  onYes: () => void;
}

export default function ProposalAsk({ onYes }: ProposalAskProps) {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [noHoverCount, setNoHoverCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Playful subtitles that change as they fail to click "No"
  const playfulSubtitles = [
    "I have planned the most perfect, exciting adventure for us! ✨",
    "Hey! Stop trying to hover over that other button! 😤",
    "You're very persistent! But my cupid department is faster. ⚡",
    "Wait, are you still trying? The laws of physics forbid it! 🌌",
    "Just click the big pink shiny button, it's destiny! 💕"
  ];

  // Detect mobile & touch devices on mount & window resize
  useEffect(() => {
    const checkIfMobile = () => {
      const hasTouch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
      const isNarrow = window.innerWidth < 768;
      setIsMobile(hasTouch || isNarrow);
    };

    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  // Run away logic
  const handleNoButtonEscape = (e?: React.SyntheticEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    setNoHoverCount((prev) => prev + 1);

    if (containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      
      // Calculate random translation offsets to keep the button inside a safe visible area
      const padding = 60;
      const maxX = (containerRect.width / 2) - padding;
      const maxY = (containerRect.height / 2) - padding;

      // Generate random x/y positions within the container bound limits
      const randomX = (Math.random() - 0.5) * maxX * 1.8;
      const randomY = (Math.random() - 0.5) * maxY * 1.5;

      setNoButtonPos({ x: randomX, y: randomY });
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center justify-center min-h-[500px] w-full max-w-lg mx-auto p-6 text-center select-none overflow-hidden"
    >
      {/* Decorative top badges */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1, rotate: [0, -10, 10, 0] }}
        transition={{
          scale: { type: 'spring', delay: 0.2 },
          rotate: { type: 'tween', ease: 'easeInOut', duration: 0.6, delay: 0.2 }
        }}
        className="mb-4 inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#FFF5F7] border border-[#FFD1DC] rounded-full text-[#FF69B4] font-display text-sm font-semibold tracking-wide shadow-xs"
      >
        <Sparkles className="w-4 h-4 text-amber-400 fill-amber-300 animate-pulse" />
        <span>SPECIAL INVITATION JUST FOR YOU</span>
        <Heart className="w-3.5 h-3.5 fill-[#FF69B4] text-[#FF69B4] animate-pulse" />
      </motion.div>

      {/* Main Cute Illustration/Header */}
      <div className="relative mb-8 mt-2">
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
          className="text-8.5xl sm:text-9xl filter drop-shadow-md select-none"
        >
          {noHoverCount === 0 ? '🧸' : noHoverCount < 3 ? '🥺' : noHoverCount < 5 ? '🤔' : '🥴'}
        </motion.div>
        
        {/* Animated small floating hearts around the central bear */}
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
          className="absolute -top-1 -right-3 text-3xl"
        >
          ✨
        </motion.div>
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.9, 0.5] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="absolute bottom-2 -left-4 text-4xl"
        >
          💖
        </motion.div>
      </div>

      {/* Primary Question */}
      <motion.h1
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display text-4xl sm:text-5xl font-extrabold text-stone-850 tracking-tight leading-none mb-4"
        style={{ textShadow: '0 2px 4px rgba(0,0,0,0.01)' }}
      >
        Will you go out on a <br />
        <span className="relative inline-block text-[#FF1493] mt-2">
          date with me?
          <span className="absolute -bottom-1.5 left-0 w-full h-2 bg-[#FFD1DC]/60 rounded-full -skew-x-12" />
        </span>
      </motion.h1>

      {/* Dynamically reacting subtext */}
      <motion.p
        key={noHoverCount}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-stone-500 max-w-sm text-base leading-relaxed mb-10 h-12 flex items-center justify-center font-sans px-2"
      >
        {playfulSubtitles[Math.min(noHoverCount, playfulSubtitles.length - 1)]}
      </motion.p>

      {/* Buttons Deck */}
      <div className="relative flex flex-col sm:flex-row items-center justify-center gap-6 w-full max-w-md">
        
        {/* YES BUTTON: Big, pulsing, exciting, triggers celebration */}
        <motion.button
          id="btn-yes-proposal"
          onClick={onYes}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.95 }}
          className="relative group overflow-hidden w-full sm:w-48 py-4.5 px-8 bg-gradient-to-r from-[#FF69B4] to-[#FF1493] text-white font-display font-black text-xl rounded-full shadow-xl shadow-[#FF1493]/20 hover:shadow-[#FF1493]/45 cursor-pointer transition-all duration-300 transform border-b-4 border-[#D81B60] active:border-b-0"
        >
          {/* Inner shiny glow */}
          <span className="absolute inset-0 w-full h-full bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out" />
          <span className="flex items-center justify-center gap-2">
            YES! 💍
          </span>
        </motion.button>

        {/* NO BUTTON: Escapes cursor and touch/tap interactions instantly */}
        <motion.button
          id="btn-no-proposal"
          onMouseEnter={(e) => handleNoButtonEscape(e)}
          onMouseMove={(e) => handleNoButtonEscape(e)}
          onTouchStart={(e) => handleNoButtonEscape(e)}
          onClick={(e) => handleNoButtonEscape(e)}
          animate={{ x: noButtonPos.x, y: noButtonPos.y }}
          transition={{ type: 'spring', stiffness: 350, damping: 20 }}
          className="w-full sm:w-40 py-4 px-8 bg-stone-100 hover:bg-stone-200 text-stone-500 font-display font-semibold text-lg rounded-full border border-stone-200 shadow-xs cursor-pointer flex items-center justify-center gap-1 select-none touch-none"
        >
          <span>No thanks</span>
          <Smile className="w-4 h-4 text-stone-400" />
        </motion.button>
      </div>

      {/* Decorative footer label */}
      <div className="mt-14 text-xs font-mono text-[#FF69B4] flex items-center gap-1">
        <span>Pressing YES unlocks magic planning tools ✨</span>
      </div>
    </div>
  );
}
