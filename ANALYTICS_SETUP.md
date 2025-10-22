# Analytics & Conversion Tracking Setup

## Overview

CozyFlame now has complete analytics and conversion tracking with:
- ✅ Google Analytics 4 (GA4)
- ✅ Meta Pixel (Facebook/Instagram ads)
- ✅ Full funnel tracking: email capture → view product → add to cart → checkout → purchase

## Quick Start

### 1. Google Analytics 4 Setup

**Create GA4 Property:**
1. Go to https://analytics.google.com/
2. Click "Admin" → "Create Property"
3. Property name: "CozyFlame"
4. Select timezone and currency (USD)
5. Click "Create" → "Web" stream
6. Website URL: Your domain
7. Stream name: "CozyFlame Web"
8. **Copy the Measurement ID** (format: `G-XXXXXXXXXX`)

**Add to Environment:**
```bash
# .env or .env.local
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### 2. Meta Pixel Setup

**Create Meta Pixel:**
1. Go to https://business.facebook.com/events_manager
2. Click "Connect Data Sources" → "Web" → "Meta Pixel"
3. Name: "CozyFlame Pixel"
4. **Copy the Pixel ID** (numeric, e.g., `123456789012345`)

**Add to Environment:**
```bash
# .env or .env.local
NEXT_PUBLIC_META_PIXEL_ID=123456789012345
```

### 3. Restart Dev Server

```bash
npm run dev
```

That's it! Analytics will automatically start tracking.

## Events Being Tracked

### Email Capture (Hero)
- **Event:** `email_capture` / `Lead`
- **Triggers:** User subscribes via hero email form
- **Data:** source (hero), coupon code, email hash

### View Product
- **Event:** `view_item` / `ViewContent`
- **Triggers:** User lands on `/product/[slug]`
- **Data:** product ID, name, price, category

### Add to Cart
- **Event:** `add_to_cart` / `AddToCart`
- **Triggers:** User clicks "Add to cart" button
- **Data:** product ID, name, price, currency

### Begin Checkout
- **Event:** `begin_checkout` / `InitiateCheckout`
- **Triggers:** User lands on `/checkout` page with items
- **Data:** cart value, items, currency

### Purchase
- **Event:** `purchase` / `Purchase`
- **Triggers:** Order successfully created
- **Data:** order ID, total, items, coupon, currency

## Viewing Your Data

### Google Analytics 4

1. **Real-time:** https://analytics.google.com/ → Reports → Realtime
   - See live users, events, conversions as they happen

2. **Conversions:** Reports → Engagement → Conversions
   - Track purchase events and revenue

3. **Funnel:** Explore → Free Form
   - Build custom funnels: page_view → view_item → add_to_cart → begin_checkout → purchase

4. **Ecommerce:** Reports → Monetization → Ecommerce purchases
   - Revenue, average order value, items purchased

### Meta Events Manager

1. Go to: https://business.facebook.com/events_manager
2. Select your pixel
3. **Test Events:** See real-time event tracking (use "Test Events" Chrome extension)
4. **Overview:** View 28-day summary of events, conversions, revenue
5. **Data Sources:** Check pixel health and event match quality

## Testing Your Setup

### Test GA4 Events

Open browser console on your site:
```javascript
// Should see analytics logs like:
[Analytics] email_capture {source: 'hero', coupon: 'COZY10-ABC123'}
[Analytics] view_item {item_id: 'prod-123', value: 24.99}
[Analytics] add_to_cart {value: 24.99, currency: 'USD'}
[Analytics] purchase {transaction_id: 'xyz', value: 22.49}
```

Check GA4 Realtime report — events should appear within 30 seconds.

### Test Meta Pixel

1. Install Meta Pixel Helper Chrome extension: https://chrome.google.com/webstore/detail/meta-pixel-helper/
2. Visit your site with extension active
3. Icon should turn blue/green and show tracked events
4. Click through funnel: homepage → product → add to cart → checkout → purchase
5. Verify all events fire in extension popup

## Advanced: Meta Conversion API (Server-Side)

For better tracking accuracy (iOS 14+, ad blockers), implement server-side conversion tracking:

1. Get Meta Access Token:
   - Go to: https://business.facebook.com/events_manager
   - Settings → Conversions API → Generate Access Token
   
2. Add to environment:
```bash
META_ACCESS_TOKEN=your_access_token_here
META_PIXEL_ID=123456789012345
```

3. Server-side events already stubbed in `/lib/analytics.ts` (`trackServerSideConversion`)

## Metrics to Watch Daily

### For $1M Profit Goal (66 days to Christmas)

**Daily Revenue Target:** $15,151

**Key Metrics:**
- **Visitors** (from GA4 → Realtime → Users)
- **Conversion Rate** = purchases / visitors (target: 2-3%)
- **AOV** (Average Order Value) = revenue / orders (target: $45+)
- **CAC** (Customer Acquisition Cost) = ad spend / customers (target: ≤ 50% of profit margin)
- **ROAS** (Return on Ad Spend) = revenue / ad spend (target: ≥ 2.5x)

**Funnel Health:**
- Email capture rate: 5-10% of visitors
- Product view → Add to cart: 15-25%
- Add to cart → Checkout: 60-80%
- Checkout → Purchase: 70-85%

### Where to Find Metrics

**GA4 Dashboard (create custom report):**
1. Reports → Library → Create new report
2. Add metrics: Users, Sessions, Conversions (purchase), Revenue
3. Dimensions: Date, Source/Medium, Landing Page
4. Save as "Daily Dashboard"

**Meta Ads Manager:**
- Campaign performance → Track ROAS, CPA, Purchase events

## Next Steps

1. ✅ Set up GA4 + Meta Pixel (add IDs to .env)
2. ✅ Test all events by going through full funnel
3. [ ] Create custom GA4 dashboard for daily monitoring
4. [ ] Set up GA4 goal for "purchase" conversion (automatic with ecommerce events)
5. [ ] Configure Meta custom conversions for "Add to Cart" optimization
6. [ ] Launch test ad campaigns ($50-100/day) and monitor ROAS
7. [ ] Add Hotjar or Microsoft Clarity for session recordings (optional but valuable)

## Troubleshooting

**Events not showing in GA4?**
- Wait 24 hours (processing delay for first-time setup)
- Check Realtime report (updates in <30 seconds)
- Verify `NEXT_PUBLIC_GA_ID` starts with `G-`
- Clear browser cache and test incognito

**Meta Pixel not firing?**
- Install Meta Pixel Helper extension
- Check browser console for `fbq` errors
- Verify `NEXT_PUBLIC_META_PIXEL_ID` is numeric only
- Disable ad blockers when testing

**Revenue not showing?**
- Ensure purchase event includes `value` and `currency` parameters
- Check GA4 → Admin → Data Streams → Enhanced Measurement is ON
- Verify ecommerce events in Realtime → Event count

## Files Modified

- `/lib/analytics.ts` - Core tracking library
- `/components/Analytics.tsx` - GA4 + Meta Pixel scripts
- `/components/Hero.tsx` - Email capture tracking
- `/components/cart/AddToCart.tsx` - Add to cart tracking
- `/components/ProductViewTracker.tsx` - Product view tracking
- `/app/checkout/page.tsx` - Begin checkout + purchase tracking
- `/app/layout.tsx` - Analytics component loaded globally
- `.env.example` - Analytics environment variables

## Privacy & Compliance

- Email hashing implemented for privacy
- Consider adding cookie consent banner for GDPR/CCPA
- Update Privacy Policy to mention GA4 and Meta Pixel usage
