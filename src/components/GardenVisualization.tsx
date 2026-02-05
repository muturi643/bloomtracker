'use client';

import { motion } from 'framer-motion';

interface GardenProps {
  progress: number;
  isWilted?: boolean;
}

export function GardenVisualization({ progress, isWilted = false }: GardenProps) {
  // Stronger wilt effect: fade + grayscale + slight droop
  const wiltClass = isWilted 
    ? 'opacity-50 grayscale scale-95' 
    : 'opacity-100 scale-100';

  return (
    <div className={`relative w-full h-96 md:h-[600px] bg-gradient-to-b from-sky-300 to-sky-100 rounded-3xl overflow-hidden shadow-2xl transition-all duration-1000 ${wiltClass}`}>
      {/* Ground */}
      <div className="absolute bottom-0 w-full h-40 bg-green-400"></div>

      {/* Sun bounce */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
        className="absolute top-10 right-10 text-7xl"
      >
        ☀️
      </motion.div>

      {/* Central plant - grows with progress */}
      <div className="absolute bottom-32 left-1/2 -translate-x-1/2">
        <motion.div
          className="w-8 bg-green-800 rounded-t-full origin-bottom"
          animate={{ height: `${Math.max(40, progress * 4)}px` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
        {progress > 20 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-0 left-1/2 -translate-x-1/2 text-9xl"
          >
            🌿
          </motion.div>
        )}
        {progress > 60 && (
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1 }}
            className="absolute -top-20 left-1/2 -translate-x-1/2 text-9xl"
          >
            🌸
          </motion.div>
        )}
      </div>

      {/* Extra flora - now tied to progress for consistent growth */}
      {progress > 30 && <div className="absolute bottom-32 left-20 text-8xl">🌱</div>}
      {progress > 45 && <div className="absolute bottom-32 right-20 text-8xl">🌷</div>}
      {progress > 65 && <div className="absolute bottom-40 left-40 text-8xl">🌻</div>}
      {progress > 85 && (
        <motion.div
          animate={{ x: [0, 30, 0] }}
          transition={{ repeat: Infinity, duration: 8 }}
          className="absolute top-32 left-1/4 text-6xl"
        >
          🦋
        </motion.div>
      )}

      {/* Progress badge */}
      <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-8 py-5 rounded-2xl shadow-xl">
        <p className="text-3xl font-bold text-green-800">Garden Progress: {progress}%</p>
        {isWilted && <p className="text-red-600 text-lg mt-2">🌿 Wilting — log today to revive!</p>}
      </div>
    </div>
  );
}