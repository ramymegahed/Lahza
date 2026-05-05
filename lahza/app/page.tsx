import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Lahza \u2014 Give Someone a Moment They'll Never Forget",
  description:
    'Lahza turns your words and photos into a beautiful, guided emotional experience. Create a personal digital gift in minutes.',
};

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: '100dvh',
        background: 'var(--color-bg)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--space-xl)',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background glows */}
      <div
        className="bg-radial-accent bg-radial-1"
        style={{ position: 'absolute', top: '-120px', right: '-120px' }}
      />
      <div
        className="bg-radial-accent bg-radial-2"
        style={{ position: 'absolute', bottom: '-80px', left: '-80px' }}
      />

      {/* Nav */}
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: 'var(--space-lg) var(--space-xl)',
          borderBottom: '1px solid var(--color-border)',
          background: 'rgba(12,12,15,0.8)',
          backdropFilter: 'blur(12px)',
          zIndex: 10,
        }}
      >
        <span className="studio-logo">Lahza</span>
        <div style={{ display: 'flex', gap: 'var(--space-md)', alignItems: 'center' }}>
          <Link href="/demo" className="btn-ghost" style={{ padding: '0.5rem 1.2rem', fontSize: '0.82rem' }}>
            See Demo
          </Link>
          <Link href="/studio/login" className="btn-primary" style={{ padding: '0.55rem 1.4rem', fontSize: '0.82rem' }}>
            Create a Gift
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ maxWidth: '680px', paddingTop: '5rem' }}>
        <p
          style={{
            fontFamily: 'var(--font-ui)',
            fontSize: '0.8rem',
            color: 'var(--color-accent)',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: 'var(--space-lg)',
          }}
        >
          ✦ &nbsp;A new kind of gift
        </p>

        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.8rem, 8vw, 5.5rem)',
            fontWeight: 400,
            fontStyle: 'italic',
            color: 'var(--color-text)',
            lineHeight: 1.1,
            letterSpacing: '0.01em',
            marginBottom: 'var(--space-xl)',
          }}
        >
          Give someone a moment<br />
          <span style={{ color: 'var(--color-accent-2)' }}>they'll never forget.</span>
        </h1>

        <p
          style={{
            fontFamily: 'var(--font-ui)',
            fontSize: 'clamp(0.95rem, 2.5vw, 1.1rem)',
            color: 'var(--color-text-muted)',
            lineHeight: 1.7,
            maxWidth: '500px',
            margin: '0 auto var(--space-2xl)',
          }}
        >
          Lahza turns your words and photos into a guided emotional experience — 
          like a letter they open, step by step.
        </p>

        <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/studio/login" className="btn-primary" style={{ fontSize: '0.95rem', padding: '0.85rem 2.4rem' }}>
            Create a Gift — $4.99
          </Link>
          <Link href="/demo" className="btn-ghost" style={{ fontSize: '0.95rem', padding: '0.85rem 2rem' }}>
            See how it feels
          </Link>
        </div>
      </section>

      {/* Features */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 'var(--space-lg)',
          maxWidth: '780px',
          width: '100%',
          marginTop: 'var(--space-3xl)',
        }}
      >
        {[
          { icon: '✦', title: 'Guided Journey', desc: '6 beautiful steps, each revealing something new' },
          { icon: '📸', title: 'Your Photos', desc: 'Upload up to 6 photos in a stunning staggered grid' },
          { icon: '💌', title: 'Your Words', desc: 'A personal message revealed one line at a time' },
          { icon: '🔗', title: 'One Link', desc: 'Share a single URL — no app, no login required' },
        ].map(({ icon, title, desc }) => (
          <div
            key={title}
            className="gift-card"
            style={{ textAlign: 'left', cursor: 'default' }}
          >
            <span style={{ fontSize: '1.5rem', display: 'block', marginBottom: 'var(--space-sm)' }}>{icon}</span>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.1rem',
                fontStyle: 'italic',
                color: 'var(--color-accent-2)',
                marginBottom: 'var(--space-xs)',
              }}
            >
              {title}
            </h3>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
              {desc}
            </p>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer
        style={{
          marginTop: 'var(--space-3xl)',
          fontFamily: 'var(--font-ui)',
          fontSize: '0.78rem',
          color: 'var(--color-text-muted)',
        }}
      >
        © 2026 Lahza &nbsp;·&nbsp; Made with intention
      </footer>
    </main>
  );
}
