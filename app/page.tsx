'use client';

import { useState } from 'react';
import CameraView from '@/components/CameraView';
import EditingView from '@/components/EditingView';
import BottomNav from '@/components/BottomNav';

export type AppMode = 'camera' | 'edit';
export type CameraMode = 'auto' | 'pro' | 'video';

export default function Home() {
  const [appMode, setAppMode] = useState<AppMode>('camera');
  const [cameraMode, setCameraMode] = useState<CameraMode>('auto');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  const handleCapture = (imageData: string) => {
    setCapturedImage(imageData);
    setAppMode('edit');
  };

  const handleBackToCamera = () => {
    setAppMode('camera');
    setCapturedImage(null);
  };

  return (
    <main className="h-screen w-screen bg-background flex flex-col overflow-hidden">
      {appMode === 'camera' ? (
        <CameraView
          mode={cameraMode}
          onCapture={handleCapture}
        />
      ) : (
        <EditingView
          imageData={capturedImage!}
          onBack={handleBackToCamera}
        />
      )}

      {appMode === 'camera' && (
        <BottomNav
          mode={cameraMode}
          onModeChange={setCameraMode}
          onCapture={handleCapture}
        />
      )}
    </main>
  );
}
