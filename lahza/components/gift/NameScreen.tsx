'use client';

import { useEffect, useRef } from 'react';
import { animateNameScreen } from '@/lib/animations';

interface NameScreenProps {
  recipientName: string;
  onNext: () => void;
}

export default function NameScreen({ recipientName, onNext }: NameScreenProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) animateNameScreen(ref.current);
  }, []);

  return (
    <div className="gift-screen name-screen" ref={ref}>
      <div className="bg-radial-accent bg-radial-1" />

      <p className="name-label">This is for</p>
      <h1 className="name-display">{recipientName}</h1>
      <div className="name-divider" />

      <button
        id="name-continue-btn"
        className="btn-primary"
        onClick={onNext}
        aria-label="Continue to photos"
        style={{ marginTop: 'var(--space-xl)' }}
      >
        Continue
      </button>
    </div>
  );
}
