interface Color {
  id: string
  hex: string
  name: string
}

interface ColorSelectorProps {
  selectedColor: string
  onColorChange: (hex: string) => void
  colors: Color[]
}

export default function ColorSelector({ selectedColor, onColorChange, colors }: ColorSelectorProps) {
  const current = colors.find(c => c.hex === selectedColor)

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm text-gray-500 font-medium tracking-wide">
        {current?.name ?? 'Select Color'}
      </p>
      <div className="flex justify-center gap-4">
        {colors.map(c => (
          <button
            key={c.id}
            onClick={() => onColorChange(c.hex)}
            title={c.name}
            className="w-8 h-8 rounded-full transition-all duration-200"
            style={{
              backgroundColor: c.hex,
              border: selectedColor === c.hex ? '3px solid #E8001D' : '2px solid #D1D5DB',
              transform: selectedColor === c.hex ? 'scale(1.25)' : 'scale(1)',
            }}
          />
        ))}
      </div>
    </div>
  )
}