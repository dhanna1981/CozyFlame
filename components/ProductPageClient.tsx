'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import BundleSelector from './BundleSelector'
import StockWarning from './StockWarning'
import CountdownTimer from './CountdownTimer'
import OilSelectorModal from './OilSelectorModal'

const AddToCart = dynamic(() => import('./cart/AddToCart'), { ssr: false })

type ProductPageClientProps = {
  product: any
  allProducts: any[]
}

export default function ProductPageClient({ product, allProducts }: ProductPageClientProps) {
  const [selectedBundle, setSelectedBundle] = useState<{ id: string; price: number }>({
    id: 'starter',
    price: 59.99,
  })
  const [showOilModal, setShowOilModal] = useState(false)
  const [selectedOils, setSelectedOils] = useState<string[]>([])

  // Check if this is a bundle product page or diffuser
  const isBundle = product.type === 'BUNDLE'
  const isDiffuser = product.type === 'DIFFUSER'
  const showBundleSelector = isBundle || isDiffuser

  // Get available oils for selection
  const availableOils = allProducts.filter((p: any) => p.type === 'OIL')

  const handleBundleSelect = (bundleId: string, price: number) => {
    setSelectedBundle({ id: bundleId, price })
    
    // Find the actual product for this bundle selection
    let targetProduct = product
    if (bundleId === 'starter') {
      targetProduct = allProducts.find(p => p.id === 'prod-bundle-starter') || product
    } else if (bundleId === 'premium') {
      targetProduct = allProducts.find(p => p.id === 'prod-bundle-premium') || product
    } else if (bundleId === 'single') {
      targetProduct = allProducts.find(p => p.type === 'DIFFUSER') || product
    }
  }

  // For bundle/diffuser products, show the selector; otherwise show simple add to cart
  const displayProduct = showBundleSelector 
    ? (selectedBundle.id === 'starter' 
        ? allProducts.find(p => p.id === 'prod-bundle-starter') 
        : selectedBundle.id === 'premium'
        ? allProducts.find(p => p.id === 'prod-bundle-premium')
        : allProducts.find(p => p.type === 'DIFFUSER')) || product
    : product

  const handleOilSelection = (oilIds: string[]) => {
    setSelectedOils(oilIds)
  }

  const maxOils = selectedBundle.id === 'premium' ? 5 : selectedBundle.id === 'starter' ? 2 : 0

  return (
    <>
      {/* Stock Warning */}
      {displayProduct.stock && displayProduct.stock <= 15 && (
        <StockWarning stock={displayProduct.stock} threshold={15} productName={displayProduct.title} />
      )}

      {/* Countdown Timer */}
      <div style={{ marginBottom: '1.5rem' }}>
        <CountdownTimer 
          endDate={new Date('2025-10-23T23:59:59')} 
          label="Holiday Sale Ends In"
          urgencyLevel="high"
        />
      </div>

      {showBundleSelector && (
        <BundleSelector 
          onSelect={handleBundleSelect} 
          defaultSelected={isBundle ? (product.id === 'prod-bundle-premium' ? 'premium' : 'starter') : 'starter'}
        />
      )}

      {/* Oil Selection for Bundles */}
      {maxOils > 0 && (
        <div style={{ marginBottom: '1.5rem' }}>
          <button
            onClick={() => setShowOilModal(true)}
            style={{
              width: '100%',
              padding: '1rem',
              background: selectedOils.length === maxOils ? '#ecfdf5' : '#f9fafb',
              border: selectedOils.length === maxOils ? '2px solid #10b981' : '2px dashed #d1d5db',
              borderRadius: '8px',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '0.875rem', fontWeight: 600, color: '#374151' }}>
                  {selectedOils.length === 0 && `Choose Your ${maxOils} Essential Oils`}
                  {selectedOils.length > 0 && selectedOils.length < maxOils && `${selectedOils.length}/${maxOils} Oils Selected`}
                  {selectedOils.length === maxOils && `✓ ${maxOils} Oils Selected`}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
                  {selectedOils.length === 0 && 'Click to select your oils'}
                  {selectedOils.length === maxOils && 'Click to change selection'}
                </div>
              </div>
              <div style={{ fontSize: '1.25rem', color: selectedOils.length === maxOils ? '#10b981' : '#9ca3af' }}>
                {selectedOils.length === maxOils ? '✓' : '→'}
              </div>
            </div>
          </button>
        </div>
      )}

      {/* Oil Selection Modal */}
      {showOilModal && (
        <OilSelectorModal
          oils={availableOils}
          maxSelection={maxOils}
          onConfirm={handleOilSelection}
          onClose={() => setShowOilModal(false)}
        />
      )}

      {/* Trust Badges */}
      <div style={{ 
        display: 'flex', 
        gap: '1rem', 
        marginBottom: '1.5rem', 
        flexWrap: 'wrap',
        fontSize: '0.875rem',
        color: '#6b7280'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span>✓</span>
          <span>Free Shipping Over $50</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span>✓</span>
          <span>30-Day Money Back</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span>✓</span>
          <span>1-Year Warranty</span>
        </div>
      </div>

      {/* Add to Cart */}
      <AddToCart product={displayProduct} />

      {/* Why Choose Section */}
      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        background: '#f9fafb', 
        borderRadius: '12px',
        border: '1px solid #e5e7eb'
      }}>
        <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', color: '#111827' }}>
          Why Choose CozyFlame?
        </h4>
        <ul style={{ margin: 0, paddingLeft: '1.25rem', color: '#374151', fontSize: '0.875rem', lineHeight: 1.6 }}>
          <li>Premium quality flame effect creates authentic ambiance</li>
          <li>Ultrasonic technology for silent operation</li>
          <li>7 LED color modes to match any mood</li>
          <li>Auto shut-off when water runs low</li>
          <li>Made with BPA-free, eco-friendly materials</li>
        </ul>
      </div>

      {/* Urgency Element */}
      <div style={{ 
        marginTop: '1.5rem',
        padding: '1rem',
        background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
        borderRadius: '8px',
        border: '2px solid #f59e0b',
        textAlign: 'center'
      }}>
        <div style={{ fontSize: '0.875rem', color: '#92400e', fontWeight: 600 }}>
          🎄 <strong>Holiday Special:</strong> Order by Dec 20th for guaranteed Christmas delivery
        </div>
      </div>
    </>
  )
}
