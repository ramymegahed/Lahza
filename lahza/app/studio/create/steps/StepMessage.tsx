'use client';

import { useGiftStore } from '@/store/useGiftStore';

interface StepMessageProps {
  onNext: () => void;
  onBack: () => void;
}

export default function StepMessage({ onNext, onBack }: StepMessageProps) {
  const message = useGiftStore((s) => s.draft.message);
  const closingLine = useGiftStore((s) => s.draft.closingLine);
  const setMessage = useGiftStore((s) => s.setMessage);
  const setClosingLine = useGiftStore((s) => s.setClosingLine);

  const isValid = message.trim().length > 10;

  return (
    <div>
      <h2 className="form-step-title">Write your message</h2>
      <p className="form-step-subtitle">
        Your words will be revealed one line at a time. Write naturally — each new line is a new moment.
      </p>

      <div className="form-group">
        <label className="form-label" htmlFor="gift-message">Your message</label>
        <textarea
          id="gift-message"
          className="form-textarea"
          placeholder={"There are moments in life that quietly change everything.\nThis is one of them.\n\nThank you for being exactly who you are."}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={1200}
        />
        <span className="form-hint">
          Each new line = a separate reveal moment &nbsp;·&nbsp; {message.length}/1200
        </span>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="closing-line">Closing line <span style={{ fontWeight: 300 }}>(optional)</span></label>
        <input
          id="closing-line"
          type="text"
          className="form-input"
          placeholder="Forever grateful to have you in my life."
          value={closingLine}
          onChange={(e) => setClosingLine(e.target.value)}
          maxLength={120}
        />
        <span className="form-hint">Appears under your name on the final screen</span>
      </div>

      <div className="form-actions">
        <button id="step-message-back-btn" className="btn-ghost" onClick={onBack}>← Back</button>
        <button
          id="step-message-next-btn"
          className="btn-primary"
          onClick={onNext}
          disabled={!isValid}
        >
          Preview & Pay →
        </button>
      </div>
    </div>
  );
}
