import Link from 'next/link';

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="studio-layout">
      <nav className="studio-nav">
        <Link href="/" className="studio-logo">
          Lahza
        </Link>
        <div style={{ display: 'flex', gap: 'var(--space-md)', alignItems: 'center' }}>
          <Link href="/demo" className="btn-ghost" style={{ padding: '0.45rem 1rem', fontSize: '0.78rem' }}>
            Preview Demo
          </Link>
          {/* Auth buttons rendered client-side in dashboard */}
        </div>
      </nav>
      <main>{children}</main>
    </div>
  );
}
