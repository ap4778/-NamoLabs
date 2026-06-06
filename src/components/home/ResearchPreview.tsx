import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useDeferAnimation } from '../../hooks/useDeferAnimation'
import { SectionLabel } from '../ui/SectionLabel'
import { Button } from '../ui/Button'

const PILLARS = [
  {
    label: 'Cryptography',
    color: '#FF6BDF',
    topics: ['Post-Quantum Cryptography', 'Zero-Knowledge Proofs', 'MPC / FHE', 'Threshold Signatures'],
    description:
      'From NIST PQC standards to novel ZK proof systems — we research and build cryptographic primitives at the frontier.',
    layout: 'md:mt-0', // First card
  },
  {
    label: 'Exploratory Research', // Center card in the layout
    color: '#00BAE2', // Blue/Cyan matches center image vibe
    topics: ['Agentic AI', 'Quantum Feasibility', 'Cross-Domain Systems', 'Custom Hardware'],
    description:
      'Bespoke explorations into AI alignment, quantum feasibility, and open-ended engineering problems without predefined boundaries.',
    layout: 'md:mt-16', // Center card: subtle offset
  },
  {
    label: 'Blockchain',
    color: '#9D95FF',
    topics: ['Consensus Mechanisms', 'MEV Research', 'L2 Scaling', 'DeFi Protocol Design'],
    description:
      'Protocol-level research into blockchain consensus, MEV mitigation, and next-generation scaling architectures.',
    layout: 'md:mt-0', // Third card: same as first
  },
]

export default function ResearchPreview() {
  const sectionRef = useRef<HTMLElement>(null)
  const isReady = useDeferAnimation(300)

  useGSAP(
    () => {
      if (!isReady) return
      const heading = sectionRef.current?.querySelector('.research-heading')
      const cards = gsap.utils.toArray<HTMLElement>('.research-card')

      if (heading) {
        gsap.fromTo(heading, { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8,
          scrollTrigger: { trigger: heading, start: 'top 80%' },
        })
      }
      if (cards.length) {
        gsap.fromTo(cards, { y: 60, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1.0, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: cards[0], start: 'top 82%' },
        })
      }
    },
    { scope: sectionRef, dependencies: [isReady] }
  )

  return (
    <section ref={sectionRef} className="bg-surface-dark section-gap border-b-2 border-neutral-700 content-visibility-auto">
      <div className="container-page pb-8 md:pb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-24">
          <div>
            <SectionLabel className="text-neutral-500">Research</SectionLabel>
            <h2
              className="research-heading font-heading font-extrabold text-canvas"
              style={{
                fontSize: 'clamp(40px, 5vw, 72px)',
                lineHeight: '0.92',
                letterSpacing: '-0.035em',
                maxWidth: '14ch',
              }}
            >
              Research Collaborations.
            </h2>
          </div>
          <Button href="/research" variant="ghost-dark">
            Explore Research →
          </Button>
        </div>

        {/* Equal 3-Column Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 relative w-full max-w-[1200px] mx-auto">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.label}
              className={`research-card relative overflow-hidden rounded-[32px] bg-[#fafafa] flex flex-col group transition-transform duration-500 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.4)] md:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] ${pillar.layout}`}
              style={{ height: '530px' }}
            >
              {/* Soft blurred bottom glow (adjusted for light card) */}
              <div 
                className="absolute -bottom-[10%] left-0 right-0 h-[60%] opacity-[0.8] pointer-events-none transition-opacity duration-700 ease-out"
                style={{
                  background: `radial-gradient(circle at center 100%, ${pillar.color}, transparent 70%)`,
                  filter: 'blur(50px)',
                  transform: 'translateZ(0)',
                }}
              />

              {/* Content */}
              <div className="relative z-10 flex-1 flex flex-col h-full p-8 lg:p-10">
                {/* Large clean sans-serif typography, dark gray text, positioned upper-middle */}
                <div className="mb-12 mt-2">
                  <p className="font-body text-[22px] lg:text-[26px] text-neutral-800 leading-[1.35] tracking-[-0.02em] font-medium">
                    "{pillar.description}"
                  </p>
                </div>
                
                {/* Bottom block: Mimics the avatar + name/role stack in the reference image */}
                <div className="mt-auto flex items-start gap-4">
                  <div 
                    className="w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center bg-white/80 backdrop-blur-md shadow-sm border border-neutral-100"
                  >
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: pillar.color }} />
                  </div>
                  
                  <div className="flex flex-col pt-0.5">
                    <h3 className="font-body font-semibold text-[17px] text-neutral-900 tracking-tight mb-2">
                      {pillar.label}
                    </h3>
                    <ul className="flex flex-col gap-1.5">
                      {pillar.topics.map((topic) => (
                        <li
                          key={topic}
                          className="font-body text-[14px] text-neutral-500 font-medium leading-snug tracking-tight"
                        >
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Impeccable Footer Block */}
        <div className="mt-12 md:mt-16 pt-10 border-t border-neutral-800/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex flex-col gap-2">
            <p className="font-body text-[18px] md:text-[20px] text-neutral-200 tracking-tight font-medium">
              Project-bounty pricing. Scope per engagement.
            </p>
            <p className="font-mono text-[12px] md:text-[13px] text-neutral-500 tracking-[0.06em] uppercase">
              All domains: Blockchain · Cryptography · AI · Quantum
            </p>
          </div>
          
          <a 
            href="/research" 
            className="group flex items-center gap-4 font-body text-[16px] font-medium text-neutral-300 hover:text-white transition-colors active:scale-[0.97] origin-right"
          >
            <span>Start an engagement</span>
            <div className="w-12 h-12 rounded-full border border-neutral-700 flex items-center justify-center group-hover:bg-white group-hover:text-black group-hover:border-white transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]">
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
