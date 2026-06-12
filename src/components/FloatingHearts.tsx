import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface HeartParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  emoji: string;
  angle: number;
}

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<HeartParticle[]>([]);

  // Periodically generate romantic background floating emojis
  useEffect(() => {
    const emojis = ['💖', '💕', '🧡', '💛', '🌸', '✨', '🌹', '💘', '🧸'];
    let counter = 0;

    const interval = setInterval(() => {
      const id = ++counter;
      const x = Math.random() * 100; // raw percentage across screen width
      const size = Math.random() * 20 + 16; // 16px to 36px
      const emoji = emojis[Math.floor(Math.random() * emojis.length)];
      
      setHearts((prev) => [
        ...prev,
        { id, x, y: 110, size, emoji, angle: (Math.random() - 0.5) * 30 }
      ]);

      // Keep array small to avoid memory issues
      setHearts((prev) => prev.filter((h) => h.y > -20));
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  // Update position or remove items
  useEffect(() => {
    const animationFrame = requestAnimationFrame(function update() {
      setHearts((prev) =>
        prev
          .map((h) => ({ ...h, y: h.y - 0.8 }))
          .filter((h) => h.y > -20)
      );
      requestAnimationFrame(update);
    });

    return () => cancelAnimationFrame(animationFrame);
  }, []);

  // Capture user clicks to spawn immediate customized spark bursts!
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      // Find element or button that has click logic, but spawn anyway for delightful response
      const heartsToSpawn = 5;
      const burstEmojis = ['💖', '✨', '💕', '💘'];
      
      const newHearts = Array.from({ length: heartsToSpawn }).map((_, i) => ({
        id: Date.now() + Math.random() + i,
        // Calculate viewport percentage
        x: (e.clientX / window.innerWidth) * 100 + (Math.random() - 0.5) * 6,
        y: (e.clientY / window.innerHeight) * 100,
        size: Math.random() * 15 + 18,
        emoji: burstEmojis[Math.floor(Math.random() * burstEmojis.length)],
        angle: (Math.random() - 0.5) * 60
      }));

      setHearts((prev) => [...prev, ...newHearts]);
    };

    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: [0, 1, 1, 0], scale: 1, rotate: heart.angle }}
            exit={{ opacity: 0 }}
            transition={{ duration: 4, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              left: `${heart.x}%`,
              top: `${heart.y}%`,
              fontSize: `${heart.size}px`,
              textShadow: '0 4px 8px rgba(0,0,0,0.04)',
            }}
          >
            {heart.emoji}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
