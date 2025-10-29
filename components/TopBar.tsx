'use client';

import { motion } from 'framer-motion';

interface TopBarProps {
  sceneType?: string;
  battery: number;
  storage: number;
}

export default function TopBar({ sceneType, battery, storage }: TopBarProps) {
  return (
    <div className="absolute top-0 left-0 right-0 p-4 flex items-start justify-between z-10">
      {/* Scene Tag */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.24 }}
        className="flex items-center gap-2 px-3 py-1.5 bg-black/40 backdrop-blur-sm rounded-full"
      >
        <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
        <span className="text-xs font-medium">{sceneType || 'Auto'}</span>
      </motion.div>

      {/* Status Icons */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.24 }}
        className="flex items-center gap-3"
      >
        {/* Storage */}
        <div className="flex items-center gap-1.5 px-2 py-1 bg-black/40 backdrop-blur-sm rounded-full">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
          </svg>
          <span className="text-xs font-medium">{storage}%</span>
        </div>

        {/* Battery */}
        <div className="flex items-center gap-1.5 px-2 py-1 bg-black/40 backdrop-blur-sm rounded-full">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
          </svg>
          <span className="text-xs font-medium">{battery}%</span>
        </div>
      </motion.div>
    </div>
  );
}
