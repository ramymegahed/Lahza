import { notFound } from 'next/navigation';

export default function GiftNotFound() {
  return (
    <div
      style={{
        minHeight: '100dvh',
        background: 'var(--color-bg)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: 'var(--space-xl)',
        gap: 'var(--space-lg)',
      }}
    >
      <span style={{ fontSize: '3rem' }}>✦</span>
      <h1
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.8rem, 5vw, 3rem)',
          fontWeight: 400,
          fontStyle: 'italic',
          color: 'var(--color-text)',
        }}
      >
        This gift doesn't exist yet
      </h1>
      <p
        style={{
          fontFamily: 'var(--font-ui)',
          fontSize: '0.95rem',
          color: 'var(--color-text-muted)',
          maxWidth: '360px',
          lineHeight: 1.7,
        }}
      >
        The link may be incorrect, or this gift hasn't been published yet.
      </p>
      <a href="/" className="btn-ghost">
        ← Go home
      </a>
    </div>
  );
}
