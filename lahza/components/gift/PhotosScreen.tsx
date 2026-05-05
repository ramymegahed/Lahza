'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { animatePhotosScreen } from '@/lib/animations';

interface Photo {
  id: string;
  cdnUrl: string;
}

interface PhotosScreenProps {
  photos: Photo[];
  onNext: () => void;
}

export default function PhotosScreen({ photos, onNext }: PhotosScreenProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    if (ref.current) animatePhotosScreen(ref.current);
  }, []);

  return (
    <>
      <div className="gift-screen photos-screen" ref={ref}>
        <p className="photos-header">
          A few moments, captured with love
        </p>

        <div className="photos-grid">
          {photos.map((photo, i) => (
            <div
              key={photo.id}
              className="photo-item"
              onClick={() => setLightbox(photo.cdnUrl)}
              style={{ cursor: 'pointer' }}
            >
              <Image
                src={photo.cdnUrl}
                alt={`Memory ${i + 1}`}
                fill
                sizes="(max-width: 560px) 33vw, 186px"
                style={{ objectFit: 'cover' }}
                priority={i < 2}
              />
            </div>
          ))}
        </div>

        <button
          id="photos-see-more-btn"
          className="btn-primary"
          onClick={onNext}
          style={{ marginTop: 'var(--space-lg)' }}
          aria-label="Continue to interactive moment"
        >
          See more &nbsp;→
        </button>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.92)',
            zIndex: 200,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'zoom-out',
            padding: '1rem',
          }}
        >
          <img
            src={lightbox}
            alt="Full photo"
            style={{
              maxWidth: '90vw',
              maxHeight: '90dvh',
              objectFit: 'contain',
              borderRadius: '0.75rem',
            }}
          />
        </div>
      )}
    </>
  );
}
