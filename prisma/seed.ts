import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  // Admin user
  const hashed = await bcrypt.hash('Password123!', 10)
  await prisma.adminUser.upsert({
    where: { email: 'admin@cozyflame.test' },
    update: { passwordHash: hashed, role: 'ADMIN' },
    create: { email: 'admin@cozyflame.test', passwordHash: hashed, role: 'ADMIN' }
  })

  // Diffuser
  const diffuser = await prisma.product.upsert({
    where: { slug: 'cozy-flame-diffuser' },
    update: {},
    create: {
      slug: 'cozy-flame-diffuser',
      title: 'CozyFlame™ Diffuser',
      subtitle: 'Realistic flame effect aroma diffuser',
      description: 'A flame-effect aroma diffuser that turns your room into a cozy retreat.',
      type: 'DIFFUSER',
      priceCents: 4990,
      compareAtCents: 6990,
      images: ['/public/diffuser1.jpg','/public/diffuser2.jpg','/public/diffuser3.jpg'],
      stock: 120,
      sku: 'CF-DIFF-001',
      isActive: true
    }
  })

  // Oils
  const oils = [
    { slug: 'lavender-calm', title: 'Lavender Calm', scentNotes: 'Floral, soothing' },
    { slug: 'eucalyptus-breathe', title: 'Eucalyptus Breathe', scentNotes: 'Herbal, spa-like' },
    { slug: 'sweet-orange-joy', title: 'Sweet Orange Joy', scentNotes: 'Bright citrus' },
    { slug: 'peppermint-focus', title: 'Peppermint Focus', scentNotes: 'Minty, energizing' },
    { slug: 'tea-tree-purify', title: 'Tea Tree Purify', scentNotes: 'Clean, medicinal' },
    { slug: 'holiday-blend-cozy-pine', title: 'Holiday Blend Cozy Pine', scentNotes: 'Pine, vanilla warmth' }
  ]

  for (const o of oils) {
    await prisma.product.upsert({
      where: { slug: o.slug },
      update: {},
      create: {
        slug: o.slug,
        title: o.title,
        subtitle: `${o.title} (10 ml)`,
        description: `${o.title} - ${o.scentNotes}`,
        type: 'OIL',
        priceCents: 995,
        images: ['/public/oil1.jpg'],
        stock: 500,
        sku: `CF-OIL-${o.slug.toUpperCase()}`,
        scentNotes: o.scentNotes,
        volumeMl: 10
      }
    })
  }

  // Bundle rule Any 3 oils = $24.95 => 2495 cents
  await prisma.oilBundleRule.upsert({
    where: { id: 'bundle_any3' },
    update: {},
    create: {
      id: 'bundle_any3',
      name: 'Any 3 Oils for $24.95',
      minItems: 3,
      discountType: 'FIXED',
      discountValueCents: 2495,
      active: true
    }
  })

  // Cross-sells
  await prisma.crossSellRule.upsert({
    where: { id: 'cs_diffuser_add' },
    update: {},
    create: {
      id: 'cs_diffuser_add',
      triggerProductId: diffuser.id,
      triggerType: 'ADD_TO_CART',
      targetProductIds: [
        (await prisma.product.findUnique({ where: { slug: 'lavender-calm' } }))!.id,
        (await prisma.product.findUnique({ where: { slug: 'sweet-orange-joy' } }))!.id,
        (await prisma.product.findUnique({ where: { slug: 'peppermint-focus' } }))!.id
      ],
      message: 'Customers who bought this also love these oils.',
      priority: 10,
      active: true
    }
  })

  // Coupons
  await prisma.coupon.upsert({
    where: { code: 'HOLIDAY10' },
    update: {},
    create: { code: 'HOLIDAY10', type: 'PERCENT', value: 10, active: true }
  })

  await prisma.coupon.upsert({
    where: { code: 'B2G1FREE' },
    update: {},
    create: { code: 'B2G1FREE', type: 'B2G1', value: 0, active: true }
  })

  console.log('Seed complete')
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
