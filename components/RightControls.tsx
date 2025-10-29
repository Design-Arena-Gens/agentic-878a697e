'use client';

import { motion } from 'framer-motion';

interface RightControlsProps {
  exposure: number;
  zoom: number;
  aiEnabled: boolean;
  onExposureChange: (exposure: number) => void;
  onZoomChange: (zoom: number) => void;
  onAiToggle: () => void;
  onOverlayChange: (type: 'thirds' | 'golden' | 'none') => void;
}

export default function RightControls({
  exposure,
  zoom,
  aiEnabled,
  onExposureChange,
  onZoomChange,
  onAiToggle,
  onOverlayChange,
}: RightControlsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.24, delay: 0.1 }}
      className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-6 z-10"
    >
      {/* AI Toggle */}
      <button
        onClick={onAiToggle}
        className={`w-12 h-12 rounded-full backdrop-blur-sm border flex items-center justify-center transition-all ${
          aiEnabled
            ? 'bg-accent/20 border-accent text-accent'
            : 'bg-black/40 border-white/10 text-white'
        }`}
        aria-label="AI Assistance"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      </button>

      {/* Zoom Slider */}
      <div className="flex flex-col items-center gap-2">
        <div className="px-2 py-1 bg-black/40 backdrop-blur-sm rounded-full">
          <span className="text-xs font-medium">{zoom.toFixed(1)}x</span>
        </div>
        <div className="relative h-32 w-12 flex items-center justify-center">
          <div className="absolute h-full w-1 bg-white/10 rounded-full" />
          <input
            type="range"
            min="1"
            max="5"
            step="0.1"
            value={zoom}
            onChange={(e) => onZoomChange(parseFloat(e.target.value))}
            className="absolute h-32 w-12 appearance-none bg-transparent cursor-pointer zoom-slider"
            style={{
              writingMode: 'vertical-lr',
              direction: 'rtl',
            }}
            aria-label="Zoom"
          />
          <div
            className="absolute w-3 h-3 rounded-full bg-accent pointer-events-none transition-all"
            style={{
              bottom: `${((zoom - 1) / 4) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Exposure Slider */}
      <div className="flex flex-col items-center gap-2">
        <div className="px-2 py-1 bg-black/40 backdrop-blur-sm rounded-full">
          <span className="text-xs font-medium">{exposure > 0 ? '+' : ''}{exposure.toFixed(1)}</span>
        </div>
        <div className="relative h-32 w-12 flex items-center justify-center">
          <div className="absolute h-full w-1 bg-white/10 rounded-full" />
          <div className="absolute h-px w-3 bg-white/30 top-1/2" />
          <input
            type="range"
            min="-2"
            max="2"
            step="0.1"
            value={exposure}
            onChange={(e) => onExposureChange(parseFloat(e.target.value))}
            className="absolute h-32 w-12 appearance-none bg-transparent cursor-pointer zoom-slider"
            style={{
              writingMode: 'vertical-lr',
              direction: 'rtl',
            }}
            aria-label="Exposure"
          />
          <div
            className="absolute w-3 h-3 rounded-full bg-accent pointer-events-none transition-all"
            style={{
              bottom: `${((exposure + 2) / 4) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Grid Toggle */}
      <button
        onClick={() => onOverlayChange('thirds')}
        className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-center hover:bg-black/60 transition-colors"
        aria-label="Grid Overlay"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1v-3z" />
        </svg>
      </button>

      <style jsx>{`
        .zoom-slider::-webkit-slider-thumb {
          appearance: none;
          width: 12px;
          height: 12px;
          background: transparent;
          cursor: pointer;
        }
        .zoom-slider::-moz-range-thumb {
          width: 12px;
          height: 12px;
          background: transparent;
          border: none;
          cursor: pointer;
        }
      `}</style>
    </motion.div>
  );
}
