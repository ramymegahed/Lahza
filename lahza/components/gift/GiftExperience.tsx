'use client';

import { useState, useCallback, useRef } from 'react';
import gsap from 'gsap';
import EntryScreen from './EntryScreen';
import NameScreen from './NameScreen';
import PhotosScreen from './PhotosScreen';
import InteractionScreen from './InteractionScreen';
import MessageScreen from './MessageScreen';
import ClosingScreen from './ClosingScreen';

export interface GiftData {
  recipientName: string;
  senderName: string;
  message: string;
  closingLine: string;
  photos: { id: string; cdnUrl: string }[];
}

interface GiftExperienceProps {
  gift: GiftData;
  isPreview?: boolean;
  onBack?: () => void;
}

type Step = 1 | 2 | 3 | 4 | 5 | 6;

const STEP_LABELS = ['Intro', 'Name', 'Photos', 'Moment', 'Message', 'Closing'];

export default function GiftExperience({ gift, isPreview, onBack }: GiftExperienceProps) {
  const [step, setStep] = useState<Step>(1);
  const [transitioning, setTransitioning] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const advance = useCallback(async () => {
    if (transitioning) return;
    setTransitioning(true);

    // Animate out current screen
    if (containerRef.current) {
      const currentScreen = containerRef.current.querySelector('.gift-screen.active');
      if (currentScreen) {
        await new Promise<void>((resolve) => {
          gsap.to(currentScreen, {
            opacity: 0,
            y: -24,
            duration: 0.4,
            ease: 'power2.in',
            onComplete: resolve,
          });
        });
      }
    }

    setStep((prev) => Math.min(prev + 1, 6) as Step);
    setTransitioning(false);
  }, [transitioning]);

  const hasSufficientPhotos = gift.photos.length > 0;

  return (
    <div className="gift-experience" ref={containerRef}>
      {/* Progress dots */}
      <div className="progress-dots" aria-label={`Step ${step} of 6`}>
        {STEP_LABELS.map((_, i) => (
          <div
            key={i}
            className={`progress-dot${step === i + 1 ? ' active' : ''}`}
            aria-hidden="true"
          />
        ))}
      </div>

      {/* Preview banner */}
      {isPreview && (
        <div className="preview-banner">
          <span className="preview-banner-label">Preview Mode</span>
          {onBack && (
            <button className="btn-ghost" onClick={onBack} style={{ padding: '0.35rem 1rem', fontSize: '0.78rem' }}>
              ← Back to editor
            </button>
          )}
        </div>
      )}

      {/* Screens — only one rendered at a time to avoid animation conflicts */}
      {step === 1 && <EntryScreen onNext={advance} />}
      {step === 2 && <NameScreen recipientName={gift.recipientName} onNext={advance} />}
      {step === 3 && hasSufficientPhotos && (
        <PhotosScreen photos={gift.photos} onNext={advance} />
      )}
      {(step === 3 && !hasSufficientPhotos) && (
        // Skip photos if none uploaded — advance automatically
        <>{advance()}</>
      )}
      {step === 4 && <InteractionScreen onTap={advance} />}
      {step === 5 && <MessageScreen message={gift.message} onNext={advance} />}
      {step === 6 && (
        <ClosingScreen
          senderName={gift.senderName}
          closingLine={gift.closingLine}
        />
      )}
    </div>
  );
}
