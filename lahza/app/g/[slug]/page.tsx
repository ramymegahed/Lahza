import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';
import GiftExperience from '@/components/gift/GiftExperience';

interface GiftPageProps {
  params: Promise<{ slug: string }>;
}

// Supabase service-role client for server-side fetching
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function getGift(slug: string) {
  const { data: gift, error } = await supabaseAdmin
    .from('gifts')
    .select('*, gift_photos(id, cdn_url, sort_order)')
    .eq('slug', slug)
    .eq('status', 'published')
    .single();

  if (error || !gift) return null;
  return gift;
}

export async function generateMetadata({ params }: GiftPageProps): Promise<Metadata> {
  const { slug } = await params;
  const gift = await getGift(slug);
  if (!gift) return { title: 'Gift Not Found | Lahza' };

  return {
    title: `A gift for ${gift.recipient_name} | Lahza`,
    description: `${gift.sender_name} made something special for you. Open it.`,
    openGraph: {
      title: `A gift for ${gift.recipient_name}`,
      description: `${gift.sender_name} made something special for you. Open it.`,
      type: 'website',
    },
  };
}

export default async function GiftPage({ params }: GiftPageProps) {
  const { slug } = await params;
  const gift = await getGift(slug);

  if (!gift) {
    notFound();
  }

  // Sort photos by sort_order
  const photos = (gift.gift_photos ?? [])
    .sort((a: { sort_order: number }, b: { sort_order: number }) => a.sort_order - b.sort_order)
    .map((p: { id: string; cdn_url: string }) => ({ id: p.id, cdnUrl: p.cdn_url }));

  const giftData = {
    recipientName: gift.recipient_name,
    senderName: gift.sender_name,
    message: gift.message ?? '',
    closingLine: gift.closing_line ?? '',
    photos,
  };

  return <GiftExperience gift={giftData} />;
}
