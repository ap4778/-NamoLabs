import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { CustomEase } from 'gsap/CustomEase'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import './index.css'
import App from './App.tsx'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, CustomEase, ScrollToPlugin)
gsap.defaults({ ease: 'power3.out', duration: 0.8 })

// Defer non-critical GSAP plugins to reduce initial bundle
// Note: requestIdleCallback is NOT available on iOS Safari < 18.
// Using setTimeout(fn, 1) as a universal cross-browser alternative.
const deferPlugins = () => {
  Promise.all([
    import('gsap/Flip'),
    import('gsap/Observer'),
    import('gsap/Draggable'),
    import('gsap/ScrambleTextPlugin'),
  ]).then(([{ Flip }, { Observer }, { Draggable }, { ScrambleTextPlugin }]) => {
    gsap.registerPlugin(Flip, Observer, Draggable, ScrambleTextPlugin)
  })
}

if (typeof window !== 'undefined') {
  if ('requestIdleCallback' in window) {
    requestIdleCallback(deferPlugins, { timeout: 3000 })
  } else {
    setTimeout(deferPlugins, 1)
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>,
)
