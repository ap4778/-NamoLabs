import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import { SectionLabel } from '../../components/ui/SectionLabel'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { Button } from '../../components/ui/Button'
import { PRODUCTS } from '../../data/products'
import SEOHead from '../../components/shared/SEOHead'

export default function Products() {
  const heroRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  useGSAP(
    () => {
      if (!headingRef.current) return
      gsap.set(headingRef.current, { opacity: 0 })
      document.fonts.ready.then(() => {
        gsap.set(headingRef.current, { opacity: 1 })
        const split = new SplitText(headingRef.current, { type: 'chars' })
        gsap.fromTo(
          split.chars,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0, opacity: 1, duration: 1.0, stagger: 0.02, ease: 'power4.out',
            onComplete: () => split.revert(),
          }
        )
      })

      const cards = gsap.utils.toArray<HTMLElement>('.product-detail-card')
      ScrollTrigger.batch(cards, {
        onEnter: (batch) =>
          gsap.fromTo(batch, { y: 50, opacity: 0 }, {
            y: 0, opacity: 1, duration: 0.65, stagger: 0.1, ease: 'power3.out',
          }),
        start: 'top 84%',
      })
    },
    { scope: heroRef }
  )

  return (
    <div>
      <SEOHead
        title="Namo Labs Products"
        description="Products built by Namo Labs: QSCL post-quantum communication layer and DAFS digital asset forensics suite. Production-ready deep-tech infrastructure."
        canonicalPath="/products"
      />
      {/* Hero */}
      <section ref={heroRef} className="bg-surface-dark section-gap border-b-2 border-neutral-700">
        <div className="container-page">
          <SectionLabel className="text-neutral-500">Products</SectionLabel>
          <h1
            ref={headingRef}
            className="font-heading font-extrabold text-canvas overflow-hidden"
            style={{
              fontSize: 'clamp(42px, 7vw, 120px)',
              lineHeight: '0.92',
              letterSpacing: '-0.04em',
              maxWidth: '16ch',
            }}
          >
            What We Ship.
          </h1>
          <p className="font-body text-neutral-300 mt-6 sm:mt-8 max-w-xl" style={{ fontSize: 'clamp(16px, 2vw, 18px)', lineHeight: '1.6' }}>
            Products built by Namo Labs — from quantum-safe communication infrastructure to on-chain forensics tooling. Some are live. Some are shipping. More are coming.
          </p>
        </div>
      </section>

      {/* Product Cards */}
      <section className="bg-surface-ground section-gap overflow-hidden">
        <div className="container-page max-w-6xl">
          <div className="flex flex-col gap-8 md:gap-16">
            {PRODUCTS.map((product) => {
              const isLive = product.status === 'live'
              const isInDev = product.status === 'in-development'
              const isComingSoon = product.status === 'coming-soon'

              const CardContent = (
                <>
                  {/* Left block: Identity */}
                  <div className="md:w-1/3 p-6 md:p-12 border-b-4 md:border-b-0 md:border-r-4 border-ink bg-surface-card relative overflow-hidden group-hover:bg-surface-dark transition-colors duration-500 flex flex-col justify-between min-h-[200px] md:min-h-[280px]">
                    <div className="relative z-10">
                      <div className="mb-6 md:mb-8"><StatusBadge status={product.status} /></div>
                      <h2
                        className="font-heading font-extrabold text-ink group-hover:text-canvas transition-colors duration-500"
                        style={{ fontSize: 'clamp(36px, 6vw, 84px)', lineHeight: '0.85', letterSpacing: '-0.04em' }}
                      >
                        {product.shortName}
                      </h2>
                    </div>
                    <span className="relative z-10 font-mono text-[11px] tracking-[0.08em] uppercase text-neutral-500 mt-8 md:mt-12 block group-hover:text-neutral-400 transition-colors">
                      {product.domain}
                    </span>

                    {/* Background giant abbreviation — clipped to prevent overflow */}
                    <span
                      className="absolute -bottom-6 -right-6 font-heading font-extrabold text-[100px] md:text-[220px] text-neutral-200/50 group-hover:text-lime/10 transition-colors pointer-events-none select-none z-0 tracking-tighter mix-blend-multiply group-hover:mix-blend-normal"
                      style={{ lineHeight: 0.75 }}
                    >
                      {product.shortName}
                    </span>
                  </div>

                  {/* Right block: Detail */}
                  <div className="md:w-2/3 p-6 md:p-12 flex flex-col justify-between bg-canvas">
                    <div className="max-w-2xl">
                      <h3 className="font-heading font-extrabold text-ink mb-4 md:mb-6" style={{ fontSize: 'clamp(22px, 3.5vw, 44px)', letterSpacing: '-0.02em', lineHeight: 1.05 }}>
                        {product.name}
                      </h3>
                      <p className="font-body text-neutral-600 text-base md:text-xl leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {!isComingSoon && (
                      <div className="mt-8 md:mt-12 self-start flex items-center justify-center h-12 md:h-14 px-6 md:px-8 border-4 border-ink group-hover:border-lime group-hover:bg-lime transition-all duration-300 shadow-[4px_4px_0_0_#1A1A1A] md:shadow-[6px_6px_0_0_#1A1A1A] group-hover:shadow-[0_0_0_0_#1A1A1A] -translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0">
                        <span className="font-mono text-[11px] md:text-[12px] tracking-[0.1em] uppercase text-ink font-bold flex items-center gap-2 md:gap-3">
                          {isLive ? 'Visit site' : 'Learn more'}
                          <span className="text-lg md:text-xl transition-transform duration-300 group-hover:translate-x-1">→</span>
                        </span>
                      </div>
                    )}
                  </div>
                </>
              )

              const baseClass = `product-detail-card relative flex flex-col md:flex-row border-4 border-ink transition-all duration-500 ease-out shadow-[4px_4px_0_0_#1A1A1A] md:shadow-[8px_8px_0_0_#1A1A1A] group ${
                isComingSoon ? 'opacity-60 grayscale' : 'cursor-pointer hover:shadow-[8px_8px_0_0_#8FD400] md:hover:shadow-[16px_16px_0_0_#8FD400] hover:-translate-y-1 md:hover:-translate-y-2 hover:-translate-x-1 md:hover:-translate-x-2'
              }`

              if (isLive && product.externalUrl) {
                return (
                  <a key={product.slug} href={product.externalUrl} target="_blank" rel="noopener noreferrer" className={baseClass}>
                    {CardContent}
                  </a>
                )
              }
              if (isInDev) {
                return (
                  <Link key={product.slug} to={`/products/${product.slug}`} className={baseClass}>
                    {CardContent}
                  </Link>
                )
              }
              return <div key={product.slug} className={baseClass}>{CardContent}</div>
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-surface-dark section-gap border-t-2 border-neutral-700">
        <div className="container-page flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-8">
          <div>
            <h2
              className="font-heading font-extrabold text-canvas"
              style={{ fontSize: 'clamp(24px, 3.5vw, 52px)', lineHeight: '0.95', letterSpacing: '-0.03em' }}
            >
              Interested in What We're Building?
            </h2>
          </div>
          <Button href="/contact" variant="lime" size="lg" className="shrink-0 w-full sm:w-auto">Talk to Us</Button>
        </div>
      </section>
    </div>
  )
}
