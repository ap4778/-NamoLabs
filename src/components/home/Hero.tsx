import { useRef, lazy, Suspense } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { ErrorBoundary } from '../ui/ErrorBoundary'

const GradientBackground = lazy(() =>
  import('../ui/paper-design-shader-background').then((m) => ({ default: m.GradientBackground }))
)

const ShaderFallback = <div className="absolute inset-0 bg-surface-dark" />

const DOMAINS = ['Blockchain', 'Cryptography', 'AI / ML', 'Quantum']

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const domainRef = useRef<HTMLSpanElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!headlineRef.current || !domainRef.current || !subRef.current || !ctaRef.current) return

      const split = new SplitText(headlineRef.current, { type: 'chars,words' })
      const chars = split.chars

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      tl.set(chars, { yPercent: 110, opacity: 0 })
        .set([subRef.current, ctaRef.current], { opacity: 0, y: 20 })

      tl.to(chars, {
        yPercent: 0,
        opacity: 1,
        duration: 1.0,
        stagger: 0.018,
      })
        .to(
          subRef.current,
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.4'
        )
        .to(
          ctaRef.current,
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.3'
        )

      // ScrambleText domain cycling (with fallback until plugin loads)
      let idx = 0
      const scramble = () => {
        idx = (idx + 1) % DOMAINS.length
        if (gsap.utils.checkPrefix('scrambleText')) {
          gsap.to(domainRef.current, {
            duration: 0.8,
            scrambleText: {
              text: DOMAINS[idx],
              chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',
              revealDelay: 0.3,
              speed: 0.4,
            },
          })
        } else {
          domainRef.current!.textContent = DOMAINS[idx]
        }
      }

      const intervalId = setInterval(scramble, 2800)

      return () => {
        clearInterval(intervalId)
        split?.revert()
      }
    },
    { scope: containerRef }
  )

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100dvh] flex flex-col pt-[100px] sm:pt-[120px] lg:pt-[160px] pb-16 md:pb-20 overflow-hidden bg-surface-dark"
    >
      <div className="absolute inset-0 z-0">
        <ErrorBoundary fallback={ShaderFallback}>
          <Suspense fallback={ShaderFallback}>
            <GradientBackground />
          </Suspense>
        </ErrorBoundary>
        <div className="absolute inset-0 bg-surface-dark/40" />
      </div>

      {/* Grain overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
          backgroundSize: '128px',
        }}
      />

      {/* Lime accent bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-lime z-10" />

      <div className="container-page relative z-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-10 lg:gap-16">
          <div className="flex-1 w-full">
            {/* Kicker */}
            <p className="font-mono text-[11px] sm:text-[12px] font-medium tracking-[0.12em] uppercase text-neutral-400 mb-4 sm:mb-6">
              Deep-Tech Infrastructure /{' '}
              <span ref={domainRef} className="text-lime">
                {DOMAINS[0]}
              </span>
            </p>

            {/* Headline */}
            <h1
              ref={headlineRef}
              className="font-heading font-extrabold text-canvas overflow-hidden"
              style={{
                fontSize: 'clamp(42px, 8vw, 96px)',
                lineHeight: '0.92',
                letterSpacing: '-0.04em',
                maxWidth: '18ch',
              }}
            >
              We Build Infrastructure for the Future.
            </h1>

            {/* Sub */}
            <p
              ref={subRef}
              className="font-body text-neutral-300 mt-6 sm:mt-8 max-w-xl"
              style={{ fontSize: 'clamp(16px, 2vw, 18px)', lineHeight: '1.6' }}
            >
              Namo Labs engineers production-grade systems at the frontier of blockchain, cryptography, AI, and quantum — for clients who cannot afford to get it wrong.
            </p>

            {/* CTAs */}
            <div ref={ctaRef} className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-5 mt-10 sm:mt-12">

              {/* Primary: Talk to Us — directional fill sweep */}
              <a
                href="/contact"
                className="group relative inline-flex items-center justify-center gap-3 overflow-hidden border border-lime h-12 sm:h-14 px-8 font-mono text-[12px] sm:text-[13px] font-semibold tracking-[0.1em] uppercase text-lime transition-colors duration-300 hover:text-ink active:scale-[0.97] w-full sm:w-auto"
                style={{ transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)' }}
              >
                {/* fill sweep layer */}
                <span
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-lime transition-transform duration-500 group-hover:translate-x-0"
                  style={{ transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)' }}
                />
                {/* inner refraction edge */}
                <span className="pointer-events-none absolute inset-0 border border-white/10" />
                <span className="relative z-10">Talk to Us</span>
                <span className="relative z-10 inline-block translate-x-0 opacity-60 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                  →
                </span>
              </a>

              {/* Secondary: Explore Services — ghost with lime underline sweep */}
              <a
                href="/services"
                className="group relative inline-flex items-center justify-center gap-3 border border-white/20 h-12 sm:h-14 px-8 font-mono text-[12px] sm:text-[13px] font-semibold tracking-[0.1em] uppercase text-neutral-300 transition-colors duration-300 hover:border-white/40 hover:text-canvas active:scale-[0.97] w-full sm:w-auto"
                style={{ transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)' }}
              >
                {/* subtle lime bottom bar sweep */}
                <span
                  className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 bg-lime transition-all duration-500 group-hover:w-full"
                  style={{ transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)' }}
                />
                {/* inner refraction edge */}
                <span className="pointer-events-none absolute inset-0 border border-white/5" />
                <span className="relative z-10">Explore Services</span>
                <svg
                  className="relative z-10 h-3.5 w-3.5 translate-x-0 opacity-40 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                  viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                >
                  <path d="M2 8h12M9 3l5 5-5 5" />
                </svg>
              </a>

              {/* Tertiary: Hiring CTA — distinct style based on the image */}
              <a
                href="/careers"
                className="group relative inline-flex items-center justify-center gap-3 bg-[#0047FF] h-12 sm:h-14 px-8 font-mono text-[12px] sm:text-[13px] font-semibold tracking-[0.1em] uppercase text-white transition-all duration-300 hover:bg-[#0038cc] active:scale-[0.97] w-full sm:w-auto overflow-hidden"
                style={{ transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)' }}
              >
                {/* inner subtle highlight */}
                <span className="pointer-events-none absolute inset-0 border border-white/20" />
                <span className="relative z-10 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  Build the Future With Us
                </span>
              </a>

            </div>
          </div>
        </div>
      </div>


    </section>
  )
}
