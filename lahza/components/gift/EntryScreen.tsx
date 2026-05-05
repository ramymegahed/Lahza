'use client';

import { useEffect, useRef } from 'react';
import { animateEntryScreen } from '@/lib/animations';

interface EntryScreenProps {
  onNext: () => void;
}

export default function EntryScreen({ onNext }: EntryScreenProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) animateEntryScreen(ref.current);
  }, []);

  return (
    <div className="gift-screen entry-screen active" ref={ref}>
      {/* Ambient background glows */}
      <div className="bg-radial-accent bg-radial-1" />
      <div className="bg-radial-accent bg-radial-2" />

      <span className="entry-sparkle" aria-hidden="true">✦</span>

      <div>
        <h1 className="entry-headline">
          Something was made<br />
          <em>for you</em>
        </h1>
        <p className="entry-sub">A personal gift · Just for you</p>
      </div>

      <button
        id="entry-open-btn"
        className="btn-primary"
        onClick={onNext}
        aria-label="Open your gift"
      >
        Open it &nbsp;→
      </button>
    </div>
  );
}
