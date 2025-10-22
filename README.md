# 🔥 CozyFlame - eCommerce Platform

A complete, production-ready eCommerce web application for selling flame-effect aroma diffusers and essential oils. Built with Next.js 13, TypeScript, and a JSON-backed prototype architecture that can easily migrate to Prisma + PostgreSQL.

## 🎯 Features

### Core Functionality
- ✅ Product catalog (diffusers + essential oils)
- ✅ Shopping cart with localStorage persistence
- ✅ Bundle pricing (Any 3 oils for $24.95)
- ✅ Coupon system (percentage, fixed, Buy 2 Get 1 Free)
- ✅ Mock payment integration (Stripe & PayPal ready)
- ✅ Order tracking with shipping status
- ✅ Customer reviews with star ratings
- ✅ AI chatbot integration (OpenAI ready)

### Admin Dashboard
- ✅ Password-protected admin panel
- ✅ Orders management with filtering
- ✅ Products management (toggle active/inactive)
- ✅ Coupons management (create, toggle)
- ✅ Chatbot conversation logs viewer

### Marketing & SEO
- ✅ Holiday countdown timer
- ✅ Featured products carousel
- ✅ Social proof testimonials
- ✅ FAQ section
- ✅ Cross-sell recommendations
- ✅ SEO metadata on all pages
- ✅ Sitemap.xml & robots.txt

### Integrations (Mock/Ready)
- ✅ AliExpress dropshipping adapter
- ✅ Email notifications (order confirmation, shipping updates)
- ✅ Abandoned cart recovery script
- ✅ Review request automation

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone and install dependencies**
```bash
git clone <repo-url>
cd CozyFlame
npm install --legacy-peer-deps
```

2. **Create environment file**
```bash
cp .env.example .env
```

3. **Configure APIs** (optional but recommended)

**For AliExpress Product Import:**
- Sign up at https://rapidapi.com/logicbuilder/api/aliexpress-datahub
- Copy your API key (free tier: 500 requests/month)
- Add to `.env`: `RAPIDAPI_KEY=your_key_here`

**For AI Chatbot:**
- Get OpenAI API key from https://platform.openai.com/api-keys
- Add to `.env`: `OPENAI_API_KEY=your_key_here`

The app works without these - it falls back to mock data.

4. **Start development server**
```bash
npm run dev
```

5. **Open browser**
```
http://localhost:3000
```

### Default Admin Credentials
- **Email**: admin@cozyflame.test
- **Password**: Password123!

## 📁 Project Structure

```
CozyFlame/
├── app/                    # Next.js App Router pages
│   ├── admin/             # Admin dashboard
│   ├── api/               # API routes (checkout, reviews, etc.)
│   ├── product/[slug]/    # Dynamic product pages
│   ├── track/[orderId]/   # Order tracking
│   ├── checkout/          # Checkout flow
│   ├── oils/              # Essential oils listing
│   └── page.tsx           # Homepage
├── components/            # React components
│   ├── cart/              # Cart context & UI
│   ├── ChatBubble.tsx     # Floating chatbot
│   ├── Countdown.tsx      # Holiday countdown timer
│   ├── CrossSell.tsx      # Product recommendations
│   └── Reviews.tsx        # Review system
├── lib/                   # Utility functions
│   ├── jsonstore.ts       # JSON file persistence
│   ├── aliexpress.ts      # AliExpress adapter (RapidAPI + mock fallback)
│   └── email.ts           # Email notification system
├── data/                  # JSON data store
│   ├── seed.json          # Products, coupons, admin
│   ├── orders.json        # Order records
│   ├── reviews.json       # Customer reviews
│   ├── chatbot_logs.json  # Chat conversation logs
│   └── email_logs.json    # Email send logs
├── scripts/               # Background tasks
│   └── abandoned-cart.ts  # Cart recovery script
├── PRODUCTION.md          # Production deployment guide
├── Dockerfile             # Docker container config
├── docker-compose.yml     # Local dev with Docker
└── .env.example           # Environment variable template
```

## 🛠️ Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Testing Features

