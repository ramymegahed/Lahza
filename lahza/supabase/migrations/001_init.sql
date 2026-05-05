-- ============================================
-- Lahza — Supabase Database Migration
-- Run this in the Supabase SQL editor
-- ============================================

-- Gifts table
CREATE TABLE IF NOT EXISTS gifts (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id            UUID REFERENCES auth.users(id) NOT NULL,
  slug                  TEXT UNIQUE,
  status                TEXT DEFAULT 'draft'
                        CHECK (status IN ('draft', 'paid', 'published')),

  recipient_name        TEXT NOT NULL,
  sender_name           TEXT NOT NULL,
  message               TEXT,
  closing_line          TEXT,

  stripe_session_id     TEXT,
  stripe_payment_intent TEXT,

  created_at            TIMESTAMPTZ DEFAULT NOW(),
  updated_at            TIMESTAMPTZ DEFAULT NOW(),
  published_at          TIMESTAMPTZ
);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER gifts_updated_at
  BEFORE UPDATE ON gifts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Gift photos table
CREATE TABLE IF NOT EXISTS gift_photos (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  gift_id       UUID REFERENCES gifts(id) ON DELETE CASCADE,
  storage_path  TEXT NOT NULL,
  cdn_url       TEXT NOT NULL,
  sort_order    INT DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_gifts_creator_id ON gifts(creator_id);
CREATE INDEX IF NOT EXISTS idx_gifts_slug ON gifts(slug);
CREATE INDEX IF NOT EXISTS idx_gifts_status ON gifts(status);
CREATE INDEX IF NOT EXISTS idx_gift_photos_gift_id ON gift_photos(gift_id);

-- ============================================
-- Row Level Security
-- ============================================

ALTER TABLE gifts ENABLE ROW LEVEL SECURITY;
ALTER TABLE gift_photos ENABLE ROW LEVEL SECURITY;

-- Creators can only see/edit their own gifts
CREATE POLICY "creator_own_gifts_select" ON gifts
  FOR SELECT USING (creator_id = auth.uid());

CREATE POLICY "creator_own_gifts_insert" ON gifts
  FOR INSERT WITH CHECK (creator_id = auth.uid());

CREATE POLICY "creator_own_gifts_update" ON gifts
  FOR UPDATE USING (creator_id = auth.uid());

CREATE POLICY "creator_own_gifts_delete" ON gifts
  FOR DELETE USING (creator_id = auth.uid() AND status = 'draft');

-- Gift photos follow gift ownership
CREATE POLICY "creator_own_photos_select" ON gift_photos
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM gifts WHERE gifts.id = gift_photos.gift_id AND gifts.creator_id = auth.uid())
  );

CREATE POLICY "creator_own_photos_insert" ON gift_photos
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM gifts WHERE gifts.id = gift_photos.gift_id AND gifts.creator_id = auth.uid())
  );

CREATE POLICY "creator_own_photos_delete" ON gift_photos
  FOR DELETE USING (
    EXISTS (SELECT 1 FROM gifts WHERE gifts.id = gift_photos.gift_id AND gifts.creator_id = auth.uid())
  );

-- ============================================
-- Supabase Storage Bucket
-- Run this separately in Supabase Storage UI or via API:
-- Bucket name: gift-photos
-- Public: false (use signed URLs)
-- ============================================
