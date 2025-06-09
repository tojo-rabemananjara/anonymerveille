# Stripe Payment Setup Guide

This guide will help you set up Stripe payments with Apple Pay, Google Pay, and credit cards.

## 1. Create Stripe Account

1. Go to [Stripe.com](https://stripe.com) and create an account
2. Complete the account verification process
3. Access your [Stripe Dashboard](https://dashboard.stripe.com)

## 2. Get API Keys

### Test Keys (for development):
1. Go to [Test API Keys](https://dashboard.stripe.com/test/apikeys)
2. Copy your **Publishable key** (starts with `pk_test_`)
3. Copy your **Secret key** (starts with `sk_test_`)

### Live Keys (for production):
1. Go to [Live API Keys](https://dashboard.stripe.com/apikeys)
2. Copy your **Publishable key** (starts with `pk_live_`)
3. Copy your **Secret key** (starts with `sk_live_`)

## 3. Update Environment Variables

Add to your `.env.local`:

```bash
# Stripe Test Keys (for development)
STRIPE_SECRET_KEY="sk_test_your_secret_key_here"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_your_publishable_key_here"

# For production, use live keys:
# STRIPE_SECRET_KEY="sk_live_your_secret_key_here"
# NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_live_your_publishable_key_here"
```

## 4. Enable Apple Pay

### Prerequisites:
- **Apple Developer Account** (required for Apple Pay)
- **HTTPS domain** (Apple Pay only works on HTTPS)
- **Verified domain** in Stripe

### Steps:
1. **In Stripe Dashboard:**
   - Go to Settings → Payment Methods
   - Enable "Apple Pay"
   - Add your domain(s) under "Apple Pay domains"

2. **Domain Verification:**
   - Download the domain verification file from Stripe
   - Upload it to `https://yourdomain.com/.well-known/apple-developer-merchantid-domain-association`
   - For localhost development, Apple Pay will work automatically

3. **Apple Developer Setup:**
   - Create a Merchant ID in Apple Developer Console
   - Create a Payment Processing Certificate
   - Upload the certificate to Stripe

## 5. Enable Google Pay

1. **In Stripe Dashboard:**
   - Go to Settings → Payment Methods
   - Enable "Google Pay"
   - Add your domain(s)

2. **Google Pay works automatically** on supported browsers and devices

## 6. Test Payment Methods

### Test Cards:
```
Visa: 4242 4242 4242 4242
Visa (debit): 4000 0566 5566 5556
Mastercard: 5555 5555 5555 4444
American Express: 3782 822463 10005
Declined: 4000 0000 0000 0002
```

### Test Apple Pay:
- Use Safari on macOS/iOS
- Must have Touch ID/Face ID enabled
- Add test cards to Apple Wallet

### Test Google Pay:
- Use Chrome browser
- Sign in to Google account
- Add test cards to Google Pay

## 7. Webhook Setup (Optional)

For production, set up webhooks to handle payment events:

1. **In Stripe Dashboard:**
   - Go to Developers → Webhooks
   - Add endpoint: `https://yourdomain.com/api/webhooks/stripe`
   - Select events: `payment_intent.succeeded`, `payment_intent.payment_failed`

2. **Create webhook handler:**
```typescript
// pages/api/webhooks/stripe.ts
import { NextApiRequest, NextApiResponse } from 'next';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).end();
  }

  const sig = req.headers['stripe-signature'] as string;
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    return res.status(400).send(`Webhook signature verification failed.`);
  }

  // Handle the event
  switch (event.type) {
    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      console.log('Payment succeeded:', paymentIntent.id);
      // Update your database, send confirmation email, etc.
      break;
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  res.json({ received: true });
}
```

## 8. Security Best Practices

1. **Never expose secret keys** in client-side code
2. **Use HTTPS** in production
3. **Validate payments** on the server-side
4. **Set up webhooks** for reliable payment processing
5. **Use Stripe's fraud detection** tools

## 9. Testing Your Setup

1. **Start your development server:**
   ```bash
   npm run dev
   ```

2. **Visit the checkout page:**
   ```
   http://localhost:3000/checkout
   ```

3. **Test payment methods:**
   - Sign in with Google (or create account)
   - Click "Proceed to Payment"
   - Try Apple Pay (Safari only)
   - Try Google Pay (Chrome only)
   - Try credit card with test numbers

## 10. Going Live

When ready for production:

1. **Complete Stripe account verification**
2. **Switch to live API keys** in environment variables
3. **Set up webhooks** for production domain
4. **Test with real payment methods**
5. **Enable fraud protection** in Stripe Dashboard

## Troubleshooting

### Apple Pay Issues:
- **"Apple Pay not available"**: Use Safari browser, enable Touch ID/Face ID
- **Domain verification failed**: Check domain verification file is accessible
- **Payment declined**: Ensure test cards are added to Apple Wallet

### Google Pay Issues:
- **"Google Pay not available"**: Use Chrome browser, sign in to Google
- **Payment declined**: Add test cards to Google Pay account

### General Issues:
- **"Invalid API key"**: Check your environment variables
- **"Payment failed"**: Check Stripe Dashboard logs
- **"CORS errors"**: Ensure proper domain configuration

## Support

- [Stripe Documentation](https://stripe.com/docs)
- [Apple Pay Documentation](https://stripe.com/docs/apple-pay)
- [Google Pay Documentation](https://stripe.com/docs/google-pay)
- [Stripe Support](https://support.stripe.com) 