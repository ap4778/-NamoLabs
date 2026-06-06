import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useNavigate } from 'react-router-dom'
import { useDeferAnimation } from '../../hooks/useDeferAnimation'
import { SectionLabel } from '../ui/SectionLabel'
import { Button } from '../ui/Button'
import { PRODUCTS } from '../../data/products'

export default function ProductsPreview() {
  const sectionRef = useRef<HTMLElement>(null)
  const navigate = useNavigate()
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const isReady = useDeferAnimation(250)

  useGSAP(
    () => {
      if (!isReady) return
      const heading = sectionRef.current?.querySelector('.products-heading')
      if (heading) {
        gsap.fromTo(heading, { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8,
          scrollTrigger: { trigger: heading, start: 'top 80%' },
        })
      }

      const cardsContainer = sectionRef.current?.querySelector('.cards-container')
      if (cardsContainer) {
        gsap.fromTo(
          cardsContainer,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: cardsContainer, start: 'top 82%' } }
        )
      }
    },
    { scope: sectionRef, dependencies: [isReady] }
  )

  return (
    <section ref={sectionRef} className="bg-surface-raised section-gap border-b-2 border-neutral-300/40">
      <div className="container-page">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-10 md:mb-16">
          <div>
            <SectionLabel>Products</SectionLabel>
            <h2
              className="products-heading font-heading font-extrabold text-ink"
              style={{
                fontSize: 'clamp(32px, 5vw, 72px)',
                lineHeight: '0.92',
                letterSpacing: '-0.035em',
                maxWidth: '14ch',
              }}
            >
              What We Ship.
            </h2>
          </div>
          <Button href="/products" variant="ghost-light" className="w-full sm:w-auto">
            All Products →
          </Button>
        </div>

        <div className="cards-container flex flex-col md:flex-row gap-4 mt-8 md:mt-12 md:h-[420px]">
          {PRODUCTS.slice(0, 3).map((product, i) => {
            const isDimmed = product.status === 'coming-soon'
            const isExternal = !!product.externalUrl
            
            // Calculate width based on hover state
            const isHovered = hoveredIndex === i
            const hasHoveredCard = hoveredIndex !== null
            
            // 45% for hovered, 27.5% for others when one is hovered, 33.3% default
            let widthClass = 'w-full md:w-1/3'
            if (hasHoveredCard) {
              widthClass = isHovered ? 'w-full md:w-[45%]' : 'w-full md:w-[27.5%]'
            }

            return (
              <div 
                key={product.slug}
                className={`relative group rounded-3xl overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${widthClass} ${isDimmed ? 'opacity-60 grayscale cursor-not-allowed' : 'cursor-pointer'}`}
                onMouseEnter={() => !isDimmed && setHoveredIndex(i)}
                onMouseLeave={() => !isDimmed && setHoveredIndex(null)}
                onClick={() => {
                  if (isDimmed) return
                  if (isExternal && product.externalUrl) {
                    window.open(product.externalUrl, '_blank', 'noopener,noreferrer')
                  } else {
                    navigate(`/products/${product.slug}`)
                  }
                }}
              >
                {/* Background - changes on hover */}
                <div className="absolute inset-0 bg-surface-dark transition-colors duration-500 z-0" />
                
                {/* Bottom glow (70% height) */}
                <div className={`absolute bottom-0 left-0 right-0 h-[70%] bg-gradient-to-t from-lime/40 to-transparent opacity-0 transition-opacity duration-500 z-0 ${isHovered ? 'opacity-100' : ''}`} />

                <div className="relative z-10 p-6 md:p-8 flex flex-col h-full min-h-[200px] md:min-h-0">
                  <div className="flex justify-between items-start mb-4 md:mb-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wider uppercase border transition-colors duration-300 ${isHovered ? 'bg-lime text-ink border-lime' : 'border-neutral-700 text-neutral-400'}`}>
                      {product.status.replace('-', ' ')}
                    </span>
                    {isExternal && (
                      <span className={`text-[10px] font-mono tracking-wider uppercase transition-colors duration-300 ${isHovered ? 'text-lime-700' : 'text-neutral-500'}`}>
                        ↗ External
                      </span>
                    )}
                  </div>

                  <h3 className={`font-heading font-bold text-2xl md:text-3xl mb-3 md:mb-4 transition-colors duration-300 ${isHovered ? 'text-white' : 'text-neutral-200'}`}>
                    {product.name}
                  </h3>

                  <p className={`font-body text-[14px] md:text-[15px] leading-relaxed md:line-clamp-3 transition-colors duration-300 ${isHovered ? 'text-neutral-100' : 'text-neutral-400'}`}>
                    {product.description}
                  </p>

                  <div className={`mt-auto pt-6 flex items-center gap-4 transition-all duration-500 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-60 translate-y-2'}`}>
                    <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center overflow-hidden border border-neutral-700">
                       <span className="font-heading font-bold text-lime">{product.shortName[0]}</span>
                    </div>
                    <div>
                      <div className={`font-medium text-sm transition-colors duration-300 ${isHovered ? 'text-white' : 'text-neutral-300'}`}>
                        {product.shortName}
                      </div>
                      <div className={`text-xs transition-colors duration-300 ${isHovered ? 'text-neutral-200' : 'text-neutral-500'}`}>
                        {product.domain}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
