'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { useGiftStore } from '@/store/useGiftStore';
import type { User } from '@supabase/supabase-js';

interface Gift {
  id: string;
  recipient_name: string;
  status: string;
  created_at: string;
  slug: string | null;
}

export default function DashboardPage() {
  const router = useRouter();
  const resetDraft = useGiftStore((s) => s.resetDraft);
  const [user, setUser] = useState<User | null>(null);
  const [gifts, setGifts] = useState<Gift[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return router.push('/studio/login');
      setUser(user);

      const { data } = await supabase
        .from('gifts')
        .select('id, recipient_name, status, created_at, slug')
        .eq('creator_id', user.id)
        .order('created_at', { ascending: false });

      setGifts(data ?? []);
      setLoading(false);
    };
    init();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  const handleNewGift = () => {
    resetDraft();
    router.push('/studio/create');
  };

  if (loading) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '60vh',
          fontFamily: 'var(--font-display)',
          fontSize: '1.3rem',
          fontStyle: 'italic',
          color: 'var(--color-text-muted)',
        }}
      >
        Loading…
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div
        className="dashboard-header"
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-md)' }}
      >
        <div>
          <h1 className="dashboard-title">Your Gifts</h1>
          <p className="dashboard-sub">{user?.email}</p>
        </div>
        <button id="logout-btn" className="btn-ghost" onClick={handleLogout}>
          Sign out
        </button>
      </div>

      {gifts.length === 0 && !loading && (
        <div
          style={{
            textAlign: 'center',
            padding: 'var(--space-3xl) var(--space-xl)',
            color: 'var(--color-text-muted)',
            fontFamily: 'var(--font-display)',
            fontSize: '1.1rem',
            fontStyle: 'italic',
          }}
        >
          You haven't created any gifts yet.
        </div>
      )}

      <div className="gift-grid">
        {/* New gift card */}
        <div id="new-gift-btn" className="gift-card gift-card-new" onClick={handleNewGift}>
          <span className="gift-card-new-icon">＋</span>
          <span className="gift-card-new-label">Create New Gift</span>
        </div>

        {gifts.map((gift) => (
          <div
            key={gift.id}
            className="gift-card"
            onClick={() =>
              gift.status === 'published'
                ? router.push(`/g/${gift.slug}`)
                : router.push(`/studio/create?id=${gift.id}`)
            }
          >
            <p className="gift-card-recipient">{gift.recipient_name}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginTop: 'var(--space-sm)' }}>
              <span className={`gift-card-status status-${gift.status}`}>
                {gift.status}
              </span>
            </div>
            {gift.status === 'published' && gift.slug && (
              <div className="share-link-box" style={{ marginTop: 'var(--space-md)' }}>
                <span className="share-link-url">
                  {typeof window !== 'undefined' ? window.location.origin : ''}/g/{gift.slug}
                </span>
                <button
                  className="share-link-copy"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigator.clipboard.writeText(`${window.location.origin}/g/${gift.slug}`);
                  }}
                >
                  Copy
                </button>
              </div>
            )}
            <p className="gift-card-date">
              {new Date(gift.created_at).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
