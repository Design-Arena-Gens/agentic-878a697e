'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface ProModePanelProps {
  onClose: () => void;
}

export default function ProModePanel({ onClose }: ProModePanelProps) {
  const [iso, setIso] = useState(400);
  const [aperture, setAperture] = useState(2.8);
  const [shutter, setShutter] = useState(125);
  const [wb, setWb] = useState(5500);

  const aiSuggestions = {
    iso: 800,
    aperture: 2.2,
    shutter: 250,
    wb: 5200,
    reason: 'Low-light scene detected. Higher ISO and faster shutter recommended.',
  };

  const applyAiSuggestions = () => {
    setIso(aiSuggestions.iso);
    setAperture(aiSuggestions.aperture);
    setShutter(aiSuggestions.shutter);
    setWb(aiSuggestions.wb);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="absolute bottom-20 left-4 right-4 bg-black/80 backdrop-blur-xl rounded-2xl border border-white/10 p-6 z-20"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold">Pro Mode Controls</h2>
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          aria-label="Close"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* AI Suggestion Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-6 p-4 bg-accent/10 border border-accent/30 rounded-xl"
      >
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            <span className="text-sm font-medium text-accent">AI Suggestion</span>
          </div>
          <button
            onClick={applyAiSuggestions}
            className="px-3 py-1 bg-accent text-background text-xs font-medium rounded-full hover:bg-accentDark transition-colors"
          >
            Apply
          </button>
        </div>
        <p className="text-xs text-white/70">{aiSuggestions.reason}</p>
      </motion.div>

      {/* Controls Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* ISO */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">ISO</label>
            <span className="text-xs text-accent font-mono">{iso}</span>
          </div>
          <input
            type="range"
            min="100"
            max="6400"
            step="100"
            value={iso}
            onChange={(e) => setIso(parseInt(e.target.value))}
            className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-[10px] text-white/40">
            <span>100</span>
            <span>6400</span>
          </div>
        </div>

        {/* Aperture */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Aperture</label>
            <span className="text-xs text-accent font-mono">f/{aperture}</span>
          </div>
          <input
            type="range"
            min="1.4"
            max="16"
            step="0.1"
            value={aperture}
            onChange={(e) => setAperture(parseFloat(e.target.value))}
            className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-[10px] text-white/40">
            <span>f/1.4</span>
            <span>f/16</span>
          </div>
        </div>

        {/* Shutter Speed */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Shutter</label>
            <span className="text-xs text-accent font-mono">1/{shutter}</span>
          </div>
          <input
            type="range"
            min="30"
            max="8000"
            step="10"
            value={shutter}
            onChange={(e) => setShutter(parseInt(e.target.value))}
            className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-[10px] text-white/40">
            <span>1/30</span>
            <span>1/8000</span>
          </div>
        </div>

        {/* White Balance */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">WB</label>
            <span className="text-xs text-accent font-mono">{wb}K</span>
          </div>
          <input
            type="range"
            min="2000"
            max="10000"
            step="100"
            value={wb}
            onChange={(e) => setWb(parseInt(e.target.value))}
            className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-[10px] text-white/40">
            <span>2000K</span>
            <span>10000K</span>
          </div>
        </div>
      </div>

      {/* Histogram Placeholder */}
      <div className="mt-6 h-20 bg-white/5 rounded-lg flex items-center justify-center border border-white/10">
        <span className="text-xs text-white/40">Histogram Preview</span>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 14px;
          height: 14px;
          background: #23C7B6;
          border-radius: 50%;
          cursor: pointer;
        }
        .slider::-moz-range-thumb {
          width: 14px;
          height: 14px;
          background: #23C7B6;
          border-radius: 50%;
          border: none;
          cursor: pointer;
        }
      `}</style>
    </motion.div>
  );
}
