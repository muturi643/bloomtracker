'use client';

import { motion } from 'framer-motion';

interface GardenProps {
  progress: number;
  habitsCount: number;
}

export function GardenVisualization({ progress, habitsCount }: GardenProps) {
  return (
    <div className="relative w-full h-96 md:h-[600px] bg-gradient-to-b from-sky-300 to-sky-100 rounded-3xl overflow-hidden shadow-2xl">
      <div className="absolute bottom-0 w-full h-40 bg-green-400"></div>

      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
        className="absolute top-10 right-10 text-7xl"
      >
        ☀️
      </motion.div>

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

      {habitsCount > 3 && <div className="absolute bottom-32 left-20 text-8xl">🌱</div>}
      {habitsCount > 6 && <div className="absolute bottom-32 right-20 text-8xl">🌷</div>}
      {habitsCount > 9 && <div className="absolute bottom-40 left-40 text-8xl">🌻</div>}
      {habitsCount > 12 && (
        <motion.div
          animate={{ x: [0, 30, 0] }}
          transition={{ repeat: Infinity, duration: 8 }}
          className="absolute top-32 left-1/4 text-6xl"
        >
          🦋
        </motion.div>
      )}

      <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-8 py-5 rounded-2xl shadow-xl">
        <p className="text-3xl font-bold text-green-800">Progress: {progress}%</p>
        <p className="text-xl text-green-600">Habits Planted: {habitsCount}</p>
      </div>
    </div>
  );
}