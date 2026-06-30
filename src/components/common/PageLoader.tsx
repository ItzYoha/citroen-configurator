import { useState, useEffect, useRef } from 'react'

interface PageLoaderProps {
  onLoadingComplete: () => void
}

const LOADING_STEPS = [
  'Initializing Citroën Configurator...',
  'Fetching variant data...',
  'Optimizing 3D asset bundles...',
  'Finalizing workspace...',
]

export default function PageLoader({ onLoadingComplete }: PageLoaderProps) {
  const [progress, setProgress] = useState(0)
  const [stepIndex, setStepIndex] = useState(0)
  const hasCompleted = useRef(false)

  useEffect(() => {
    const TOTAL_DURATION = 2000 
    const startTime = performance.now()
    let animationFrameId: number

    const updateLoader = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const rawProgress = elapsed / TOTAL_DURATION

      if (rawProgress >= 1) {
        setProgress(100)
        setStepIndex(LOADING_STEPS.length - 1)
        
        if (!hasCompleted.current) {
          hasCompleted.current = true
          setTimeout(onLoadingComplete, 400) 
        }
        return
      }

      const linearPct = rawProgress * 100
      const organicFluctuation = Math.sin(rawProgress * Math.PI * 2) * 3
      const visualProgress = Math.floor(linearPct + organicFluctuation)

      setProgress(Math.min(Math.max(visualProgress, 0), 99))

      const targetStep = Math.floor(rawProgress * LOADING_STEPS.length)
      setStepIndex(Math.min(targetStep, LOADING_STEPS.length - 1))

      animationFrameId = requestAnimationFrame(updateLoader)
    }

    animationFrameId = requestAnimationFrame(updateLoader)

    return () => {
      cancelAnimationFrame(animationFrameId)
    }
  }, [onLoadingComplete])

  const visualProgress = Math.min(progress, 100)

  return (
    <div 
      className="fixed inset-0 z-50 flex flex-col items-center justify-center select-none"
      style={{ background: '#0a0a0a', color: '#ffffff', fontFamily: 'sans-serif' }}
    >
      <div className="w-full max-w-md px-6 flex flex-col items-center">
        <h1 className="text-2xl font-bold tracking-widest uppercase mb-2 text-neutral-200">
          CITROËN
        </h1>
        <p className="text-xs tracking-wider text-neutral-500 uppercase mb-8">
          Configurator Engine
        </p>

        {/* Outer Progress Track */}
        <div className="w-full h-[3px] bg-neutral-800 rounded-full overflow-hidden relative mb-4">
          <div 
            className="h-full bg-red-600 shadow-[0_0_12px_rgba(220,38,38,0.8)] transition-all duration-75 ease-out"
            style={{ width: `${visualProgress}%` }}
          />
        </div>

        {/* Dynamic Meta Text */}
        <div className="w-full flex justify-between items-center text-xs text-neutral-400 font-mono">
          <span className="animate-pulse">{LOADING_STEPS[stepIndex]}</span>
          <span className="text-neutral-500">{visualProgress}%</span>
        </div>
      </div>
    </div>
  )
}