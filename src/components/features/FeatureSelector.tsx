import type { FeatureGroup } from '../../data/features'

interface FeatureSelectorProps {
  selectedFeatures: string[]
  onFeaturesChange: (features: string[]) => void
  featuresData: FeatureGroup[]
}

export default function FeatureSelector({ selectedFeatures, onFeaturesChange, featuresData }: FeatureSelectorProps) {
  const toggleFeature = (featureId: string) => {
    if (selectedFeatures.includes(featureId)) {
      onFeaturesChange(selectedFeatures.filter(id => id !== featureId))
    } else {
      onFeaturesChange([...selectedFeatures, featureId])
    }
  }

  return (
    <div className="space-y-6">
      {featuresData.map((group) => (
        <div key={group.category} className="space-y-2">
          {/* Category Dropdown Title Header */}
          <h4 className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-2 text-left">
            {group.category}
          </h4>

          {/* Sub-loop rendering the items belonging to this category group */}
          {group.items.map((item) => {
            const isChecked = selectedFeatures.includes(item.id)
            return (
              <div
                key={item.id}
                onClick={() => toggleFeature(item.id)}
                className="p-4 rounded border transition-all duration-150 cursor-pointer select-none flex flex-col gap-2 text-left"
                style={{
                  background: isChecked ? '#121212' : '#0f0f0f',
                  borderColor: isChecked ? '#E8001D' : '#1a1a1a',
                }}
              >
                {/* Upper row containing label, price increment, and status check */}
                <div className="flex items-center justify-between w-full">
                  <div className="flex flex-col gap-0.5 max-w-[70%]">
                    <span style={{ color: isChecked ? '#fff' : '#ccc', fontSize: '13px', fontWeight: isChecked ? 500 : 400 }}>
                      {item.name}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <span style={{ color: isChecked ? '#fff' : '#666', fontSize: '12px', fontWeight: 500 }}>
                      + €{item.price}
                    </span>
                    {/* Custom High-Tech Checkbox indicator */}
                    <div 
                      className="w-4 h-4 rounded-sm border flex items-center justify-center transition-all"
                      style={{
                        borderColor: isChecked ? '#E8001D' : '#333',
                        background: isChecked ? '#E8001D' : 'transparent'
                      }}
                    >
                      {isChecked && (
                        <svg width="10" height="8" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      )}
                    </div>
                  </div>
                </div>

                {/* Lower row displaying descriptive features bullet strings */}
                <ul className="list-disc pl-4 space-y-0.5 text-left">
                  {item.details.map((detail, idx) => (
                    <li key={idx} style={{ color: '#555', fontSize: '11px', lineHeight: '1.4' }}>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}