import Link from 'next/link'
import { readJSON } from '../lib/jsonstore'
import dynamic from 'next/dynamic'
import { Metadata } from 'next'
import Hero from '../components/Hero'

const Countdown = dynamic(() => import('../components/Countdown'), { ssr: false })
const OilCard = dynamic(() => import('../components/OilCard'), { ssr: false })

export const metadata: Metadata = {
  title: 'CozyFlame - Realistic Flame Aroma Diffusers & Essential Oils',
  description: 'Transform your home into a cozy winter escape with CozyFlame diffusers and premium essential oils. Holiday sale - 3 oils for $24.95!',
  keywords: ['aroma diffuser', 'essential oils', 'flame diffuser', 'home fragrance', 'holiday gifts'],
  openGraph: {
    title: 'CozyFlame - Realistic Flame Aroma Diffusers',
    description: 'Turn your home into a cozy retreat with our flame-effect diffusers',
    images: ['/og-image.jpg'],
  },
}

export default async function Home() {
  const seed = await readJSON('seed.json')
  const products = seed.products || []
  // Get the Starter Bundle as the hero product (highest profit margin)
  const starterBundle = products.find((p: any) => p.id === 'prod-bundle-starter') || products.find((p: any) => p.type === 'BUNDLE') || products[0]
  const diffuser = products.find((p: any) => p.type === 'DIFFUSER') || products[0]
  const oils = products.filter((p: any) => p.type === 'OIL').slice(0, 3)

  return (
    <div>
      {/* New Hero component (focused conversion) - featuring Starter Bundle */}
      <Hero product={starterBundle} />

      {/* Countdown */}
      <section style={{ background: '#fef3c7', padding: '2rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem' }}>🎄 Holiday Sale Ends In…</h2>
        <Countdown />
        <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#92400e' }}>Use code <strong>HOLIDAY10</strong> for 10% off!</p>
      </section>

      {/* Featured Diffuser Product - Call to Action */}
      {diffuser && (
        <section style={{ background: '#f9fafb', padding: '4rem 2rem' }}>
          <div className="container" style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div style={{ background: 'white', borderRadius: '16px', boxShadow: '0 10px 40px rgba(0,0,0,0.1)', overflow: 'hidden', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
              <div style={{ background: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
                {diffuser.imageUrl ? (
                  <img 
                    src={diffuser.imageUrl} 
                    alt={diffuser.title} 
                    style={{ 
                      width: '100%',
                      height: 'auto',
                      maxHeight: '500px',
                      objectFit: 'contain',
                      borderRadius: '8px'
                    }} 
                  />
                ) : (
                  <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', width: '100%', height: '400px', borderRadius: '8px' }}></div>
                )}
              </div>
              <div style={{ padding: '3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ fontSize: '0.875rem', color: '#f59e0b', fontWeight: '700', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>🔥 Best Seller</div>
                <h2 style={{ fontSize: '2.25rem', fontWeight: 'bold', marginBottom: '1rem', lineHeight: '1.2', color: '#111827' }}>{diffuser.title}</h2>
                <p style={{ color: '#6b7280', marginBottom: '2rem', fontSize: '1.125rem', lineHeight: '1.7' }}>{diffuser.description || 'Transform your space with our premium flame diffuser. Creates a warm, cozy ambiance while filling your room with delightful aromas.'}</p>
                <div style={{ marginBottom: '2rem' }}>
                  <span style={{ fontSize: '3rem', fontWeight: 'bold', color: '#10b981' }}>${(diffuser.priceCents / 100).toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <Link
                    href={`/product/${diffuser.slug}`}
                    style={{
                      display: 'inline-block',
                      padding: '1.25rem 2.5rem',
                      background: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)',
                      color: 'white',
                      textAlign: 'center',
                      borderRadius: '12px',
                      textDecoration: 'none',
                      fontWeight: '700',
                      fontSize: '1.125rem',
                      boxShadow: '0 6px 20px rgba(245, 158, 11, 0.4)',
                      transition: 'all 0.3s',
                      flex: 1
                    }}
                  >
                    Add to Cart 🛒
                  </Link>
                </div>
                <div style={{ marginTop: '2rem', padding: '1rem', background: '#f0fdf4', borderRadius: '8px', border: '1px solid #bbf7d0' }}>
                  <p style={{ fontSize: '0.875rem', color: '#166534', margin: 0 }}>
                    ✓ Free shipping on orders over $50<br/>
                    ✓ 30-day money-back guarantee<br/>
                    ✓ In stock and ready to ship
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Essential Oils Grid */}
      {oils.length > 0 && (
        <section className="container py-20">
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '1rem' }}>Essential Oils</h2>
          <p style={{ textAlign: 'center', color: '#6b7280', marginBottom: '3rem', fontSize: '1.125rem' }}>Premium aromatherapy oils for your wellness</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
            {oils.map((oil: any) => (
              <OilCard key={oil.id} oil={oil} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link
              href="/oils"
              style={{
                display: 'inline-block',
                padding: '0.75rem 2rem',
                background: '#6366f1',
                color: 'white',
                borderRadius: '4px',
                textDecoration: 'none',
                fontWeight: '600'
              }}
            >
              View All Essential Oils
            </Link>
          </div>
        </section>
      )}

      {/* Social Proof */}
      <section style={{ background: '#f9fafb', padding: '4rem 2rem' }}>
        <div className="container">
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '3rem' }}>What Customers Say</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {[
              { name: 'Sarah M.', text: 'This diffuser is AMAZING! The flame effect is so realistic and it makes my living room feel like a spa.', stars: 5 },
              { name: 'Mike T.', text: 'Got the 3-oil bundle deal. Great value and the scents are incredible. Highly recommend!', stars: 5 },
              { name: 'Jessica L.', text: 'Perfect holiday gift! Bought 3 for family. Everyone loves it. Ships fast too!', stars: 5 }
            ].map((review, idx) => (
              <div key={idx} style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <div style={{ color: '#fbbf24', marginBottom: '0.5rem', fontSize: '1.25rem' }}>★★★★★</div>
                <p style={{ color: '#374151', marginBottom: '1rem' }}>"{review.text}"</p>
                <p style={{ fontWeight: '600', color: '#6b7280' }}>— {review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container py-20">
        <h2 style={{ fontSize: '2rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '3rem' }}>Frequently Asked Questions</h2>
        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {[
            { q: 'How does the bundle deal work?', a: 'Buy any 3 essential oils and pay only $24.95 total! The discount is automatically applied at checkout.' },
            { q: 'What is included with the diffuser?', a: 'The CozyFlame Diffuser comes with a USB power cable, user manual, and a 1-year warranty.' },
            { q: 'How long does shipping take?', a: 'Most orders arrive within 5-7 business days. You will receive a tracking number via email.' },
            { q: 'Can I use my own essential oils?', a: 'Yes! The diffuser works with any water-based essential oils.' },
            { q: 'Is there a return policy?', a: 'Absolutely. We offer a 30-day money-back guarantee if you are not completely satisfied.' }
          ].map((faq, idx) => (
            <div key={idx} style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <h3 style={{ fontWeight: '600', fontSize: '1.125rem', marginBottom: '0.75rem' }}>{faq.q}</h3>
              <p style={{ color: '#6b7280' }}>{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
