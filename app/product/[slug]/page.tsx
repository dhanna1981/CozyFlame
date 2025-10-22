import { notFound } from 'next/navigation'
import { readJSON } from '../../../lib/jsonstore'
import dynamic from 'next/dynamic'
import { Metadata } from 'next'
import ProductViewTracker from '../../../components/ProductViewTracker'

const AddToCart = dynamic(() => import('../../../components/cart/AddToCart'), { ssr: false })
const Reviews = dynamic(() => import('../../../components/Reviews'), { ssr: false })
const CrossSell = dynamic(() => import('../../../components/CrossSell'), { ssr: false })
const BundleSelector = dynamic(() => import('../../../components/BundleSelector'), { ssr: false })

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const seed = await readJSON('seed.json')
  const products = seed.products || []
  const product = products.find((p: any) => p.slug === params.slug)
  
  if (!product) {
    return { title: 'Product Not Found' }
  }

  return {
    title: `${product.title} - CozyFlame`,
    description: product.description || product.subtitle || `Shop ${product.title} at CozyFlame`,
    openGraph: {
      title: product.title,
      description: product.description || product.subtitle,
      images: product.images || [],
    },
  }
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const seed = await readJSON('seed.json')
  const products = seed.products || []
  const product = products.find((p: any) => p.slug === params.slug)
  if (!product) return notFound()

  const ProductPageClientComponent = dynamic(() => import('../../../components/ProductPageClient'), { ssr: false })

  return (
    <div className="container mx-auto p-6">
      <ProductViewTracker product={product} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
        {product.imageUrl && (
          <div>
            <img 
              src={product.imageUrl} 
              alt={product.title}
              style={{ width: '100%', maxWidth: '500px', height: 'auto', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
            />
          </div>
        )}
        <div style={{ gridColumn: product.imageUrl ? 'auto' : '1 / -1' }}>
          {/* Badge for bundles */}
          {product.type === 'BUNDLE' && (
            <div style={{ 
              display: 'inline-block', 
              background: '#10b981', 
              color: 'white', 
              padding: '0.25rem 0.75rem', 
              borderRadius: '20px', 
              fontSize: '0.75rem', 
              fontWeight: 700,
              marginBottom: '0.75rem'
            }}>
              {product.id === 'prod-bundle-premium' ? '🎁 Premium Bundle' : '🔥 Best Value'}
            </div>
          )}
          
          <h1 className="text-3xl font-bold">{product.title}</h1>
          <p className="mt-2" style={{ color: '#6b7280', fontSize: '1.125rem' }}>{product.description}</p>
          
          {/* Price Display */}
          <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#111827' }}>
              ${(product.priceCents / 100).toFixed(2)}
            </div>
            {product.type === 'BUNDLE' && (
              <>
                <div style={{ fontSize: '1.25rem', color: '#9ca3af', textDecoration: 'line-through' }}>
                  ${product.id === 'prod-bundle-premium' ? '114.95' : '69.98'}
                </div>
                <div style={{ 
                  background: '#dcfce7', 
                  color: '#166534', 
                  padding: '0.25rem 0.5rem', 
                  borderRadius: '6px',
                  fontSize: '0.875rem',
                  fontWeight: 700
                }}>
                  Save ${product.id === 'prod-bundle-premium' ? '24.96' : '9.99'}
                </div>
              </>
            )}
          </div>

          {/* Reviews */}
          <div style={{ marginTop: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ color: '#f59e0b', fontSize: '1.125rem' }}>★★★★★</div>
            <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>4.8 out of 5 (512 reviews)</div>
          </div>

          {/* Interactive Bundle Selector and Add to Cart */}
          <div className="mt-6">
            <ProductPageClientComponent product={product} allProducts={products} />
          </div>
        </div>
      </div>
      <CrossSell currentProductId={product.id} />
      <Reviews productId={product.id} />
    </div>
  )
}
