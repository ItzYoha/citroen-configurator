type ViewTab =
  | 'color'
  | 'exterior'
  | 'interior'

interface Props {
  activeTab: ViewTab
  onTabChange: (tab: ViewTab) => void
}

export default function FloatingControls({
  activeTab,
  onTabChange,
}: Props) {
  return (
    <div
      className="
        lg:hidden
        absolute
        top-4
        left-1/2
        -translate-x-1/2
        z-40
      "
    >
      <div
        className="
          flex
          bg-black/80
          backdrop-blur-md
          rounded-xl
          border
          border-[#2a2a2a]
          p-1
          gap-1
        "
      >
        {['color', 'exterior', 'interior'].map(tab => (
          <button
            key={tab}
            onClick={() =>
              onTabChange(tab as ViewTab)
            }
            className={`
              px-4
              py-2
              text-xs
              uppercase
              rounded-lg
              transition-all
              ${
                activeTab === tab
                  ? 'bg-[#E8001D] text-white'
                  : 'text-neutral-400'
              }
            `}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  )
}