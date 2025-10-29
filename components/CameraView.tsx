'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CompositionOverlay from './CompositionOverlay';
import TopBar from './TopBar';
import LeftControls from './LeftControls';
import RightControls from './RightControls';
import ProModePanel from './ProModePanel';
import type { CameraMode } from '@/app/page';

interface CameraViewProps {
  mode: CameraMode;
  onCapture: (imageData: string) => void;
}

export default function CameraView({ mode, onCapture }: CameraViewProps) {
  const [aiEnabled, setAiEnabled] = useState(true);
  const [overlayType, setOverlayType] = useState<'thirds' | 'golden' | 'none'>('thirds');
  const [compositionScore, setCompositionScore] = useState<'optimal' | 'slight' | 'incorrect'>('optimal');
  const [sceneType, setSceneType] = useState<string>('Landscape');
  const [flash, setFlash] = useState<'off' | 'on' | 'auto'>('off');
  const [timer, setTimer] = useState<0 | 3 | 10>(0);
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '4:3' | '1:1' | '2.39:1'>('16:9');
  const [zoom, setZoom] = useState(1);
  const [exposure, setExposure] = useState(0);
  const [showProPanel, setShowProPanel] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment', width: 1920, height: 1080 }
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.log('Camera access not available, using demo mode');
      }
    };

    startCamera();

    return () => {
      if (videoRef.current?.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach(track => track.stop());
      }
    };
  }, []);

  useEffect(() => {
    if (aiEnabled) {
      const interval = setInterval(() => {
        const scores: Array<'optimal' | 'slight' | 'incorrect'> = ['optimal', 'slight', 'incorrect'];
        setCompositionScore(scores[Math.floor(Math.random() * scores.length)]);

        const scenes = ['Landscape', 'Portrait', 'Macro', 'Night', 'Action', 'Architecture'];
        setSceneType(scenes[Math.floor(Math.random() * scenes.length)]);
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [aiEnabled]);

  const handleCapture = () => {
    if (canvasRef.current && videoRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;

      canvas.width = video.videoWidth || 1920;
      canvas.height = video.videoHeight || 1080;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageData = canvas.toDataURL('image/jpeg', 0.95);
        onCapture(imageData);
      }
    }
  };

  useEffect(() => {
    setShowProPanel(mode === 'pro');
  }, [mode]);

  return (
    <div className="relative flex-1 overflow-hidden">
      {/* Video Feed */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          transform: `scale(${zoom})`,
          filter: `brightness(${1 + exposure / 2})`,
        }}
      />

      {/* Demo Placeholder if camera not available */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-slate-800 via-slate-900 to-black flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="text-6xl">📷</div>
          <p className="text-white/50 text-sm">Camera View</p>
          <p className="text-white/30 text-xs px-4">Demo mode - Camera access may be restricted in browser</p>
        </div>
      </div>

      {/* Hidden canvas for capture */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Top Bar */}
      <TopBar
        sceneType={aiEnabled ? sceneType : undefined}
        battery={87}
        storage={45}
      />

      {/* Composition Overlay */}
      {aiEnabled && overlayType !== 'none' && (
        <CompositionOverlay
          type={overlayType}
          score={compositionScore}
        />
      )}

      {/* Left Controls */}
      <LeftControls
        flash={flash}
        timer={timer}
        aspectRatio={aspectRatio}
        onFlashChange={setFlash}
        onTimerChange={setTimer}
        onAspectRatioChange={setAspectRatio}
      />

      {/* Right Controls */}
      <RightControls
        exposure={exposure}
        zoom={zoom}
        aiEnabled={aiEnabled}
        onExposureChange={setExposure}
        onZoomChange={setZoom}
        onAiToggle={() => setAiEnabled(!aiEnabled)}
        onOverlayChange={setOverlayType}
      />

      {/* Pro Mode Panel */}
      <AnimatePresence>
        {showProPanel && (
          <ProModePanel onClose={() => setShowProPanel(false)} />
        )}
      </AnimatePresence>

      {/* Mode Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute top-20 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/40 backdrop-blur-sm rounded-full"
      >
        <p className="text-xs font-medium uppercase tracking-wider">
          {mode === 'auto' && 'Auto Mode'}
          {mode === 'pro' && 'Pro Mode'}
          {mode === 'video' && 'Video Mode'}
        </p>
      </motion.div>

      {/* AI Feedback Toast */}
      <AnimatePresence>
        {aiEnabled && compositionScore === 'optimal' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.18 }}
            className="absolute top-32 left-1/2 -translate-x-1/2 px-4 py-2 bg-success/20 border border-success/50 backdrop-blur-sm rounded-lg"
          >
            <p className="text-xs font-medium text-success">Perfect Composition</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
