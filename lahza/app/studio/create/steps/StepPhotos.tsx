'use client';

import { useGiftStore } from '@/store/useGiftStore';
import PhotoUploader from '@/components/studio/PhotoUploader';

interface StepPhotosProps {
  onNext: () => void;
  onBack: () => void;
}

export default function StepPhotos({ onNext, onBack }: StepPhotosProps) {
  const photos = useGiftStore((s) => s.draft.photos);

  return (
    <div>
      <h2 className="form-step-title">Add your photos</h2>
      <p className="form-step-subtitle">
        Upload up to 6 photos. They'll appear in a beautiful staggered grid.
      </p>

      <PhotoUploader />

      <div className="form-actions">
        <button id="step-photos-back-btn" className="btn-ghost" onClick={onBack}>
          ← Back
        </button>
        <button
          id="step-photos-next-btn"
          className="btn-primary"
          onClick={onNext}
          disabled={photos.length === 0}
        >
          Next: Message →
        </button>
      </div>
    </div>
  );
}