1. **Add products to cart** - Browse products and click "Add to Cart"
2. **Apply coupons** - Use `HOLIDAY10` (10% off) or `B2G1FREE` at checkout
3. **Complete purchase** - Use mock Stripe/PayPal buttons
4. **Track order** - Visit `/track/[orderId]` after checkout
5. **Leave review** - Go to any product page and submit review
6. **Admin panel** - Go to `/admin` and login
7. **Chat with bot** - Click chat bubble in bottom-right

### Run Abandoned Cart Script

```bash
ts-node scripts/abandoned-cart.ts
```

## 🐳 Docker Deployment

### Using Docker Compose (with PostgreSQL)

```bash
docker-compose up -d
```

This starts:
- Next.js app on port 3000
- PostgreSQL on port 5432
- Redis on port 6379

### Build Docker Image Only

```bash
docker build -t cozyflame .
docker run -p 3000:3000 cozyflame
```

## 📦 Data Storage

Currently uses **JSON files** in `/data` directory for simplicity. All CRUD operations go through `lib/jsonstore.ts`.

### Migrate to Database

See **PRODUCTION.md** for complete Prisma + PostgreSQL migration guide including:
- Schema definitions
- Migration commands
- Seed scripts
- Code refactoring steps

## 🔐 Security Notes

⚠️ **This is a development prototype**. Before production:

1. Replace plain-text admin password with bcrypt hashing
2. Implement JWT with proper secret rotation
3. Add rate limiting on API routes
4. Validate all user inputs server-side
5. Enable HTTPS/TLS
6. Set secure cookie flags
7. Add CSRF protection

See **PRODUCTION.md** for detailed security checklist.

## 🛒 Using AliExpress Product Import

The admin dashboard includes AliExpress product search and import:

**Without API Key (Mock Mode):**
- `/admin/products` → "+ Add Product" → "Import from AliExpress"
- Search returns mock data for testing
- Import button auto-fills the product form

**With RapidAPI Key (Real Products):**
1. Sign up at https://rapidapi.com/logicbuilder/api/aliexpress-datahub
2. Copy your API key (free: 500 requests/month)
3. Add to `.env`: `RAPIDAPI_KEY=your_key_here`
4. Restart server: `npm run dev`
5. Search now returns real AliExpress products!
6. Import automatically maps title, price, inventory
7. Edit before saving to your catalog

The adapter automatically falls back to mock data if the API key is missing or rate limit is reached.

## 🌐 Environment Variables

Optional variables for enhanced features:

```env
# RapidAPI for AliExpress (real product imports)
RAPIDAPI_KEY="your_rapidapi_key_here"

# OpenAI Chatbot
OPENAI_API_KEY="sk-..."

# Stripe Payments (production)
STRIPE_SECRET_KEY="sk_live_..."
STRIPE_PUBLISHABLE_KEY="pk_live_..."

# Email Service
SMTP_HOST="smtp.sendgrid.net"
SMTP_PORT="587"
SMTP_USER="apikey"
SMTP_PASS="SG...."

# Database (when migrating from JSON)
DATABASE_URL="postgresql://..."
```

## 📖 Documentation

- **[PRODUCTION.md](./PRODUCTION.md)** - Complete production deployment guide
  - Database migration (Prisma)
  - Real payment integration (Stripe/PayPal)
  - Email service setup
  - Security hardening
  - Vercel deployment
  - Performance optimization

## 🎨 Tech Stack

- **Framework**: Next.js 13 (App Router)
- **Language**: TypeScript
- **Styling**: Plain CSS utilities (no Tailwind for simplicity)
- **State**: React Context API
- **Storage**: JSON files (easily migrates to Prisma)
- **Payments**: Mock (Stripe/PayPal ready)
- **Email**: Mock (Nodemailer/Resend ready)
- **Chatbot**: OpenAI integration ready

## 🤝 Contributing

This is a demo project. Fork and customize as needed!

## 📄 License

MIT License - Use freely for commercial or personal projects

---

**Built with ❤️ for holiday season sales** 🎄✨