'use client';

import { useEffect, useRef } from 'react';
import { animateInteractionScreen, animateOrbTap } from '@/lib/animations';

interface InteractionScreenProps {
  onTap: () => void;
}

export default function InteractionScreen({ onTap }: InteractionScreenProps) {
  const ref = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) animateInteractionScreen(ref.current);
  }, []);

  const handleTap = () => {
    if (orbRef.current) animateOrbTap(orbRef.current);
    // Haptic feedback on mobile
    if (navigator.vibrate) navigator.vibrate(30);
    setTimeout(onTap, 350);
  };

  return (
    <div className="gift-screen interaction-screen" ref={ref}>
      <div className="bg-radial-accent bg-radial-1" style={{ top: '-50px', right: '-50px' }} />

      <p className="interaction-prompt">Your message awaits</p>

      <div
        id="interaction-orb"
        className="interaction-orb"
        ref={orbRef}
        onClick={handleTap}
        role="button"
        tabIndex={0}
        aria-label="Tap to reveal your message"
        onKeyDown={(e) => e.key === 'Enter' && handleTap()}
      >
        <div className="orb-rings">
          <div className="orb-ring" />
          <div className="orb-ring" />
          <div className="orb-ring" />
        </div>
        <div className="orb-core">🌸</div>
      </div>

      <p className="tap-label">Tap here</p>
    </div>
  );
}
