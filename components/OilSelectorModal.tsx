'use client'

import { useState } from 'react'

type Oil = {
  id: string
  title: string
  description: string
  imageUrl?: string
  scentNotes: string
}

type OilSelectorModalProps = {
  oils: Oil[]
  maxSelection: number
  onConfirm: (selectedOilIds: string[]) => void
  onClose: () => void
}

export default function OilSelectorModal({ oils, maxSelection, onConfirm, onClose }: OilSelectorModalProps) {
  const [selected, setSelected] = useState<string[]>([])

  const toggleOil = (oilId: string) => {
    if (selected.includes(oilId)) {
      setSelected(selected.filter(id => id !== oilId))
    } else if (selected.length < maxSelection) {
      setSelected([...selected, oilId])
    }
  }

  const handleConfirm = () => {
    if (selected.length === maxSelection) {
      onConfirm(selected)
      onClose()
    }
  }

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        padding: '1rem',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: 'white',
          borderRadius: '16px',
          maxWidth: '700px',
          width: '100%',
          maxHeight: '90vh',
          overflow: 'auto',
          padding: '2rem',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ marginBottom: '1.5rem', borderBottom: '2px solid #f3f4f6', paddingBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0, color: '#111827' }}>
            Choose Your Essential Oils
          </h2>
          <p style={{ marginTop: '0.5rem', color: '#6b7280', fontSize: '0.875rem' }}>
            Select {maxSelection} oils for your bundle ({selected.length}/{maxSelection} selected)
          </p>
        </div>

        {/* Oil Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          {oils.map((oil) => {
            const isSelected = selected.includes(oil.id)
            const canSelect = selected.length < maxSelection || isSelected

            return (
              <button
                key={oil.id}
                onClick={() => toggleOil(oil.id)}
                disabled={!canSelect}
                style={{
                  padding: '1rem',
                  border: isSelected ? '3px solid #10b981' : '2px solid #e5e7eb',
                  borderRadius: '12px',
                  background: isSelected ? '#ecfdf5' : 'white',
                  cursor: canSelect ? 'pointer' : 'not-allowed',
                  opacity: canSelect ? 1 : 0.5,
                  textAlign: 'left',
                  transition: 'all 0.2s',
                  position: 'relative',
                }}
              >
                {isSelected && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '8px',
                      right: '8px',
                      background: '#10b981',
                      color: 'white',
                      borderRadius: '50%',
                      width: '24px',
                      height: '24px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                    }}
                  >
                    ✓
                  </div>
                )}

                {oil.imageUrl && (
                  <img
                    src={oil.imageUrl}
                    alt={oil.title}
                    style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '8px', marginBottom: '0.75rem' }}
                  />
                )}

                <div style={{ fontWeight: 700, fontSize: '0.875rem', color: '#111827', marginBottom: '0.25rem' }}>
                  {oil.title.replace(' Essential Oil', '').replace(' - Calm & Relaxation', '').replace(' - Energize & Uplift', '').replace(' - Focus & Clarity', '')}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#6b7280', lineHeight: 1.4 }}>
                  {oil.scentNotes}
                </div>
              </button>
            )
          })}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
          <button
            onClick={onClose}
            style={{
              padding: '0.75rem 1.5rem',
              background: 'transparent',
              border: '2px solid #e5e7eb',
              borderRadius: '8px',
              fontWeight: 600,
              color: '#6b7280',
              cursor: 'pointer',
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={selected.length !== maxSelection}
            style={{
              padding: '0.75rem 2rem',
              background: selected.length === maxSelection ? '#10b981' : '#d1d5db',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 700,
              color: 'white',
              cursor: selected.length === maxSelection ? 'pointer' : 'not-allowed',
            }}
          >
            {selected.length === maxSelection
              ? `Confirm Selection`
              : `Select ${maxSelection - selected.length} More`}
          </button>
        </div>

        {/* Info */}
        <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#f9fafb', borderRadius: '8px', fontSize: '0.875rem', color: '#6b7280' }}>
          💡 <strong style={{ color: '#374151' }}>Tip:</strong> Each essential oil comes in a 10ml bottle — perfect for 20-30 uses in your diffuser.
        </div>
      </div>
    </div>
  )
}
