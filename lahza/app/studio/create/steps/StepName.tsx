'use client';

import { useGiftStore } from '@/store/useGiftStore';

interface StepNameProps {
  onNext: () => void;
}

export default function StepName({ onNext }: StepNameProps) {
  const recipientName = useGiftStore((s) => s.draft.recipientName);
  const senderName = useGiftStore((s) => s.draft.senderName);
  const setRecipientName = useGiftStore((s) => s.setRecipientName);
  const setSenderName = useGiftStore((s) => s.setSenderName);

  const isValid = recipientName.trim().length > 0 && senderName.trim().length > 0;

  return (
    <div>
      <h2 className="form-step-title">Who is this for?</h2>
      <p className="form-step-subtitle">Add the names — they'll set the emotional tone of the gift.</p>

      <div className="form-group">
        <label className="form-label" htmlFor="recipient-name">Recipient's name</label>
        <input
          id="recipient-name"
          type="text"
          className="form-input"
          placeholder="Layla"
          value={recipientName}
          onChange={(e) => setRecipientName(e.target.value)}
          autoFocus
          maxLength={40}
        />
        <span className="form-hint">This name appears in the gift — keep it personal</span>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="sender-name">Your name</label>
        <input
          id="sender-name"
          type="text"
          className="form-input"
          placeholder="Ramy"
          value={senderName}
          onChange={(e) => setSenderName(e.target.value)}
          maxLength={40}
        />
        <span className="form-hint">Shown at the final closing screen</span>
      </div>

      <div className="form-actions" style={{ justifyContent: 'flex-end' }}>
        <button
          id="step-name-next-btn"
          className="btn-primary"
          onClick={onNext}
          disabled={!isValid}
        >
          Next: Photos →
        </button>
      </div>
    </div>
  );
}
