'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface EditingViewProps {
  imageData: string;
  onBack: () => void;
}

type LUT = 'none' | 'teal-orange' | 'filmic' | 'vintage' | 'bw';
type AspectRatio = '2.39:1' | '16:9' | '9:16' | '4:3' | '1:1';

export default function EditingView({ imageData, onBack }: EditingViewProps) {
  const [lut, setLut] = useState<LUT>('none');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [exposure, setExposure] = useState(0);
  const [contrast, setContrast] = useState(0);
  const [temperature, setTemperature] = useState(0);
  const [grain, setGrain] = useState(0);
  const [vignette, setVignette] = useState(0);
  const [showBefore, setShowBefore] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (imgRef.current && !imgRef.current.complete) {
      imgRef.current.src = imageData;
    }
  }, [imageData]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img || !img.complete) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    canvas.width = img.width;
    canvas.height = img.height;

    ctx.filter = `
      brightness(${1 + exposure / 2})
      contrast(${1 + contrast / 2})
      saturate(${1 + temperature / 3})
    `;

    ctx.drawImage(img, 0, 0);

    // Apply LUT simulation
    if (lut !== 'none') {
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      for (let i = 0; i < data.length; i += 4) {
        if (lut === 'teal-orange') {
          data[i] = Math.min(255, data[i] * 1.2); // More red
          data[i + 2] = Math.min(255, data[i + 2] * 1.3); // More blue
        } else if (lut === 'filmic') {
          const avg = (data[i] + data[i + 1] + data[i + 2]) / 3;
          data[i] = data[i] * 0.7 + avg * 0.3;
          data[i + 1] = data[i + 1] * 0.7 + avg * 0.3;
          data[i + 2] = data[i + 2] * 0.7 + avg * 0.3;
        } else if (lut === 'vintage') {
          data[i] = Math.min(255, data[i] * 1.1);
          data[i + 1] = Math.min(255, data[i + 1] * 0.95);
          data[i + 2] = Math.min(255, data[i + 2] * 0.8);
        } else if (lut === 'bw') {
          const gray = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
          data[i] = data[i + 1] = data[i + 2] = gray;
        }
      }

      ctx.putImageData(imageData, 0, 0);
    }

    // Apply grain
    if (grain > 0) {
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      for (let i = 0; i < data.length; i += 4) {
        const noise = (Math.random() - 0.5) * grain * 20;
        data[i] += noise;
        data[i + 1] += noise;
        data[i + 2] += noise;
      }

      ctx.putImageData(imageData, 0, 0);
    }

    // Apply vignette
    if (vignette > 0) {
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const maxDist = Math.sqrt(centerX ** 2 + centerY ** 2);

      const gradient = ctx.createRadialGradient(
        centerX,
        centerY,
        maxDist * 0.3,
        centerX,
        centerY,
        maxDist
      );

      gradient.addColorStop(0, `rgba(0, 0, 0, 0)`);
      gradient.addColorStop(1, `rgba(0, 0, 0, ${vignette})`);

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
  }, [exposure, contrast, temperature, lut, grain, vignette]);

  const handleAutoEdit = () => {
    setLut('filmic');
    setContrast(0.3);
    setExposure(0.2);
    setTemperature(0.1);
    setGrain(0.2);
    setVignette(0.3);
  };

  const handleExport = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = `cineveo-${Date.now()}.jpg`;
    link.href = canvas.toDataURL('image/jpeg', 0.95);
    link.click();
  };

  const aspectRatios: Record<AspectRatio, number> = {
    '2.39:1': 2.39,
    '16:9': 16 / 9,
    '9:16': 9 / 16,
    '4:3': 4 / 3,
    '1:1': 1,
  };

  return (
    <div className="relative flex-1 overflow-hidden bg-background">
      {/* Image Container */}
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div
          className="relative max-w-full max-h-full"
          style={{
            aspectRatio: aspectRatios[aspectRatio],
          }}
        >
          <img
            ref={imgRef}
            src={imageData}
            alt="Captured"
            className="hidden"
          />
          <canvas
            ref={canvasRef}
            className={`max-w-full max-h-full object-contain transition-opacity ${
              showBefore ? 'opacity-0' : 'opacity-100'
            }`}
          />
          {showBefore && (
            <img
              src={imageData}
              alt="Original"
              className="absolute inset-0 max-w-full max-h-full object-contain"
            />
          )}
        </div>
      </div>

      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between z-10 bg-gradient-to-b from-black/60 to-transparent">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center hover:bg-black/60 transition-colors"
          aria-label="Back"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <div className="flex gap-2">
          <button
            onMouseDown={() => setShowBefore(true)}
            onMouseUp={() => setShowBefore(false)}
            onMouseLeave={() => setShowBefore(false)}
            onTouchStart={() => setShowBefore(true)}
            onTouchEnd={() => setShowBefore(false)}
            className="px-4 py-2 bg-black/40 backdrop-blur-sm rounded-full text-sm font-medium hover:bg-black/60 transition-colors"
          >
            Compare
          </button>

          <button
            onClick={handleExport}
            className="px-4 py-2 bg-accent text-background rounded-full text-sm font-medium hover:bg-accentDark transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Export
          </button>
        </div>
      </div>

      {/* Controls Panel */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ y: 400 }}
            animate={{ y: 0 }}
            exit={{ y: 400 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-0 left-0 right-0 bg-black/90 backdrop-blur-xl border-t border-white/10 p-6 overflow-y-auto max-h-[60vh]"
          >
            {/* Auto Edit Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleAutoEdit}
              className="w-full mb-6 py-3 bg-accent text-background rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-accentDark transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              Auto Edit
            </motion.button>

            {/* LUT Presets */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-3">Color Grading</label>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {(['none', 'teal-orange', 'filmic', 'vintage', 'bw'] as const).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLut(l)}
                    className={`flex-shrink-0 px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                      lut === l
                        ? 'bg-accent text-background'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {l === 'none' && 'None'}
                    {l === 'teal-orange' && 'Teal & Orange'}
                    {l === 'filmic' && 'Filmic'}
                    {l === 'vintage' && 'Vintage'}
                    {l === 'bw' && 'B&W'}
                  </button>
                ))}
              </div>
            </div>

            {/* Aspect Ratio */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-3">Aspect Ratio</label>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {(['2.39:1', '16:9', '9:16', '4:3', '1:1'] as const).map((ar) => (
                  <button
                    key={ar}
                    onClick={() => setAspectRatio(ar)}
                    className={`flex-shrink-0 px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                      aspectRatio === ar
                        ? 'bg-accent text-background'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {ar}
                  </button>
                ))}
              </div>
            </div>

            {/* Sliders */}
            <div className="space-y-4">
              <SliderControl
                label="Exposure"
                value={exposure}
                onChange={setExposure}
                min={-1}
                max={1}
                step={0.01}
              />
              <SliderControl
                label="Contrast"
                value={contrast}
                onChange={setContrast}
                min={-1}
                max={1}
                step={0.01}
              />
              <SliderControl
                label="Temperature"
                value={temperature}
                onChange={setTemperature}
                min={-1}
                max={1}
                step={0.01}
              />
              <SliderControl
                label="Grain"
                value={grain}
                onChange={setGrain}
                min={0}
                max={1}
                step={0.01}
              />
              <SliderControl
                label="Vignette"
                value={vignette}
                onChange={setVignette}
                min={0}
                max={1}
                step={0.01}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Controls Button */}
      <button
        onClick={() => setShowControls(!showControls)}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center z-20 hover:bg-black/80 transition-colors"
        aria-label="Toggle controls"
      >
        <motion.svg
          animate={{ rotate: showControls ? 180 : 0 }}
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </motion.svg>
      </button>
    </div>
  );
}

interface SliderControlProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
}

function SliderControl({ label, value, onChange, min, max, step }: SliderControlProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-medium">{label}</label>
        <span className="text-xs text-accent font-mono">
          {value > 0 ? '+' : ''}{value.toFixed(2)}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer slider"
      />
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 16px;
          height: 16px;
          background: #23C7B6;
          border-radius: 50%;
          cursor: pointer;
        }
        .slider::-moz-range-thumb {
          width: 16px;
          height: 16px;
          background: #23C7B6;
          border-radius: 50%;
          border: none;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}
