import type { Metadata } from 'next';
import GiftExperience from '@/components/gift/GiftExperience';

export const metadata: Metadata = {
  title: 'Demo — Feel the Experience | Lahza',
  description: 'Experience a sample Lahza gift — see the emotional journey your recipient will feel.',
};

const DEMO_GIFT = {
  recipientName: 'Layla',
  senderName: 'Ramy',
  message:
    'There are moments in life that quietly change everything.\nThis is one of them.\n\nThank you for being exactly who you are.\nEvery single day, you make the world a little more beautiful.',
  closingLine: 'Forever grateful to have you in my life.',
  photos: [
    { id: '1', cdnUrl: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=600&q=80' },
    { id: '2', cdnUrl: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80' },
    { id: '3', cdnUrl: 'https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=600&q=80' },
    { id: '4', cdnUrl: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600&q=80' },
    { id: '5', cdnUrl: 'https://images.unsplash.com/photo-1436891620584-47fd0e565afb?w=600&q=80' },
    { id: '6', cdnUrl: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=600&q=80' },
  ],
};

export default function DemoPage() {
  return <GiftExperience gift={DEMO_GIFT} />;
}
