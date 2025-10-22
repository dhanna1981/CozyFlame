# 🚀 Quick Setup: AliExpress Integration

Get real AliExpress products in your admin dashboard in under 5 minutes!

## Step 1: Get Your Free API Key

1. Go to https://rapidapi.com/logicbuilder/api/aliexpress-datahub
2. Click **"Sign Up"** (use Google/GitHub for instant signup)
3. Select the **FREE plan** (500 requests/month, no credit card)
4. Copy your **API Key** (shown on the right side)

## Step 2: Add to Your Project

1. Open (or create) `.env` file in the project root:
```bash
cp .env.example .env
```

2. Add your API key:
```env
RAPIDAPI_KEY=abc123your_key_here456def
```

3. Restart the dev server:
```bash
# Kill current server (Ctrl+C)
npm run dev
```

## Step 3: Test It Out

1. Go to `/admin/products`
2. Click **"+ Add Product"**
3. Switch to **"Import from AliExpress"** tab
4. Search for: `lavender essential oil`
5. Click **"Import"** on any result
6. Product details auto-fill!
7. Edit and click **"Create Product"**

## How It Works

**With API Key:**
- Real-time search of AliExpress products
- Actual prices, titles, inventory
- 500 free searches per month

**Without API Key:**
- Falls back to mock data automatically
- Still works, just returns test products
- Perfect for development/testing

## Troubleshooting

**"Mock data still showing"**
- Check `.env` has `RAPIDAPI_KEY=your_actual_key`
- Restart dev server after adding key
- Check terminal for any API errors

**"Rate limit exceeded"**
- Free tier is 500 requests/month
- Check usage at https://rapidapi.com/developer/dashboard
- Upgrade to paid tier if needed (starts at $10/mo)

**"No results found"**
- Try different search terms
- AliExpress API may have different product availability
- Mock fallback will still work

## Cost Breakdown

| Plan | Requests/Month | Cost |
|------|----------------|------|
| Free | 500 | $0 |
| Basic | 10,000 | $10/mo |
| Pro | 100,000 | $50/mo |

For a small store, the free tier is plenty!

## Alternative APIs

If you want more features, check out:
- **AliExpress Open Platform** (official, free, requires approval)
- **Spocket** (curated products, easier)
- **Oberlo** (Shopify integration)

But RapidAPI is the fastest to get started!
