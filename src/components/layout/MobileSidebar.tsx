interface MobileSidebarProps {
    isOpen: boolean
    onToggle: () => void
    children: React.ReactNode
  }
  
  export default function MobileSidebar({
    isOpen,
    onToggle,
    children,
  }: MobileSidebarProps) {
    return (
      <div
        className={`
          fixed
          left-0
          right-0
          bottom-0
          z-50
          lg:hidden
          transition-transform
          duration-300
          ease-out
        `}
        style={{
          transform: isOpen
            ? 'translateY(0)'
            : 'translateY(calc(100% - 60px))',
        }}
      >
        <div
          className="
            bg-[#0f0f0f]
            rounded-t-3xl
            shadow-2xl
            h-[70vh]
            flex
            flex-col
          "
        >
          <button
            onClick={onToggle}
            className="
              h-[60px]
              flex
              items-center
              justify-center
              text-[#E8001D]
              font-semibold
              border-b
              border-[#1e1e1e]
              flex-shrink-0
            "
          >
            {isOpen ? 'Hide ▼' : 'Explore ▲'}
          </button>
  
          <div className="flex-1 overflow-y-auto">
            {children}
          </div>
        </div>
      </div>
    )
  }