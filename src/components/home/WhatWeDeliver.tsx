import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useDeferAnimation } from '../../hooks/useDeferAnimation'
import { SectionLabel } from '../ui/SectionLabel'
import {
  PlatformEngineeringCard,
  IntelligentSystemsCard,
  CoreInfrastructureCard,
  Web3CryptographyCard,
  SecurityAssuranceCard,
} from './deliver-cards'

// ScrollTrigger already registered globally in main.tsx — no duplicate needed

export default function WhatWeDeliver() {
  const sectionRef = useRef<HTMLElement>(null)
  const isReady = useDeferAnimation(200)

  useGSAP(
    () => {
      if (!isReady) return
      const heading = sectionRef.current?.querySelector('.deliver-heading')
      const cards = gsap.utils.toArray('.bento-card')

      if (heading) {
        gsap.fromTo(
          heading,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power4.out',
            scrollTrigger: { trigger: heading, start: 'top 85%' },
          }
        )
      }

      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.05,
            scrollTrigger: { trigger: '.bento-grid-container', start: 'top 80%' },
          }
        )
      }
    },
    { scope: sectionRef, dependencies: [isReady] }
  )

  return (
    <section ref={sectionRef} className="bg-surface-raised py-24 md:py-40 overflow-hidden border-t border-neutral-300">
      <div className="container-page mb-16 md:mb-24">
        <div className="flex flex-col md:flex-row gap-8 md:gap-24 items-start">
          <div className="flex-1">
            <SectionLabel className="mb-6">What We Deliver</SectionLabel>
            <h2
              className="deliver-heading font-heading font-extrabold text-ink"
              style={{
                fontSize: 'clamp(40px, 5.5vw, 80px)',
                lineHeight: '0.95',
                letterSpacing: '-0.04em',
                maxWidth: '14ch',
              }}
            >
              Across Every Stack.
              <br />
              Any Domain.
            </h2>
          </div>
        </div>
      </div>

      <div className="container-page bento-grid-container">
        <div className="flex justify-between items-end mb-8">
          <h3 className="font-mono text-[11px] tracking-[0.15em] uppercase text-neutral-500">What We Build</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
          <PlatformEngineeringCard />
          <IntelligentSystemsCard />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 mb-4 md:mb-6">
          <CoreInfrastructureCard />
          <Web3CryptographyCard />
        </div>

        <SecurityAssuranceCard />
      </div>
    </section>
  )
}
