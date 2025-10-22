'use client'

import { useState } from 'react'

type BundleOption = {
  id: string
  name: string
  price: number
  originalPrice: number
  savings: number
  includes: string[]
  badge?: string
  recommended?: boolean
}

type BundleSelectorProps = {
  onSelect: (bundleId: string, price: number) => void
  defaultSelected?: string
}

export default function BundleSelector({ onSelect, defaultSelected = 'starter' }: BundleSelectorProps) {
  const [selected, setSelected] = useState(defaultSelected)

  const bundles: BundleOption[] = [
    {
      id: 'single',
      name: 'Diffuser Only',
      price: 39.99,
      originalPrice: 39.99,
      savings: 0,
      includes: ['CozyFlame Aroma Diffuser', 'USB Cable', 'User Manual'],
    },
    {
      id: 'starter',
      name: 'Starter Bundle',
      price: 59.99,
      originalPrice: 69.98,
      savings: 9.99,
      includes: ['CozyFlame Aroma Diffuser', '2 Essential Oils (Your Choice)', 'USB Cable', 'User Manual'],
      badge: '🔥 Best Value',
      recommended: true,
    },
    {
      id: 'premium',
      name: 'Premium Bundle',
      price: 89.99,
      originalPrice: 114.95,
      savings: 24.96,
      includes: ['CozyFlame Aroma Diffuser', '5 Essential Oils (Your Choice)', 'Premium Gift Box', 'USB Cable', 'User Manual'],
      badge: '🎁 Best Gift',
    },
  ]

  const handleSelect = (bundle: BundleOption) => {
    setSelected(bundle.id)
    onSelect(bundle.id, bundle.price)
  }

  return (
    <div style={{ marginBottom: '2rem' }}>
      <h3 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '1rem', color: '#111827' }}>
        Choose Your Bundle
      </h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {bundles.map((bundle) => (
          <button
            key={bundle.id}
            onClick={() => handleSelect(bundle)}
            style={{
              position: 'relative',
              padding: '1.25rem',
              border: selected === bundle.id ? '3px solid #10b981' : '2px solid #e5e7eb',
              borderRadius: '12px',
              background: selected === bundle.id ? '#ecfdf5' : 'white',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.2s',
              boxShadow: selected === bundle.id ? '0 4px 12px rgba(16,185,129,0.15)' : '0 1px 3px rgba(0,0,0,0.05)',
            }}
          >
            {/* Badge */}
            {bundle.badge && (
              <div
                style={{
                  position: 'absolute',
                  top: '-10px',
                  right: '12px',
                  background: bundle.recommended ? '#f59e0b' : '#8b5cf6',
                  color: 'white',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '20px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                }}
              >
                {bundle.badge}
              </div>
            )}

            {/* Radio indicator */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
              <div
                style={{
                  marginTop: '0.25rem',
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  border: selected === bundle.id ? '6px solid #10b981' : '2px solid #d1d5db',
                  flexShrink: 0,
                }}
              />

              <div style={{ flex: 1 }}>
                {/* Title and Price */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <div>
                    <div style={{ fontSize: '1.125rem', fontWeight: 700, color: '#111827' }}>
                      {bundle.name}
                    </div>
                    {bundle.savings > 0 && (
                      <div style={{ fontSize: '0.875rem', color: '#10b981', fontWeight: 600 }}>
                        Save ${bundle.savings.toFixed(2)}
                      </div>
                    )}
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#111827' }}>
                      ${bundle.price.toFixed(2)}
                    </div>
                    {bundle.savings > 0 && (
                      <div style={{ fontSize: '0.875rem', color: '#6b7280', textDecoration: 'line-through' }}>
                        ${bundle.originalPrice.toFixed(2)}
                      </div>
                    )}
                  </div>
                </div>

                {/* Includes */}
                <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                  <div style={{ fontWeight: 600, marginBottom: '0.25rem', color: '#374151' }}>Includes:</div>
                  <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
                    {bundle.includes.map((item, idx) => (
                      <li key={idx} style={{ marginBottom: '0.125rem' }}>{item}</li>
                    ))}
                  </ul>
                </div>

                {/* Free Shipping Badge */}
                {bundle.price >= 50 && (
                  <div
                    style={{
                      marginTop: '0.75rem',
                      display: 'inline-block',
                      background: '#dbeafe',
                      color: '#1e40af',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '6px',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                    }}
                  >
                    ✓ Free Shipping
                  </div>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Value Comparison */}
      <div
        style={{
          marginTop: '1.5rem',
          padding: '1rem',
          background: '#f9fafb',
          borderRadius: '8px',
          border: '1px solid #e5e7eb',
        }}
      >
        <div style={{ fontSize: '0.875rem', color: '#6b7280', textAlign: 'center' }}>
          <strong style={{ color: '#374151' }}>💡 Pro Tip:</strong> Starter Bundle is our most popular choice — get everything you need to start your cozy journey at the best value!
        </div>
      </div>
    </div>
  )
}
