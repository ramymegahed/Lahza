'use client';

import { useEffect, useRef } from 'react';
import { animateClosingScreen } from '@/lib/animations';

interface ClosingScreenProps {
  senderName: string;
  closingLine: string;
}

export default function ClosingScreen({ senderName, closingLine }: ClosingScreenProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) animateClosingScreen(ref.current);
  }, []);

  return (
    <div className="gift-screen closing-screen" ref={ref}>
      <div className="bg-radial-accent bg-radial-1" />
      <div className="bg-radial-accent bg-radial-2" />

      <p className="closing-from-label">With love, from</p>
      <h1 className="closing-sender">{senderName}</h1>
      {closingLine && (
        <p className="closing-line">{closingLine}</p>
      )}

      <div className="closing-emblem">Lahza</div>
    </div>
  );
}
