# Stripe Integration Setup

## Get Test API Keys

1. Sign up for Stripe: https://dashboard.stripe.com/register
2. Navigate to: https://dashboard.stripe.com/test/apikeys
3. Copy your test keys (starts with `pk_test_` and `sk_test_`)

## Configure Environment Variables

Create or update `.env` in the project root:

```bash
# Stripe Test Keys
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

## Test Mode

The checkout flow currently operates in **test mode**:
- If `STRIPE_SECRET_KEY` is set → creates PaymentIntent in Stripe test environment
- If not set → checkout still works, but skips Stripe (stores order in JSON only)
- Orders are saved to `data/orders.json` regardless of Stripe status

## Test Cards

Use these test card numbers in Stripe test mode:
- **Success**: 4242 4242 4242 4242
- **Decline**: 4000 0000 0000 0002
- **Auth Required (3D Secure)**: 4000 0027 6000 3184

Use any future expiration date, any 3-digit CVC, and any billing ZIP.

## Webhook Setup (Optional)

For production, configure webhooks:
1. Go to: https://dashboard.stripe.com/test/webhooks
2. Add endpoint: `https://yourdomain.com/api/webhooks/stripe`
3. Listen for: `payment_intent.succeeded`, `payment_intent.payment_failed`
4. Copy webhook signing secret to `.env` as `STRIPE_WEBHOOK_SECRET`

## Current Flow

1. User adds product to cart or clicks "Buy Now" from hero
2. Checkout page (`/checkout?product=prod-xxx`) loads
3. User enters email, shipping info, optional coupon code
4. Click "Apply" to validate coupon (checks newsletter + admin coupons)
5. Click "Complete Order" → creates Stripe PaymentIntent + saves order to JSON
6. Redirects to `/thank-you?order={orderId}`

## Coupon System

Two coupon sources:
- **Newsletter coupons** (`COZY10-XXXXX`): Auto-generated when user subscribes via hero email capture (10% off)
- **Admin coupons**: Created in `data/seed.json` with type PERCENT, FIXED, or B2G1

Validated via `/api/validate-coupon` endpoint.

## Next Steps

- [ ] Add frontend Stripe Elements for card input (currently backend-only PaymentIntent)
- [ ] Add webhook handler for payment confirmation
- [ ] Integrate real email service (SendGrid/Postmark) for order confirmations
- [ ] Add post-purchase upsell on thank-you page
- [ ] Track conversion events (GA4, Meta Conversion API)
