'use client';

import { motion } from 'framer-motion';

interface LeftControlsProps {
  flash: 'off' | 'on' | 'auto';
  timer: 0 | 3 | 10;
  aspectRatio: '16:9' | '4:3' | '1:1' | '2.39:1';
  onFlashChange: (flash: 'off' | 'on' | 'auto') => void;
  onTimerChange: (timer: 0 | 3 | 10) => void;
  onAspectRatioChange: (ratio: '16:9' | '4:3' | '1:1' | '2.39:1') => void;
}

export default function LeftControls({
  flash,
  timer,
  aspectRatio,
  onFlashChange,
  onTimerChange,
  onAspectRatioChange,
}: LeftControlsProps) {
  const cycleFlash = () => {
    const modes: Array<'off' | 'on' | 'auto'> = ['off', 'auto', 'on'];
    const currentIndex = modes.indexOf(flash);
    onFlashChange(modes[(currentIndex + 1) % modes.length]);
  };

  const cycleTimer = () => {
    const timers: Array<0 | 3 | 10> = [0, 3, 10];
    const currentIndex = timers.indexOf(timer);
    onTimerChange(timers[(currentIndex + 1) % timers.length]);
  };

  const cycleAspectRatio = () => {
    const ratios: Array<'16:9' | '4:3' | '1:1' | '2.39:1'> = ['16:9', '4:3', '1:1', '2.39:1'];
    const currentIndex = ratios.indexOf(aspectRatio);
    onAspectRatioChange(ratios[(currentIndex + 1) % ratios.length]);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.24, delay: 0.1 }}
      className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-10"
    >
      {/* Flash */}
      <button
        onClick={cycleFlash}
        className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-center hover:bg-black/60 transition-colors"
        aria-label="Flash"
      >
        {flash === 'off' && (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            <line x1="3" y1="21" x2="21" y2="3" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
          </svg>
        )}
        {flash === 'on' && (
          <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        )}
        {flash === 'auto' && (
          <div className="relative">
            <svg className="w-6 h-6 text-warning" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 text-[8px] font-bold">A</span>
          </div>
        )}
      </button>

      {/* Timer */}
      <button
        onClick={cycleTimer}
        className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-center hover:bg-black/60 transition-colors"
        aria-label="Timer"
      >
        <div className="relative">
          <svg className={`w-6 h-6 ${timer > 0 ? 'text-accent' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {timer > 0 && (
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 text-[10px] font-bold text-accent">
              {timer}s
            </span>
          )}
        </div>
      </button>

      {/* Aspect Ratio */}
      <button
        onClick={cycleAspectRatio}
        className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-center hover:bg-black/60 transition-colors"
        aria-label="Aspect Ratio"
      >
        <div className="flex flex-col items-center justify-center">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5z" />
          </svg>
          <span className="text-[8px] font-bold mt-0.5">{aspectRatio}</span>
        </div>
      </button>

      {/* Stabilization */}
      <button
        className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-center hover:bg-black/60 transition-colors"
        aria-label="Stabilization"
      >
        <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      </button>
    </motion.div>
  );
}
