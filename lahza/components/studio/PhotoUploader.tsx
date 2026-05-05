'use client';

import { useRef } from 'react';
import { useGiftStore } from '@/store/useGiftStore';
import type { PhotoDraft } from '@/store/useGiftStore';
import { nanoid } from 'nanoid';

const MAX_PHOTOS = 6;

/**
 * Compress and resize image client-side before upload.
 * Returns a Blob in WebP format, max 1200×1200, max 800KB.
 */
async function compressImage(file: File): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const MAX = 1200;
      const scale = Math.min(1, MAX / Math.max(img.width, img.height));
      const w = Math.round(img.width * scale);
      const h = Math.round(img.height * scale);

      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);

      canvas.toBlob(
        (blob) => {
          if (blob) resolve(blob);
          else reject(new Error('Compression failed'));
        },
        'image/webp',
        0.82
      );
    };
    img.onerror = reject;
    img.src = url;
  });
}

export default function PhotoUploader() {
  const photos = useGiftStore((s) => s.draft.photos);
  const addPhoto = useGiftStore((s) => s.addPhoto);
  const removePhoto = useGiftStore((s) => s.removePhoto);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = async (files: FileList | null) => {
    if (!files) return;
    const remaining = MAX_PHOTOS - photos.length;
    const toProcess = Array.from(files).slice(0, remaining);

    for (const file of toProcess) {
      try {
        const compressed = await compressImage(file);
        const previewUrl = URL.createObjectURL(compressed);
        const photo: PhotoDraft = {
          id: nanoid(),
          previewUrl,
          file: new File([compressed], `${nanoid()}.webp`, { type: 'image/webp' }),
        };
        addPhoto(photo);
      } catch {
        console.error('Failed to compress image');
      }
    }
  };

  const slots = Array.from({ length: MAX_PHOTOS });

  return (
    <div>
      <div className="photo-uploader">
        {slots.map((_, i) => {
          const photo = photos[i];
          return (
            <div
              key={i}
              className="photo-slot"
              onClick={() => !photo && inputRef.current?.click()}
              title={photo ? 'Click to remove' : 'Add photo'}
            >
              {photo ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo.previewUrl} alt={`Photo ${i + 1}`} />
                  <button
                    className="photo-slot-remove"
                    onClick={(e) => {
                      e.stopPropagation();
                      removePhoto(photo.id);
                    }}
                    aria-label={`Remove photo ${i + 1}`}
                  >
                    ×
                  </button>
                </>
              ) : (
                <>
                  <span className="photo-slot-icon">＋</span>
                  <span className="photo-slot-label">Photo {i + 1}</span>
                </>
              )}
            </div>
          );
        })}
      </div>

      <p className="photo-count-badge">
        {photos.length} / {MAX_PHOTOS} photos added
        {photos.length < 1 && ' · At least 1 required'}
      </p>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        style={{ display: 'none' }}
        onChange={(e) => handleFiles(e.target.files)}
      />
    </div>
  );
}
