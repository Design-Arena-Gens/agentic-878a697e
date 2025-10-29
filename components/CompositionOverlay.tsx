'use client';

import { motion } from 'framer-motion';

interface CompositionOverlayProps {
  type: 'thirds' | 'golden';
  score: 'optimal' | 'slight' | 'incorrect';
}

export default function CompositionOverlay({ type, score }: CompositionOverlayProps) {
  const getColor = () => {
    switch (score) {
      case 'optimal':
        return '#4ADE80';
      case 'slight':
        return '#FBBF24';
      case 'incorrect':
        return '#EF4444';
      default:
        return '#4ADE80';
    }
  };

  const color = getColor();

  if (type === 'thirds') {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        className="absolute inset-0 pointer-events-none"
      >
        {/* Vertical lines */}
        <div
          className="absolute left-1/3 top-0 bottom-0 w-px"
          style={{ backgroundColor: color }}
        />
        <div
          className="absolute left-2/3 top-0 bottom-0 w-px"
          style={{ backgroundColor: color }}
        />
        {/* Horizontal lines */}
        <div
          className="absolute top-1/3 left-0 right-0 h-px"
          style={{ backgroundColor: color }}
        />
        <div
          className="absolute top-2/3 left-0 right-0 h-px"
          style={{ backgroundColor: color }}
        />
        {/* Corner markers */}
        {[
          { top: 'calc(33.33% - 8px)', left: 'calc(33.33% - 8px)' },
          { top: 'calc(33.33% - 8px)', left: 'calc(66.67% - 8px)' },
          { top: 'calc(66.67% - 8px)', left: 'calc(33.33% - 8px)' },
          { top: 'calc(66.67% - 8px)', left: 'calc(66.67% - 8px)' },
        ].map((pos, i) => (
          <div
            key={i}
            className="absolute w-4 h-4 rounded-full border-2"
            style={{
              borderColor: color,
              top: pos.top,
              left: pos.left,
            }}
          />
        ))}
      </motion.div>
    );
  }

  if (type === 'golden') {
    const goldenRatio = 0.618;
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        className="absolute inset-0 pointer-events-none"
      >
        {/* Golden ratio lines */}
        <div
          className="absolute top-0 bottom-0 w-px"
          style={{ backgroundColor: color, left: `${goldenRatio * 100}%` }}
        />
        <div
          className="absolute top-0 bottom-0 w-px"
          style={{ backgroundColor: color, left: `${(1 - goldenRatio) * 100}%` }}
        />
        <div
          className="absolute left-0 right-0 h-px"
          style={{ backgroundColor: color, top: `${goldenRatio * 100}%` }}
        />
        <div
          className="absolute left-0 right-0 h-px"
          style={{ backgroundColor: color, top: `${(1 - goldenRatio) * 100}%` }}
        />
      </motion.div>
    );
  }

  return null;
}
