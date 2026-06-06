import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SectionLabel } from '../../components/ui/SectionLabel'
import { Button } from '../../components/ui/Button'
import SEOHead from '../../components/shared/SEOHead'

const PILLARS = [
  {
    label: 'Blockchain Research',
    color: '#9D95FF',
    description:
      'Consensus mechanism design, Layer 2 scaling architectures, cross-chain interoperability, MEV mitigation, tokenomics modeling, and DeFi mechanism design.',
    topics: [
      'Consensus & BFT', 'L2 Scaling / Rollups', 'Cross-Chain Protocols',
      'MEV Research', 'Tokenomics Design', 'DeFi Mechanisms',
    ],
  },
  {
    label: 'Cryptography Research',
    color: '#FF6BDF',
    description:
      'Post-quantum cryptography, zero-knowledge proof systems, secure multi-party computation, fully homomorphic encryption, and custom protocol design.',
    topics: [
      'Post-Quantum (PQC)', 'zk-SNARKs / zk-STARKs', 'MPC Protocols',
      'FHE', 'Threshold Signatures', 'Protocol Design & Analysis',
    ],
  },
  {
    label: 'AI Research',
    color: '#00BAE2',
    description:
      'Graph Neural Networks, agentic AI systems, LLM safety and alignment, RAG architecture research, multimodal systems, and mechanistic interpretability.',
    topics: [
      'Graph Neural Networks', 'Agentic AI', 'LLM Safety / Alignment',
      'RAG Architecture', 'Multimodal Systems', 'Mechanistic Interpretability',
    ],
  },
  {
    label: 'Quantum Research',
    color: '#FF8709',
    description:
      'Quantum algorithm design, quantum cryptanalysis, quantum key distribution protocols, post-quantum transition planning, and quantum error correction.',
    topics: [
      'Quantum Algorithms', 'Quantum Cryptanalysis', 'QKD Protocols',
      'Post-Quantum Transition', 'Quantum Error Correction', 'Quantum-Resistant Primitives',
    ],
  },
]

const ENGAGEMENT_STEPS = [
  { label: 'Propose', desc: 'Submit your research brief with objectives, constraints, and expected deliverables.' },
  { label: 'Scope', desc: 'We refine the scope, agree on a project bounty price, and set milestone checkpoints.' },
  { label: 'Research', desc: 'Our researchers work on the problem. Regular updates and milestone reviews.' },
  { label: 'Deliver', desc: 'Final report, prototype, or protocol specification — as agreed. IP terms flexible.' },
]

