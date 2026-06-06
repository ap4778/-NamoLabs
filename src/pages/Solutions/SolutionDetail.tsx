import { useParams } from 'react-router-dom'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { SEO_SOLUTIONS } from '../../data/seo-solutions'
import { DOMAIN_COLORS, DOMAIN_LABELS } from '../../data/services'
import { DomainTag } from '../../components/ui/DomainTag'
import { Button } from '../../components/ui/Button'
import { SectionLabel } from '../../components/ui/SectionLabel'
import SEOHead from '../../components/shared/SEOHead'

const BASE_URL = 'https://www.namolabs.in'

export default function SolutionDetail() {
  const { slug } = useParams<{ slug: string }>()
  const solution = SEO_SOLUTIONS.find((s) => s.slug === slug)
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
    },
    { dependencies: [slug] }
  )

  if (!solution) {
    return (
      <div className="min-h-screen bg-canvas flex items-center justify-center">
        <div className="container-page text-center">
          <p className="font-label text-neutral-500 mb-4">404</p>
          <h1 className="font-h2 text-ink mb-6">Solution Not Found</h1>
          <Button href="/services" variant="ghost-light">← Back to Services</Button>
        </div>
      </div>
    )
  }

  const accentColor = DOMAIN_COLORS[solution.domain]
  const domainLabel = DOMAIN_LABELS[solution.domain]

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${BASE_URL}/solutions/${solution.slug}/#service`,
    name: solution.title,
    description: solution.description,
    serviceType: domainLabel,
    areaServed: {
      '@type': 'Place',
      name: 'Worldwide',
    },
    provider: {
      '@type': 'Organization',
      '@id': `${BASE_URL}/#organization`,
      name: 'Namo Labs',
      url: BASE_URL,
    },
    url: `${BASE_URL}/solutions/${solution.slug}`,
  }

  return (
    <div>
      <SEOHead
        title={`${solution.title} | Namo Labs`}
        description={solution.description}
        canonicalPath={`/solutions/${solution.slug}`}
        structuredData={[serviceSchema]}
        keywords={`${solution.keyword.toLowerCase()}, ${domainLabel.toLowerCase()} services, Namo Labs`}
        breadcrumbs={[
          { name: 'Solutions', path: '/services' },
          { name: solution.title, path: `/solutions/${solution.slug}` },
        ]}
      />

      {/* Hero */}
      <section className="bg-surface-dark section-gap border-b-4" style={{ borderColor: accentColor }}>
        <div className="container-page">
          <div className="flex items-center gap-3 mb-8">
            <span className="font-mono text-[12px] tracking-[0.08em] uppercase text-neutral-500">
              {solution.industry}
            </span>
            <span className="text-neutral-700">/</span>
            <DomainTag domain={solution.domain} />
          </div>

          <h1
            ref={headingRef}
            className="font-heading font-extrabold text-canvas overflow-hidden"
            style={{
              fontSize: 'clamp(36px, 5vw, 80px)',
              lineHeight: '0.92',
              letterSpacing: '-0.04em',
              maxWidth: '18ch',
            }}
          >
            {solution.title}
          </h1>

          <p className="font-body text-neutral-300 mt-8 max-w-xl" style={{ fontSize: '18px', lineHeight: '1.6' }}>
            {solution.tagline}
          </p>

          <Button href="/contact" variant="lime" size="lg" className="mt-10">
            Discuss Your Architecture
          </Button>
        </div>
      </section>

      {/* Overview */}
      <section className="bg-surface-ground section-gap border-b-2 border-neutral-300/40">
        <div className="container-page grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <SectionLabel>The Challenge</SectionLabel>
            <p className="font-body text-ink leading-relaxed" style={{ fontSize: '17px', lineHeight: '1.75' }}>
              {solution.problem}
            </p>
          </div>

          <div>
            <SectionLabel>Our Engineering Solution</SectionLabel>
            <p className="font-body text-ink leading-relaxed" style={{ fontSize: '17px', lineHeight: '1.75' }}>
              {solution.solution}
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-surface-dark section-gap">
        <div className="container-page flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2
              className="font-heading font-extrabold text-canvas"
              style={{ fontSize: 'clamp(28px, 3.5vw, 52px)', lineHeight: '0.95', letterSpacing: '-0.03em' }}
            >
              Ready to Start a Conversation?
            </h2>
            <p className="font-body text-neutral-400 mt-4 max-w-md" style={{ fontSize: '16px' }}>
              24-hour callback. No commitment required for the initial call.
            </p>
          </div>
          <Button href="/contact" variant="lime" size="lg" className="shrink-0">
            Talk to Us
          </Button>
        </div>
      </section>
    </div>
  )
}
