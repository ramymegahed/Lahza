'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useGiftStore } from '@/store/useGiftStore';
import GiftExperience from '@/components/gift/GiftExperience';
import { supabase } from '@/lib/supabase';

interface StepPreviewProps {
  onBack: () => void;
}

export default function StepPreview({ onBack }: StepPreviewProps) {
  const router = useRouter();
  const draft = useGiftStore((s) => s.draft);
  const [showPreview, setShowPreview] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Build gift data from draft (preview uses local blob URLs)
  const giftData = {
    recipientName: draft.recipientName,
    senderName: draft.senderName,
    message: draft.message,
    closingLine: draft.closingLine,
    photos: draft.photos.map((p) => ({ id: p.id, cdnUrl: p.previewUrl })),
  };

  const handleCheckout = async () => {
    setError('');
    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push('/studio/login'); return; }

      const res = await fetch('/api/v1/gifts/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ draft }),
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? 'Checkout failed');

      window.location.href = json.url;
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setLoading(false);
    }
  };

  if (showPreview) {
    return (
      <GiftExperience
        gift={giftData}
        isPreview
        onBack={() => setShowPreview(false)}
      />
    );
  }

  return (
    <div>
      <h2 className="form-step-title">Ready to share?</h2>
      <p className="form-step-subtitle">
        Preview your gift, then publish it for $4.99 — one link, permanent, no subscription.
      </p>

      {/* Summary card */}
      <div className="message-card" style={{ marginBottom: 'var(--space-xl)' }}>
        <div style={{ display: 'grid', gap: 'var(--space-md)' }}>
          <div>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>For</span>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontStyle: 'italic', color: 'var(--color-accent-2)', margin: '0.2rem 0 0' }}>{draft.recipientName}</p>
          </div>
          <div>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>From</span>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontStyle: 'italic', color: 'var(--color-text-soft)', margin: '0.2rem 0 0' }}>{draft.senderName}</p>
          </div>
          <div>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Photos</span>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.9rem', color: 'var(--color-text-soft)', margin: '0.2rem 0 0' }}>{draft.photos.length} photo{draft.photos.length !== 1 ? 's' : ''} added</p>
          </div>
        </div>
      </div>

      {error && <div className="auth-error">{error}</div>}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
        <button
          id="preview-gift-btn"
          className="btn-ghost full-width"
          onClick={() => setShowPreview(true)}
          style={{ justifyContent: 'center' }}
        >
          🎁 &nbsp;Preview the experience
        </button>

        <button
          id="checkout-btn"
          className="btn-primary full-width"
          onClick={handleCheckout}
          disabled={loading}
          style={{ justifyContent: 'center', fontSize: '1rem', padding: '1rem' }}
        >
          {loading ? 'Redirecting to payment…' : '✦ Publish & Share — $4.99'}
        </button>
      </div>

      <div className="form-actions" style={{ justifyContent: 'flex-start', marginTop: 'var(--space-lg)' }}>
        <button id="step-preview-back-btn" className="btn-ghost" onClick={onBack}>← Edit message</button>
      </div>
    </div>
  );
}
