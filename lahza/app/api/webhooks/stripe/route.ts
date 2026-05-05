import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { stripe } from '@/lib/stripe';
import { nanoid } from 'nanoid';
import Stripe from 'stripe';

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export const runtime = 'nodejs';

// Disable default body parsing — Stripe needs raw body for signature verification
export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const signature = req.headers.get('stripe-signature') ?? '';

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      rawBody,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: unknown) {
    console.error('[webhook] Signature verification failed:', err);
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    const giftId = session.metadata?.gift_id;

    if (!giftId) {
      return NextResponse.json({ error: 'Missing gift_id in metadata' }, { status: 400 });
    }

    // Idempotency check — already published?
    const { data: existing } = await supabaseAdmin
      .from('gifts')
      .select('status')
      .eq('id', giftId)
      .single();

    if (existing?.status === 'published') {
      return NextResponse.json({ ok: true, message: 'Already published' });
    }

    // Generate a friendly slug
    const slug = `g-${nanoid(8)}`;

    const { error } = await supabaseAdmin
      .from('gifts')
      .update({
        status: 'published',
        slug,
        stripe_payment_intent: session.payment_intent as string,
        published_at: new Date().toISOString(),
      })
      .eq('id', giftId);

    if (error) {
      console.error('[webhook] Failed to publish gift:', error);
      return NextResponse.json({ error: 'DB update failed' }, { status: 500 });
    }

    console.log(`[webhook] Gift ${giftId} published at /${slug}`);
  }

  return NextResponse.json({ ok: true });
}
