import { useState, useEffect } from 'react'

export function useDeferAnimation(delayMs = 150) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    // Defers execution off the main thread during initial page load/hydration.
    // This is a critical performance optimization to prevent GSAP ScrollTriggers
    // from blocking the main thread for several seconds on mobile devices.
    const timer = setTimeout(() => {
      setReady(true)
    }, delayMs)
    
    return () => clearTimeout(timer)
  }, [delayMs])

  return ready
}
