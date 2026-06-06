import { useState, useEffect, lazy, Suspense } from 'react'

/**
 * NOTE: @paper-design/shaders-react is NOT imported here.
 * It lives exclusively in ShaderRenderer.tsx which is dynamically
 * imported only on desktop devices that confirm WebGL support.
 * This prevents the shader library from loading on iOS/mobile at all.
 */

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      canvas.getContext('webgl') ||
      (canvas.getContext as (id: string) => unknown)('experimental-webgl')
    )
  } catch {
    return false
  }
}

// Lazy — factory only runs when <ShaderCanvas /> is first rendered.
// On mobile this component is never rendered so the factory never runs
// and @paper-design/shaders-react is never loaded.
const ShaderCanvas = lazy(() => import('./ShaderRenderer'))

const StaticGradient = (
  <div
    className="absolute inset-0"
    style={{
      background: [
        'radial-gradient(ellipse 70% 60% at 90% 10%, hsl(79, 60%, 18%) 0%, transparent 70%)',
        'radial-gradient(ellipse 50% 40% at 10% 80%, hsl(85, 50%, 10%) 0%, transparent 70%)',
        'hsl(0, 0%, 4%)',
      ].join(', '),
    }}
  />
)

export function GradientBackground() {
  const [showShader, setShowShader] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    const isMobile = window.innerWidth < 768
    const hasWebGL = detectWebGL()
    setShowShader(!prefersReduced && !isMobile && hasWebGL)
  }, [])

  if (!showShader) return StaticGradient

  return (
    <Suspense fallback={StaticGradient}>
      <ShaderCanvas />
    </Suspense>
  )
}
