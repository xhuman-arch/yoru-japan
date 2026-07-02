import 'server-only'
import Stripe from 'stripe'
import { IS_DEMO } from '@/lib/demo'

export function createStripeClient() {
  const key = process.env.STRIPE_SECRET_KEY
  if (!key) throw new Error('Stripe is not configured')
  if (IS_DEMO && !key.startsWith('sk_test_')) {
    throw new Error('Demo mode only accepts a Stripe test-mode secret key')
  }
  return new Stripe(key)
}
