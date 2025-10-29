'use client';

import { motion } from 'framer-motion';
import type { CameraMode } from '@/app/page';

interface BottomNavProps {
  mode: CameraMode;
  onModeChange: (mode: CameraMode) => void;
  onCapture: (imageData: string) => void;
}

export default function BottomNav({ mode, onModeChange, onCapture }: BottomNavProps) {
  const handleShutterClick = () => {
    // Create a demo gradient image
    const canvas = document.createElement('canvas');
    canvas.width = 1920;
    canvas.height = 1080;
    const ctx = canvas.getContext('2d');

    if (ctx) {
      // Create gradient
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, '#1e3a8a');
      gradient.addColorStop(0.5, '#7c3aed');
      gradient.addColorStop(1, '#ec4899');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Add some text
      ctx.fillStyle = 'white';
      ctx.font = '48px Inter';
      ctx.textAlign = 'center';
      ctx.fillText('CineVeo AI Demo Photo', canvas.width / 2, canvas.height / 2);
      ctx.font = '24px Inter';
      ctx.fillText(new Date().toLocaleString(), canvas.width / 2, canvas.height / 2 + 50);

      const imageData = canvas.toDataURL('image/jpeg', 0.95);
      onCapture(imageData);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24 }}
      className="absolute bottom-0 left-0 right-0 pb-8 pt-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent backdrop-blur-sm"
    >
      <div className="flex items-center justify-around px-8">
        {/* Gallery Preview */}
        <button
          className="w-12 h-12 rounded-lg bg-white/10 border border-white/20 overflow-hidden hover:scale-110 transition-transform"
          aria-label="Gallery"
        >
          <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500" />
        </button>

        {/* Shutter Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleShutterClick}
          className="relative w-20 h-20 rounded-full bg-white/10 border-4 border-white flex items-center justify-center hover:border-accent transition-colors"
          aria-label="Capture"
        >
          <div className={`w-16 h-16 rounded-full ${mode === 'video' ? 'rounded-lg' : ''} bg-white transition-all`} />
        </motion.button>

        {/* Mode Selector */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex gap-2 px-3 py-2 bg-black/60 backdrop-blur-sm rounded-full">
            {(['auto', 'pro', 'video'] as const).map((m) => (
              <button
                key={m}
                onClick={() => onModeChange(m)}
                className={`px-3 py-1 text-xs font-medium uppercase tracking-wider rounded-full transition-all ${
                  mode === m
                    ? 'bg-accent text-background'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
