'use client';

import { useEffect, useRef } from 'react';
import { animateMessageReveal } from '@/lib/animations';

interface MessageScreenProps {
  message: string;
  onNext: () => void;
}

export default function MessageScreen({ message, onNext }: MessageScreenProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Split message into lines/paragraphs
  const lines = message.split('\n').filter((l) => l.trim().length > 0);

  useEffect(() => {
    if (ref.current) {
      const lineEls = ref.current.querySelectorAll('.message-line');
      animateMessageReveal(lineEls);
    }
  }, []);

  return (
    <div className="gift-screen message-screen" ref={ref}>
      <div className="message-card">
        {lines.map((line, i) => (
          <p key={i} className="message-line">
            {line}
          </p>
        ))}
      </div>

      <button
        id="message-continue-btn"
        className="btn-ghost"
        onClick={onNext}
        aria-label="Continue to closing"
        style={{ marginTop: 'var(--space-sm)' }}
      >
        Continue &nbsp;→
      </button>
    </div>
  );
}
