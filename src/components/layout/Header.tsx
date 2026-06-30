import { useState } from 'react'
import type { Variant } from '../../data/variants'

interface HeaderProps {
  selectedVariant: Variant
  totalPrice: number
}

const CitroenLogo = () => (
  <svg width="30" height="22" viewBox="0 0 28 20" fill="none">
    <path d="M2 10 L8 2 L14 10 L12 10 L8 4 L4 10 Z" fill="#E8001D" />
    <path d="M2 18 L8 10 L14 18 L12 18 L8 12 L4 18 Z" fill="#E8001D" />
    <path d="M14 10 L20 2 L26 10 L24 10 L20 4 L16 10 Z" fill="#E8001D" />
    <path d="M14 18 L20 10 L26 18 L24 18 L20 12 L16 18 Z" fill="#E8001D" />
  </svg>
)

export default function Header({ selectedVariant, totalPrice }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      {/* ════════════════════════════════════════
          DESKTOP HEADER — hidden on mobile
      ════════════════════════════════════════ */}
      <header
        className="hidden lg:flex items-center justify-between px-8 h-16 flex-shrink-0"
        style={{ background: '#0a0a0a', borderBottom: '1px solid #1e1e1e' }}
      >
        {/* LEFT — Menu, Cars, About */}
        <div className="flex items-center gap-1">
          <button style={navBtnStyle}>
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
              <rect y="0" width="16" height="1.5" fill="#888" rx="1" />
              <rect y="5" width="16" height="1.5" fill="#888" rx="1" />
              <rect y="10" width="16" height="1.5" fill="#888" rx="1" />
            </svg>
            <span>Menu</span>
          </button>
          <NavBtn label="Cars" />
          <NavBtn label="About Citroën" />
        </div>

        {/* CENTER — Logo + Name */}
        <div className="flex items-center gap-3 absolute left-1/2 -translate-x-1/2">
          <CitroenLogo />
          <span style={{ color: '#fff', fontWeight: 700, letterSpacing: '0.18em', fontSize: '15px' }}>
            CITROËN
          </span>
        </div>

        {/* RIGHT — Model name, Find a Dealer, Contact Us, Price, Order */}
        <div className="flex items-center gap-4">
          <span style={{ color: '#555', fontSize: '12px' }}>
            {selectedVariant.name}
          </span>
          <div style={{ width: '1px', height: '16px', background: '#2a2a2a' }} />
          <NavBtn label="Find a Dealer" />
          <NavBtn label="Contact Us" />
          <div style={{ width: '1px', height: '16px', background: '#2a2a2a' }} />
        </div>
      </header>

      {/* ════════════════════════════════════════
          MOBILE HEADER — hidden on desktop
      ════════════════════════════════════════ */}
      <header
        className="lg:hidden flex-shrink-0 flex flex-col"
        style={{ background: '#0a0a0a', borderBottom: '1px solid #1e1e1e' }}
      >
        {/* TOP ROW — Find a Dealer | Logo + Name | Contact Us */}
        <div
          className="relative flex items-center justify-center px-4 py-4 min-h-[56px]"
        >


          <div
            className="
                  absolute
                  left-1/2
                  -translate-x-1/2
                  flex
                  items-center
                  gap-2
                "
          >
            <CitroenLogo />
            <span
              style={{
                color: '#fff',
                fontWeight: 700,
                letterSpacing: '0.18em',
                fontSize: '15px',
              }}
            >
              CITROËN
            </span>
          </div>


        </div>

        {/* BOTTOM ROW — Menu | Model Name */}
        <div className="flex items-center justify-between px-4 py-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex items-center gap-2"
            style={mobileLinkStyle}
          >
            <svg width="14" height="11" viewBox="0 0 16 12" fill="none">
              <rect y="0" width="16" height="1.5" fill="#888" rx="1" />
              <rect y="5" width="16" height="1.5" fill="#888" rx="1" />
              <rect y="10" width="16" height="1.5" fill="#888" rx="1" />
            </svg>
            Menu
          </button>

          <span style={{ color: '#888', fontSize: '12px' }}>
            {selectedVariant.name}
          </span>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div
            style={{
              background: '#0f0f0f',
              borderTop: '1px solid #1e1e1e',
              padding: '8px 0',
            }}
          >
            {['Cars', 'About Citroën', 'Find a Dealer', 'Contact Us'].map(item => (
              <button
                key={item}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '10px 20px',
                  background: 'transparent',
                  border: 'none',
                  color: '#888',
                  fontSize: '13px',
                  cursor: 'pointer',
                  letterSpacing: '0.05em',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                onMouseLeave={e => (e.currentTarget.style.color = '#888')}
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </header>
    </>
  )
}

// ── Shared style helpers ──────────────────────────

function NavBtn({ label }: { label: string }) {
  return (
    <button style={navBtnStyle}>
      <span>{label}</span>
    </button>
  )
}

const navBtnStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  background: 'transparent',
  border: 'none',
  color: '#666',
  fontSize: '12px',
  fontWeight: 500,
  letterSpacing: '0.04em',
  cursor: 'pointer',
  padding: '6px 10px',
  borderRadius: '4px',
  transition: 'color 0.15s',
}

const mobileLinkStyle: React.CSSProperties = {
  background: 'transparent',
  border: 'none',
  color: '#666',
  fontSize: '11px',
  fontWeight: 500,
  letterSpacing: '0.06em',
  cursor: 'pointer',
  padding: '2px 0',
  display: 'flex',
  alignItems: 'center',
  gap: '5px',
}