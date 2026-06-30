import { useState } from 'react'
import type { Variant } from '../../data/variants'
import type { FeatureGroup } from '../../data/features'
import PriceSummary from '../common/PriceSummary'
import { printSummaryLayout } from '../common/PriceSummaryPrintLayout'

interface SidebarProps {
    selectedVariant: Variant
    onVariantChange: (variant: Variant) => void
    selectedFeatures: string[]
    onFeaturesChange: (features: string[]) => void
    variantsData: Variant[]
    featuresData: FeatureGroup[]
}

type TabType = 'features' | 'variants' | null

export default function Sidebar({
    selectedVariant,
    onVariantChange,
    selectedFeatures,
    onFeaturesChange,
    variantsData,
    featuresData,
}: SidebarProps) {

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024
    const [activeTab, setActiveTab] = useState<TabType>(isMobile ? 'features' : 'variants')
    const [openFeatureCats, setOpenFeatureCats] = useState<string[]>(['Exterior Features'])
    const [filterTransmission, setFilterTransmission] = useState<string | null>(null)
    const [filterFuel, setFilterFuel] = useState<string | null>(null)
    const [filterSeats, setFilterSeats] = useState<string | null>(null)

    const toggleFeatureCategory = (cat: string) => {
        setOpenFeatureCats(prev =>
            prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
        )
    }

    const toggleFeatureItem = (itemId: string) => {
        if (selectedFeatures.includes(itemId)) {
            onFeaturesChange(selectedFeatures.filter(id => id !== itemId))
        } else {
            onFeaturesChange([...selectedFeatures, itemId])
        }
    }

    const filteredVariants = variantsData.filter(v => {
        if (filterTransmission && v.transmission !== filterTransmission) return false
        if (filterFuel && v.fuel !== filterFuel) return false
        if (filterSeats && v.seats !== filterSeats) return false
        return true
    })


    return (
        <div className="w-full h-full lg:w-[340px] flex flex-col">
            <aside
                className="h-full flex flex-col flex-1"
                style={{
                    background: '#0f0f0f',
                    borderRight: '1px solid #1e1e1e',
                    overflow: 'hidden',
                    minHeight: 0,
                }}
            >
                {/* ── SCROLLABLE CONTENT ── */}
                <div
                    className="flex-1 overflow-y-auto"
                    style={{
                        scrollbarWidth: 'thin',
                        scrollbarColor: '#E8001D #0f0f0f',
                        minHeight: 0,
                        maxHeight: 'calc(100% - 160px)',
                    }}
                >
                    <div className={`p-4 ${isMobile ? 'space-y-2' : 'space-y-4'}`}>

                        {/* FEATURES ACCORDION */}
                        <div className="border rounded" style={{ borderColor: '#1e1e1e', background: '#0a0a0a' }}>
                            <button
                                onClick={() => setActiveTab(prev => prev === 'features' ? null : 'features')}
                                className="w-full p-4 flex justify-between items-center text-xs font-bold tracking-wider text-neutral-400 uppercase outline-none"
                            >
                                <span>Features Configuration</span>
                                <span style={{ color: activeTab === 'features' ? '#E8001D' : '#555' }}>
                                    {activeTab === 'features' ? '▲' : '▼'}
                                </span>
                            </button>

                            {activeTab === 'features' && (
                                <div className="p-3 border-t space-y-3" style={{ borderColor: '#1e1e1e' }}>
                                    {featuresData.map(group => {
                                        const isCatOpen = openFeatureCats.includes(group.category)
                                        return (
                                            <div key={group.category} className="border rounded" style={{ borderColor: '#161616' }}>
                                                <button
                                                    onClick={() => toggleFeatureCategory(group.category)}
                                                    className="w-full px-3 py-2.5 flex justify-between items-center text-xs font-semibold text-neutral-300 bg-[#121212]"
                                                >
                                                    <span>{group.category}</span>
                                                    <span style={{ fontSize: '10px', color: '#666' }}>{isCatOpen ? '—' : '+'}</span>
                                                </button>

                                                {isCatOpen && (
                                                    <div className="p-2 space-y-2 bg-[#0f0f0f]">
                                                        {group.items.map((item) => {
                                                            const isSelected = selectedFeatures.includes(item.id)
                                                            return (
                                                                <div
                                                                    key={item.id}
                                                                    onClick={() => toggleFeatureItem(item.id)}
                                                                    className="p-3 rounded border cursor-pointer transition-all"
                                                                    style={{
                                                                        borderColor: isSelected ? '#E8001D' : '#1e1e1e',
                                                                        background: isSelected ? '#141414' : '#0a0a0a'
                                                                    }}
                                                                >
                                                                    <div className="flex justify-between items-center mb-1">
                                                                        <span style={{ fontSize: '13px', color: isSelected ? '#fff' : '#ccc' }}>{item.name}</span>
                                                                        <span style={{ fontSize: '11px', color: '#E8001D', fontWeight: 600 }}>+€{item.price}</span>
                                                                    </div>
                                                                    <ul className="list-disc pl-4 space-y-0.5 text-left">
                                                                        {item.details.map((detail, idx) => (
                                                                            <li key={idx} style={{ color: '#555', fontSize: '10.5px', lineHeight: '1.3' }}>
                                                                                {detail}
                                                                            </li>
                                                                        ))}
                                                                    </ul>
                                                                </div>
                                                            )
                                                        })}
                                                    </div>
                                                )}
                                            </div>
                                        )
                                    })}
                                </div>
                            )}
                        </div>

                        {/* VARIANTS ACCORDION */}
                        <div className="border rounded" style={{ borderColor: '#1e1e1e', background: '#0a0a0a' }}>
                            <button
                                onClick={() => setActiveTab(prev => prev === 'variants' ? null : 'variants')}
                                className="w-full p-4 flex justify-between items-center text-xs font-bold tracking-wider text-neutral-400 uppercase outline-none"
                            >
                                <span>Engine & Variants</span>
                                <span style={{ color: activeTab === 'variants' ? '#E8001D' : '#555' }}>
                                    {activeTab === 'variants' ? '▲' : '▼'}
                                </span>
                            </button>

                            {activeTab === 'variants' && (
                                <div className="p-3 border-t space-y-4" style={{ borderColor: '#1e1e1e' }}>

                                    {/* FILTERS */}
                                    <div className="space-y-2 p-2 rounded bg-[#111] border border-[#1a1a1a]">
                                        <div className="text-[10px] tracking-wider text-neutral-500 font-bold uppercase">Dynamic Filters</div>

                                        <div className="flex gap-1 items-center justify-between text-xs">
                                            <span style={{ color: '#666' }}>Gearbox:</span>
                                            <div className="flex gap-1">
                                                {['MT', 'AT'].map(type => (
                                                    <button
                                                        key={type}
                                                        onClick={() => setFilterTransmission(filterTransmission === type ? null : type)}
                                                        className="px-2 py-0.5 rounded text-[11px] font-mono transition-all"
                                                        style={{ background: filterTransmission === type ? '#E8001D' : '#1f1f1f', color: '#fff' }}
                                                    >
                                                        {type}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="flex gap-1 items-center justify-between text-xs">
                                            <span style={{ color: '#666' }}>Fuel:</span>
                                            <div className="flex gap-1">
                                                {['Petrol', 'Diesel'].map(type => (
                                                    <button
                                                        key={type}
                                                        onClick={() => setFilterFuel(filterFuel === type ? null : type)}
                                                        className="px-2 py-0.5 rounded text-[11px] font-mono transition-all"
                                                        style={{ background: filterFuel === type ? '#E8001D' : '#1f1f1f', color: '#fff' }}
                                                    >
                                                        {type}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="flex gap-1 items-center justify-between text-xs">
                                            <span style={{ color: '#666' }}>Cabin Layout:</span>
                                            <div className="flex gap-1">
                                                {['6 Seater', '7 Seater'].map(type => (
                                                    <button
                                                        key={type}
                                                        onClick={() => setFilterSeats(filterSeats === type ? null : type)}
                                                        className="px-2 py-0.5 rounded text-[11px] font-mono transition-all"
                                                        style={{ background: filterSeats === type ? '#E8001D' : '#1f1f1f', color: '#fff' }}
                                                    >
                                                        {type.split(' ')[0]}S
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* VARIANTS LIST */}
                                    <div className="space-y-2">
                                        {filteredVariants.length === 0 ? (
                                            <div className="text-center p-4 text-xs text-neutral-600 italic">No variants match criteria</div>
                                        ) : (
                                            filteredVariants.map((variant) => {
                                                const isSelected = selectedVariant.id === variant.id
                                                return (
                                                    <div
                                                        key={variant.id}
                                                        onClick={() => onVariantChange(variant)}
                                                        className="p-3 rounded border transition-all cursor-pointer flex flex-col gap-1 text-left"
                                                        style={{
                                                            background: isSelected ? '#141414' : '#0a0a0a',
                                                            borderColor: isSelected ? '#E8001D' : '#1e1e1e',
                                                        }}
                                                    >
                                                        <div className="flex justify-between items-start">
                                                            <div>
                                                                <div style={{ color: isSelected ? '#fff' : '#ccc', fontSize: '13px', fontWeight: 600 }}>
                                                                    {variant.name}
                                                                </div>
                                                                <div style={{ color: '#555', fontSize: '10px' }}>
                                                                    {variant.transmission} • {variant.fuel} • {variant.seats}
                                                                </div>
                                                            </div>
                                                            <div className="text-right">
                                                                <div style={{ color: '#fff', fontSize: '13px', fontWeight: 700 }}>
                                                                    €{variant.price.toLocaleString()}
                                                                </div>
                                                                <div style={{ color: '#444', fontSize: '8px', fontWeight: 500 }}>
                                                                    *Ex-showroom Price
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )
                                            })
                                        )}
                                    </div>

                                </div>
                            )}
                        </div>

                    </div>
                </div>
                {/* ── END SCROLLABLE CONTENT ── */}

                {/* ── PINNED PRICE SUMMARY + PDF BUTTON ── */}
                <div style={{ borderTop: '1px solid #1e1e1e', flexShrink: 0, background: '#0a0a0a' }}>
                    <PriceSummary
                        selectedVariant={selectedVariant}
                        selectedFeatures={selectedFeatures}
                        featuresData={featuresData.flatMap(g => g.items)}
                    />
                    <div style={{ padding: '0 20px 16px', display: 'flex', gap: '8px' }}>

                        {/* PDF Button */}
                        <button
                            onClick={() => printSummaryLayout(
                                selectedVariant,
                                selectedFeatures,
                                featuresData.flatMap(g => g.items)
                            )}
                            style={{
                                flex: 1,
                                padding: '10px',
                                background: 'transparent',
                                border: '1px solid #2a2a2a',
                                color: '#888',
                                fontSize: '10px',
                                fontWeight: 600,
                                letterSpacing: '0.1em',
                                textTransform: 'uppercase',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '6px',
                                transition: 'all 0.2s',
                                borderRadius: '2px',
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.borderColor = '#E8001D'
                                e.currentTarget.style.color = '#E8001D'
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.borderColor = '#2a2a2a'
                                e.currentTarget.style.color = '#888'
                            }}
                        >
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                <polyline points="7 10 12 15 17 10" />
                                <line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                            PDF
                        </button>

                        {/* Order Now Button */}
                        <button
                            style={{
                                flex: 2,
                                padding: '10px',
                                background: '#E8001D',
                                border: '1px solid #E8001D',
                                color: '#fff',
                                fontSize: '10px',
                                fontWeight: 700,
                                letterSpacing: '0.12em',
                                textTransform: 'uppercase',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '6px',
                                transition: 'all 0.2s',
                                borderRadius: '2px',
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.background = '#c8001a'
                                e.currentTarget.style.borderColor = '#c8001a'
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.background = '#E8001D'
                                e.currentTarget.style.borderColor = '#E8001D'
                            }}
                        >
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                            Order Now
                        </button>

                    </div>
                </div>

            </aside>
        </div>
    )
}