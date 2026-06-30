import type { Variant } from '../../data/variants'
import type { FeatureItem } from '../../data/features'

interface PriceSummaryProps {
  selectedVariant: Variant
  selectedFeatures: string[]
  featuresData: FeatureItem[]
}

export default function PriceSummary({ selectedVariant, selectedFeatures, featuresData }: PriceSummaryProps) {
  const featuresTotal = featuresData
    .filter(f => selectedFeatures.includes(f.id))
    .reduce((sum, f) => sum + f.price, 0)

  const finalPrice = selectedVariant.price + featuresTotal

  return (
    <div className="p-5 space-y-3" style={{ background: '#0a0a0a' }}>
      {/* Base row */}
      <div className="flex justify-between items-center text-xs">
        <span style={{ color: '#555', letterSpacing: '0.05em' }}>Base price ({selectedVariant.name})</span>
        <span style={{ color: '#aaa', fontFamily: 'monospace' }}>€{selectedVariant.price.toLocaleString()}</span>
      </div>

      {/* Options row */}
      {featuresTotal > 0 && (
        <div className="flex justify-between items-center text-xs">
          <span style={{ color: '#555', letterSpacing: '0.05em' }}>Selected options</span>
          <span style={{ color: '#E8001D', fontFamily: 'monospace' }}>+ €{featuresTotal.toLocaleString()}</span>
        </div>
      )}

      {/* Master Divider line */}
      <div style={{ height: '1px', background: '#1a1a1a', margin: '8px 0' }} />

      {/* Total row */}
      <div className="flex justify-between items-center">
        <span style={{ color: '#fff', fontSize: '12px', fontWeight: 600, letterSpacing: '0.05em' }}>TOTAL</span>
        <span style={{ color: '#fff', fontSize: '18px', fontWeight: 700 }}>
          €{finalPrice.toLocaleString()}
        </span>
      </div>
    </div>
  )
}