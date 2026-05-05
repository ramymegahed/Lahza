import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      gifts: {
        Row: {
          id: string;
          creator_id: string;
          slug: string | null;
          status: 'draft' | 'paid' | 'published';
          recipient_name: string;
          sender_name: string;
          message: string | null;
          closing_line: string | null;
          stripe_session_id: string | null;
          stripe_payment_intent: string | null;
          created_at: string;
          updated_at: string;
          published_at: string | null;
        };
        Insert: Omit<Database['public']['Tables']['gifts']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['gifts']['Insert']>;
      };
      gift_photos: {
        Row: {
          id: string;
          gift_id: string;
          storage_path: string;
          cdn_url: string;
          sort_order: number;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['gift_photos']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['gift_photos']['Insert']>;
      };
    };
  };
};