export default function Research() {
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
                  yPercent: 0, opacity: 1, duration: 1.0, stagger: 0.018, ease: 'power4.out',
                  onComplete: () => split.revert(),
                }
              )
      })

      const pillars = gsap.utils.toArray<HTMLElement>('.pillar-block')
      ScrollTrigger.batch(pillars, {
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
        title="Research Collaborations"
        description="Deep-tech research collaborations at the frontier of blockchain, cryptography, AI, and quantum. Scoped projects delivered as reports, prototypes, or protocol specifications."
        canonicalPath="/research"
      />
      {/* Hero */}
      <section ref={heroRef} className="bg-surface-dark section-gap border-b-2 border-neutral-700">
        <div className="container-page">
          <SectionLabel className="text-neutral-500">Research</SectionLabel>
          <h1
            ref={headingRef}
            className="font-heading font-extrabold text-canvas overflow-hidden"
            style={{
              fontSize: 'clamp(52px, 7vw, 120px)',
              lineHeight: '0.92',
              letterSpacing: '-0.04em',
              maxWidth: '16ch',
            }}
          >
            Research Collaborations.
          </h1>
          <p className="font-body text-neutral-300 mt-8 max-w-xl" style={{ fontSize: '18px', lineHeight: '1.6' }}>
            Scoped research projects at the frontier of blockchain, cryptography, AI, and quantum. Delivered as reports, prototypes, or protocol specifications. Priced per project — not per hour.
          </p>
          <Button href="/contact/research" variant="lime" size="lg" className="mt-8 sm:mt-10 w-full sm:w-auto">
            Propose a Research Collaboration
          </Button>
        </div>
      </section>

      {/* Engagement Model */}
      <section className="bg-surface-raised section-gap border-b-2 border-neutral-300/40">
        <div className="container-page">
          <SectionLabel>How It Works</SectionLabel>
          <h2
            className="font-heading font-extrabold text-ink mb-14"
            style={{ fontSize: 'clamp(32px, 4vw, 60px)', lineHeight: '0.95', letterSpacing: '-0.03em', maxWidth: '14ch' }}
          >
            The Engagement Model
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border-2 border-ink">
            {ENGAGEMENT_STEPS.map((step, i) => (
              <div
                key={step.label}
                className={`p-6 sm:p-7 ${i < 3 ? 'border-b-2 sm:border-b-0 last:border-b-0 sm:border-r-2 border-ink' : ''}`}
              >
                <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-lime block mb-3">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3
                  className="font-heading font-bold text-ink mb-3"
                  style={{ fontSize: '20px', letterSpacing: '-0.02em' }}
                >
                  {step.label}
                </h3>
                <p className="font-body text-neutral-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 p-5 border-l-4 border-lime bg-surface-card">
            <p className="font-body text-neutral-700 text-sm leading-relaxed">
              <strong className="font-heading font-bold">Project-bounty pricing.</strong>{' '}
              Engagements are priced per project scope — not hourly. You know the cost before work begins. Deliverables vary: written reports, code prototypes, protocol specifications, or formal security analyses.
            </p>
          </div>
        </div>
      </section>

      {/* Research Pillars */}
      <section className="bg-surface-ground section-gap border-b-2 border-neutral-300/40">
        <div className="container-page">
          <SectionLabel>Research Pillars</SectionLabel>
          <h2
            className="font-heading font-extrabold text-ink mb-14"
            style={{ fontSize: 'clamp(32px, 4vw, 60px)', lineHeight: '0.95', letterSpacing: '-0.03em', maxWidth: '14ch' }}
          >
            Where We Work
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-2 border-ink">
            {PILLARS.map((pillar, i) => (
              <div
                key={pillar.label}
                className={`pillar-block p-8 ${
                  i % 2 === 0 ? 'md:border-r-2 border-ink' : ''
                } ${i < 2 ? 'border-b-2 border-ink' : ''}`}
                style={{ borderLeftColor: pillar.color, borderLeftWidth: '4px', borderLeftStyle: 'solid' }}
              >
                <span
                  className="font-mono text-[11px] font-medium tracking-[0.1em] uppercase mb-4 block"
                  style={{ color: pillar.color }}
                >
                  {pillar.label}
                </span>

                <p className="font-body text-neutral-600 text-sm leading-relaxed mb-6">
                  {pillar.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {pillar.topics.map((topic) => (
                    <span
                      key={topic}
                      className="font-mono text-[10px] tracking-[0.06em] uppercase px-3 py-1 text-neutral-500 border border-neutral-300"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-surface-dark section-gap">
        <div className="container-page flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-8">
          <div>
            <h2
              className="font-heading font-extrabold text-canvas"
              style={{ fontSize: 'clamp(28px, 3.5vw, 52px)', lineHeight: '0.95', letterSpacing: '-0.03em' }}
            >
              Propose a Research Collaboration.
            </h2>
            <p className="font-body text-neutral-400 mt-4 max-w-md" style={{ fontSize: '16px' }}>
              Tell us your research problem. We'll tell you if we can help and what it costs.
            </p>
          </div>
          <Button href="/contact/research" variant="lime" size="lg" className="shrink-0">
            Submit a Proposal
          </Button>
        </div>
      </section>
    </div>
  )
}
