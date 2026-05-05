import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-04-22.dahlia',
  typescript: true,
});

export const PRICES = {
  ONE_GIFT: 499,   // $4.99 in cents
  THREE_GIFTS: 1199, // $11.99 in cents
} as const;
