import { useState, useEffect, useMemo } from 'react'
import Header from './components/layout/Header'
import Sidebar from './components/layout/Sidebar'
import CarViewer from './components/car/CarViewer'
import PageLoader from './components/common/PageLoader'
import type { Variant } from './data/variants'
import type { FeatureGroup } from './data/features'
import MobileSidebar from './components/layout/MobileSidebar'
import { CAR_COLORS } from './components/car/CarViewer'

type ViewTab = 'color' | 'exterior' | 'interior'

export default function ConfiguratorPage() {
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [variantsData, setVariantsData] = useState<Variant[]>([])
  const [featuresData, setFeaturesData] = useState<FeatureGroup[]>([])
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null)
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([])
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true)
  const [color, setColor] = useState('#F0F0ED')
  const [activeTab, setActiveTab] = useState<ViewTab>('exterior')

  useEffect(() => {
    async function loadConfiguratorData() {
      try {
        const [variantsRes, featuresRes] = await Promise.all([
          fetch('/data/variants.json'),
          fetch('/data/features.json')
        ])
        const variants: Variant[] = await variantsRes.json()
        const features: FeatureGroup[] = await featuresRes.json()
        setVariantsData(variants)
        setFeaturesData(features)
        if (variants.length > 0) setSelectedVariant(variants[1] || variants[0])
      } catch (error) {
        console.error("Failed to load vehicle configuration schemas:", error)
      }
    }
    loadConfiguratorData()
  }, [])

  const totalPrice = useMemo(() => {
    if (!selectedVariant) return 0
    const allFeatureItems = featuresData.flatMap(group => group.items)
    const featuresTotal = allFeatureItems
      .filter(item => selectedFeatures.includes(item.id))
      .reduce((sum, item) => sum + item.price, 0)
    return selectedVariant.price + featuresTotal
  }, [selectedVariant, selectedFeatures, featuresData])

  if (isLoading || !selectedVariant) {
    return <PageLoader onLoadingComplete={() => setIsLoading(false)} />
  }

  const currentColor = CAR_COLORS.find(c => c.hex === color)

  return (
    <div className="h-screen flex flex-col overflow-hidden" style={{ background: '#0a0a0a' }}>
      <Header selectedVariant={selectedVariant} totalPrice={totalPrice} />

      {/* ── MOBILE FLOATING TAB — below header, above car, hidden on desktop ── */}
      <div
        className="lg:hidden flex-none"
        style={{
          background: '#0a0a0a',
          borderBottom: '1px solid #1a1a1a',
          padding: '8px 16px',
          zIndex: 20,
        }}
      >
        <div style={{
          background: 'rgba(15,15,15,0.95)',
          border: '1px solid #2a2a2a',
          borderRadius: '12px',
          padding: '5px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}>
          {/* Tab switcher */}
          <div style={{ display: 'flex', background: '#161616', borderRadius: '8px', padding: '3px', gap: '2px' }}>
            {(['color', 'exterior', 'interior'] as ViewTab[]).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  flex: 1,
                  padding: '7px 0',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '11px',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  transition: 'all 0.2s',
                  background: activeTab === tab ? '#E8001D' : 'transparent',
                  color: activeTab === tab ? '#fff' : '#555',
                }}
              >
                {tab === 'color' ? 'Colour' : tab === 'exterior' ? 'Exterior' : 'Interior'}
              </button>
            ))}
          </div>

          {/* Colour swatches */}
          {activeTab === 'color' && (
            <div style={{ padding: '4px 8px 6px' }}>
              <p style={{
                color: '#555', fontSize: '10px', letterSpacing: '0.1em',
                textAlign: 'center', marginBottom: '8px', textTransform: 'uppercase',
              }}>
                {currentColor?.name}
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
                {CAR_COLORS.map(c => (
                  <button
                    key={c.id}
                    onClick={() => setColor(c.hex)}
                    title={c.name}
                    style={{
                      width: '26px', height: '26px', borderRadius: '50%',
                      backgroundColor: c.hex,
                      border: color === c.hex ? '2.5px solid #E8001D' : '2px solid #333',
                      cursor: 'pointer',
                      transform: color === c.hex ? 'scale(1.25)' : 'scale(1)',
                      transition: 'all 0.2s'
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'exterior' && (
            <div style={{ padding: '2px 8px 6px', textAlign: 'center' }}>
              <p style={{ color: '#555', fontSize: '11px' }}>Drag to rotate · scroll to zoom</p>
            </div>
          )}

          {activeTab === 'interior' && (
            <div style={{ padding: '2px 8px 6px', textAlign: 'center' }}>
              <p style={{ color: '#555', fontSize: '11px' }}>Interior view · drag to look around</p>
            </div>
          )}
        </div>
      </div>

      {/* ── MAIN LAYOUT ── */}
      <div className="flex flex-col md:flex-row flex-1 w-full overflow-hidden relative">

        {/* Desktop Sidebar */}
        <div className="hidden lg:flex h-full">
          <div
            className="transition-all duration-300 ease-in-out overflow-hidden flex-shrink-0"
            style={{ width: desktopSidebarOpen ? '340px' : '0px' }}
          >
            <Sidebar
              selectedVariant={selectedVariant}
              onVariantChange={setSelectedVariant}
              selectedFeatures={selectedFeatures}
              onFeaturesChange={setSelectedFeatures}
              variantsData={variantsData}
              featuresData={featuresData}
            />
          </div>

          <button
            onClick={() => setDesktopSidebarOpen(!desktopSidebarOpen)}
            className="absolute top-1/2 -translate-y-1/2 z-50 h-28 w-8 rounded-r-xl flex items-center justify-center bg-[#0f0f0f] border border-[#1e1e1e] text-[#E8001D] transition-all duration-300 ease-in-out hover:bg-[#151515]"
            style={{ left: desktopSidebarOpen ? '340px' : '0px' }}
          >
            <span style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', fontSize: '10px', fontWeight: 600, letterSpacing: '0.12em' }}>
              {desktopSidebarOpen ? 'HIDE' : 'EXPLORE'}
            </span>
          </button>
        </div>

        {/* Car Viewer */}
        <CarViewer
          color={color}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onColorChange={setColor}
        />

        {/* Mobile Bottom Sheet */}
        <div className="lg:hidden">
          <MobileSidebar
            isOpen={mobileSidebarOpen}
            onToggle={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          >
            <Sidebar
              selectedVariant={selectedVariant}
              onVariantChange={setSelectedVariant}
              selectedFeatures={selectedFeatures}
              onFeaturesChange={setSelectedFeatures}
              variantsData={variantsData}
              featuresData={featuresData}
            />
          </MobileSidebar>
        </div>

      </div>
    </div>
  )
}