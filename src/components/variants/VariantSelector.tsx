import type { Variant } from '../../data/variants'

interface VariantSelectorProps {
  selectedVariant: Variant
  onVariantChange: (variant: Variant) => void
  variantsData: Variant[]
}

export default function VariantSelector({ selectedVariant, onVariantChange, variantsData }: VariantSelectorProps) {
  return (
    <div className="space-y-3">
      {variantsData.map((variant) => {
        const isSelected = selectedVariant.id === variant.id
        return (
          <div
            key={variant.id}
            onClick={() => onVariantChange(variant)}
            className="p-4 rounded border transition-all duration-200 cursor-pointer text-left flex flex-col gap-1 select-none"
            style={{
              background: isSelected ? '#161616' : '#0f0f0f',
              borderColor: isSelected ? '#E8001D' : '#1e1e1e',
            }}
          >
            <div className="flex justify-between items-center">
              <span 
                style={{ 
                  color: isSelected ? '#fff' : '#aaa', 
                  fontWeight: isSelected ? 600 : 400,
                  fontSize: '14px' 
                }}
              >
                {variant.name}
              </span>
              <span style={{ color: isSelected ? '#E8001D' : '#555', fontSize: '13px', fontWeight: 600 }}>
                €{variant.price.toLocaleString()}
              </span>
            </div>
            <span style={{ color: '#555', fontSize: '11px' }}>
              {variant.subtitle}
            </span>
          </div>
        )
      })}
    </div>
  )
}