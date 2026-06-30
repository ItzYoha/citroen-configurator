interface FloatingControllersProps {
  activeTab: 'color' | 'exterior' | 'interior'

  setActiveTab: (
    tab: 'color' | 'exterior' | 'interior'
  ) => void

  activeColor: string

  onColorChange: (color: string) => void

  colors: {
    id: string
    hex: string
    name: string
  }[]
}

export default function FloatingControllers({
  activeTab,
  setActiveTab,
  activeColor,
  onColorChange,
  colors,
}: FloatingControllersProps){
  return (
    <div
      className="
        fixed
        top-20
        left-1/2
        -translate-x-1/2
        z-40
        lg:hidden
      "
    >
      <div
        className="
          bg-black/80
          backdrop-blur-md
          border
          border-[#2a2a2a]
          rounded-xl
          p-2
          shadow-xl
        "
      >
        <div className="flex">
          {['color', 'exterior', 'interior'].map(tab => (
            <button
              key={tab}
              onClick={() =>
                setActiveTab(
                  tab as
                    | 'color'
                    | 'exterior'
                    | 'interior'
                )
              }
              className={`
                px-4
                py-2
                text-xs
                font-semibold
                uppercase
                rounded-lg
                transition-all
                ${
                  activeTab === tab
                    ? 'bg-red-600 text-white'
                    : 'text-neutral-400'
                }
              `}
            >
              {tab}
            </button>
          ))}
        </div>
  
        {activeTab === 'color' && (
          <>
            <p className="text-center text-[10px] text-neutral-500 mt-3 uppercase tracking-wider">
              {
                colors.find(
                  c => c.hex === activeColor
                )?.name
              }
            </p>
  
            <div className="flex justify-center gap-3 mt-3">
              {colors.map(c => (
                <button
                  key={c.id}
                  onClick={() =>
                    onColorChange(c.hex)
                  }
                  title={c.name}
                  className={`
                    w-7
                    h-7
                    rounded-full
                    transition-all
                    ${
                      activeColor === c.hex
                        ? 'scale-125 ring-2 ring-red-600'
                        : ''
                    }
                  `}
                  style={{
                    backgroundColor: c.hex,
                  }}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}