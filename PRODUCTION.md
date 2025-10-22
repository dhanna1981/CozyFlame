# CozyFlame Production Deployment Guide

This document outlines the steps to transition CozyFlame from its current JSON-backed prototype to a production-ready application with real database, payment processing, and deployment infrastructure.

## Table of Contents
- [Database Migration (Prisma + PostgreSQL)](#database-migration)
- [Payment Integration (Stripe & PayPal)](#payment-integration)
- [Admin Security](#admin-security)
- [Email Service](#email-service)
- [Environment Variables](#environment-variables)
- [Vercel Deployment](#vercel-deployment)
- [Production Checklist](#production-checklist)

---

## Database Migration

### 1. Install Prisma

```bash
npm install prisma @prisma/client
npm install -D @types/node
```

### 2. Initialize Prisma

```bash
npx prisma init
```

This creates `prisma/schema.prisma` and `.env` file.

### 3. Define Schema

Replace `prisma/schema.prisma` with:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model Product {
  id              String   @id @default(cuid())
  slug            String   @unique
  title           String
  subtitle        String?
  description     String?
  type            String
  priceCents      Int
  compareAtCents  Int?
  images          String[]
  stock           Int?
  sku             String?
  isActive        Boolean  @default(true)
  scentNotes      String?
  volumeMl        Int?
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  reviews         Review[]
}

model Order {
  id              String   @id @default(cuid())
  email           String
  shippingAddress Json
  items           Json
  subtotalCents   Int
  discountCents   Int      @default(0)
  totalCents      Int
  coupon          String?
  paymentMethod   String
  status          String   @default("PENDING")
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
}

model Coupon {
  id      String  @id @default(cuid())
  code    String  @unique
  type    String
  value   Int
  active  Boolean @default(true)
}

model Review {
  id         String   @id @default(cuid())
  productId  String
  product    Product  @relation(fields: [productId], references: [id])
  rating     Int
  title      String
  comment    String
  author     String
  verified   Boolean  @default(false)
  createdAt  DateTime @default(now())
}

model ChatLog {
  id        String   @id @default(cuid())
  timestamp DateTime @default(now())
  role      String
  message   String
  sessionId String?
}

model EmailLog {
  id      String   @id @default(cuid())
  to      String
  subject String
  body    String
  type    String
  sentAt  DateTime @default(now())
  orderId String?
}

model Admin {
  id       String @id @default(cuid())
  email    String @unique
  password String
}
```

### 4. Run Migrations

```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 5. Replace JSON Store

Create `lib/prisma.ts`:

```typescript
import { PrismaClient } from '@prisma/client'

const globalForPrisma = global as unknown as { prisma: PrismaClient }

export const prisma = globalForPrisma.prisma || new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
```

Replace `lib/jsonstore.ts` imports with Prisma Client calls throughout the codebase.

### 6. Seed Database

Create `prisma/seed.ts`:

```typescript
import { PrismaClient } from '@prisma/client'
import * as bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  // Create products
  await prisma.product.createMany({
    data: [
      { 
        slug: 'cozy-flame-diffuser', 
        title: 'CozyFlame™ Diffuser',
        subtitle: 'Realistic flame effect aroma diffuser',
        description: 'A flame-effect aroma diffuser that turns your room into a cozy retreat.',
        type: 'DIFFUSER',
        priceCents: 4990,
        compareAtCents: 6990,
        images: ['/diffuser1.jpg','/diffuser2.jpg'],
        stock: 120,
        sku: 'CF-DIFF-001'
      },
      // ... add all oils
    ]
  })

  // Create coupons
  await prisma.coupon.createMany({
    data: [
      { code: 'HOLIDAY10', type: 'PERCENT', value: 10, active: true },
      { code: 'B2G1FREE', type: 'B2G1', value: 0, active: true }
    ]
  })

  // Create admin with hashed password
  const hashedPassword = await bcrypt.hash('Password123!', 10)
  await prisma.admin.create({
    data: {
      email: 'admin@cozyflame.test',
      password: hashedPassword
    }
  })
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
```

Run seed:

```bash
npx prisma db seed
```

---

## Payment Integration

### Stripe

#### 1. Install Stripe SDK

```bash
npm install stripe @stripe/stripe-js
```

#### 2. Create Stripe Checkout Session

Replace mock payment in `/app/api/checkout/route.ts`:

```typescript
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16'
})

// In create_order action:
const session = await stripe.checkout.sessions.create({
  payment_method_types: ['card'],
  line_items: items.map(item => ({
    price_data: {
      currency: 'usd',
      product_data: { name: item.title },
      unit_amount: item.priceCents,
    },
    quantity: item.qty,
  })),
  mode: 'payment',
  success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/thank-you?orderId=${orderId}`,
  cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/checkout`,
})

return NextResponse.json({ sessionId: session.id, url: session.url })
```

#### 3. Handle Webhook

Create `/app/api/webhooks/stripe/route.ts`:

```typescript
import { headers } from 'next/headers'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function POST(req: Request) {
  const body = await req.text()
  const signature = headers().get('stripe-signature')!

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err) {
    return new Response('Webhook signature verification failed', { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session
    // Update order status to PAID in database
  }

  return new Response(JSON.stringify({ received: true }))
}
```

### PayPal

#### 1. Install PayPal SDK

```bash
npm install @paypal/checkout-server-sdk
```

#### 2. Create PayPal Order

```typescript
import paypal from '@paypal/checkout-server-sdk'

const environment = new paypal.core.SandboxEnvironment(
  process.env.PAYPAL_CLIENT_ID!,
  process.env.PAYPAL_CLIENT_SECRET!
)
const client = new paypal.core.PayPalHttpClient(environment)

// Create order
const request = new paypal.orders.OrdersCreateRequest()
request.prefer('return=representation')
request.requestBody({
  intent: 'CAPTURE',
  purchase_units: [{
    amount: {
      currency_code: 'USD',
      value: (totalCents / 100).toFixed(2)
    }
  }]
})

const order = await client.execute(request)
return NextResponse.json({ orderId: order.result.id })
```

---

## Admin Security

### 1. Install bcrypt and JWT

```bash
npm install bcrypt jsonwebtoken
npm install -D @types/bcrypt @types/jsonwebtoken
```

### 2. Hash Passwords

Replace plain-text password check in `/app/api/admin/login/route.ts`:

```typescript
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const admin = await prisma.admin.findUnique({ where: { email: 'admin@cozyflame.test' } })

if (!admin || !(await bcrypt.compare(password, admin.password))) {
  return NextResponse.json({ success: false, error: 'Invalid credentials' }, { status: 401 })
}

const token = jwt.sign({ adminId: admin.id }, process.env.JWT_SECRET!, { expiresIn: '24h' })
```

### 3. Verify JWT Middleware

Create `lib/auth.ts`:

```typescript
import jwt from 'jsonwebtoken'
import { NextRequest } from 'next/server'

export function verifyAdmin(req: NextRequest) {
  const token = req.cookies.get('admin_session')?.value
  if (!token) throw new Error('Unauthorized')
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!)
    return decoded
  } catch {
    throw new Error('Invalid token')
  }
}
```

Use in admin API routes:

```typescript
import { verifyAdmin } from '@/lib/auth'

export async function GET(req: NextRequest) {
  try {
    verifyAdmin(req)
    // ... protected logic
  } catch {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
}
```

---

## Email Service

### 1. Install Nodemailer or Resend

```bash
npm install nodemailer  # or: npm install resend
```

### 2. Replace Mock Email

Update `lib/email.ts`:

```typescript
import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
})

export async function sendOrderConfirmation(orderId: string, email: string, totalCents: number) {
  await transporter.sendMail({
    from: 'orders@cozyflame.com',
    to: email,
    subject: `Order Confirmation #${orderId.substring(0, 8)}`,
    html: `<h1>Thank you for your order!</h1><p>Order ID: ${orderId}</p><p>Total: $${(totalCents / 100).toFixed(2)}</p>`
  })
}
```

---

## Environment Variables

Create `.env.example`:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/cozyflame"

# Stripe
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# PayPal
PAYPAL_CLIENT_ID="..."
PAYPAL_CLIENT_SECRET="..."

# OpenAI
OPENAI_API_KEY="sk-..."

# Admin
JWT_SECRET="your-secret-key-change-in-production"

# Email (SMTP)
SMTP_HOST="smtp.sendgrid.net"
SMTP_PORT="587"
SMTP_USER="apikey"
SMTP_PASS="SG...."

# App
NEXT_PUBLIC_BASE_URL="https://cozyflame.com"
```

---

## Vercel Deployment

### 1. Install Vercel CLI

```bash
npm i -g vercel
```

### 2. Configure `vercel.json`

```json
{
  "buildCommand": "prisma generate && next build",
  "devCommand": "next dev",
  "installCommand": "npm install",
  "framework": "nextjs",
  "regions": ["iad1"]
}
```

### 3. Set Environment Variables

In Vercel Dashboard → Settings → Environment Variables, add all variables from `.env.example`.

### 4. Deploy

```bash
vercel --prod
```

### 5. Set Up Database

Use Vercel Postgres or external provider (Supabase, Railway, Neon):

```bash
# For Vercel Postgres
vercel env pull .env.local
npx prisma migrate deploy
```

---

## Production Checklist

- [ ] Database migrated to PostgreSQL with Prisma
- [ ] All JSON file reads/writes replaced with Prisma queries
- [ ] Stripe integration tested with test keys
- [ ] PayPal integration tested with sandbox
- [ ] Admin passwords hashed with bcrypt
- [ ] JWT authentication implemented
- [ ] Email service configured (SendGrid/Resend)
- [ ] Environment variables set in Vercel
- [ ] Prisma migrations run on production database
- [ ] HTTPS enabled
- [ ] Domain configured (DNS A/CNAME records)
- [ ] Analytics added (Google Analytics / Vercel Analytics)
- [ ] Error monitoring (Sentry)
- [ ] Rate limiting on API routes
- [ ] CORS configured for API
- [ ] OpenAI API key added (if using real chatbot)
- [ ] Review/test all payment flows end-to-end
- [ ] Set up automated backups for database
- [ ] Configure CDN for static assets
- [ ] Add security headers (helmet.js)
- [ ] Run Lighthouse audit and optimize performance
- [ ] Test mobile responsiveness
- [ ] Legal pages: Privacy Policy, Terms of Service, Refund Policy

---

## Additional Production Enhancements

### Rate Limiting

```bash
npm install express-rate-limit
```

Create middleware for API routes to prevent abuse.

### Monitoring

```bash
npm install @sentry/nextjs
npx @sentry/wizard@latest -i nextjs
```

### CDN & Image Optimization

Use Vercel's built-in Image Optimization or Cloudinary:

```typescript
import Image from 'next/image'

<Image src="/diffuser1.jpg" width={600} height={400} alt="CozyFlame Diffuser" />
```

### A/B Testing

Integrate with Vercel Edge Config or Optimizely for feature flags and A/B tests.

---

**CozyFlame is now production-ready!** 🎉
