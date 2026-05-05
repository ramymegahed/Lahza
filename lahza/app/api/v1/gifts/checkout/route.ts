import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { stripe } from '@/lib/stripe';
import { nanoid } from 'nanoid';
import type { GiftDraft } from '@/store/useGiftStore';

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: NextRequest) {
  try {
    // 1. Validate auth token
    const authHeader = req.headers.get('authorization');
    // For simplicity we read the session from the cookie via Supabase
    const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(
      authHeader?.replace('Bearer ', '') ?? ''
    );

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // 2. Parse draft from body
    const body = await req.json() as { draft: GiftDraft };
    const { draft } = body;

    if (!draft?.recipientName || !draft?.senderName || !draft?.message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // 3. Create gift draft in DB
    const tempSlug = nanoid(10); // temporary — will be re-assigned on webhook
    const { data: gift, error: giftError } = await supabaseAdmin
      .from('gifts')
      .insert({
        creator_id: user.id,
        slug: tempSlug,
        status: 'draft',
        recipient_name: draft.recipientName,
        sender_name: draft.senderName,
        message: draft.message,
        closing_line: draft.closingLine,
      })
      .select()
      .single();

    if (giftError || !gift) {
      return NextResponse.json({ error: 'Failed to create gift' }, { status: 500 });
    }

    // 4. Upload photos (signed URLs would be used in production — for now we store previewUrls)
    // In production: browser uploads directly to Supabase storage using signed URLs,
    // then calls PATCH /gifts/:id/photos/:photoId with cdn_url
    if (draft.photos?.length) {
      const photoRows = draft.photos.map((p, i) => ({
        gift_id: gift.id,
        storage_path: p.storagePath ?? `preview/${p.id}`,
        cdn_url: p.cdnUrl ?? p.previewUrl,
        sort_order: i,
      }));
      await supabaseAdmin.from('gift_photos').insert(photoRows);
    }

    // 5. Create Stripe Checkout Session
    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: 'usd',
            unit_amount: 499, // $4.99
            product_data: {
              name: `Lahza Gift for ${draft.recipientName}`,
              description: 'One permanent gift link, shared instantly.',
            },
          },
          quantity: 1,
        },
      ],
      success_url: `${appUrl}/studio/dashboard?success=1`,
      cancel_url: `${appUrl}/studio/create`,
      metadata: {
        gift_id: gift.id,
        user_id: user.id,
      },
    });

    // 6. Save session ID
    await supabaseAdmin
      .from('gifts')
      .update({ stripe_session_id: session.id })
      .eq('id', gift.id);

    return NextResponse.json({ url: session.url });
  } catch (err: unknown) {
    console.error('[checkout]', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Internal server error' },
      { status: 500 }
    );
  }
}
