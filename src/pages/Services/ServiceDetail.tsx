import { useParams, Link } from 'react-router-dom'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { SERVICES, DOMAIN_COLORS, DOMAIN_LABELS } from '../../data/services'
import { DomainTag } from '../../components/ui/DomainTag'
import { Button } from '../../components/ui/Button'
import { SectionLabel } from '../../components/ui/SectionLabel'
import SEOHead from '../../components/shared/SEOHead'

const BASE_URL = 'https://www.namolabs.in'

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>()
  const service = SERVICES.find((s) => s.slug === slug)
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

  if (!service) {
    return (
      <div className="min-h-screen bg-canvas flex items-center justify-center">
        <div className="container-page text-center">
          <p className="font-label text-neutral-500 mb-4">404</p>
          <h1 className="font-h2 text-ink mb-6">Service Not Found</h1>
          <Button href="/services" variant="ghost-light">← Back to Services</Button>
        </div>
      </div>
    )
  }

  const accentColor = DOMAIN_COLORS[service.domain]
  const domainLabel = DOMAIN_LABELS[service.domain]

  // Enriched Service JSON-LD schema
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${BASE_URL}/services/${service.slug}/#service`,
    name: service.title,
    alternateName: service.shortTitle,
    description: service.overview,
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
    url: `${BASE_URL}/services/${service.slug}`,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${service.title} Capabilities`,
      itemListElement: service.capabilities.map((cap, i) => ({
        '@type': 'Offer',
        position: i + 1,
        itemOffered: { '@type': 'Service', name: cap },
      })),
    },
  }

  // FAQPage schema generated from capabilities
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.capabilities.map((cap) => ({
      '@type': 'Question',
      name: `Does Namo Labs provide ${cap.toLowerCase().replace(/\(.*?\)/g, '').trim()}?`,
      acceptedAnswer: {
        '@type': 'Answer',
        text: `Yes. Namo Labs provides ${cap} as part of our ${service.title} service. ${service.tagline} Contact us to discuss your specific requirements.`,
      },
    })),
  }

  return (
    <div>
      <SEOHead
        title={`${service.title} Services | Deep-Tech Engineering — Namo Labs`}
        description={`${service.tagline} Namo Labs delivers expert ${service.shortTitle} solutions with production-grade quality. ${service.overview.slice(0, 100)}...`}
        canonicalPath={`/services/${service.slug}`}
        structuredData={[serviceSchema, faqSchema]}
        keywords={`${service.shortTitle.toLowerCase()}, ${service.techStack.slice(0, 4).join(', ').toLowerCase()}, ${domainLabel.toLowerCase()} services, Namo Labs`}
        breadcrumbs={[
          { name: 'Services', path: '/services' },
          { name: service.title, path: `/services/${service.slug}` },
        ]}
      />

      {/* Hero */}
      <section className="bg-surface-dark section-gap border-b-4" style={{ borderColor: accentColor }}>
        <div className="container-page">
          <div className="flex items-center gap-3 mb-8">
            <Link to="/services" className="font-mono text-[12px] tracking-[0.08em] uppercase text-neutral-500 hover:text-canvas transition-colors">
              Services
            </Link>
            <span className="text-neutral-700">/</span>
            <DomainTag domain={service.domain} />
          </div>

          <h1
            ref={headingRef}
            className="font-heading font-extrabold text-canvas overflow-hidden"
            style={{
              fontSize: 'clamp(44px, 6vw, 100px)',
              lineHeight: '0.92',
              letterSpacing: '-0.04em',
              maxWidth: '16ch',
            }}
          >
            {service.title}
          </h1>

          <p className="font-body text-neutral-300 mt-8 max-w-xl" style={{ fontSize: '18px', lineHeight: '1.6' }}>
            {service.tagline}
          </p>

          <Button href="/contact" variant="lime" size="lg" className="mt-10">
            Talk to Us About This
          </Button>
        </div>
      </section>

      {/* Overview + Capabilities */}
      <section className="bg-surface-ground section-gap border-b-2 border-neutral-300/40">
        <div className="container-page grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <SectionLabel>Overview</SectionLabel>
            <p className="font-body text-ink leading-relaxed" style={{ fontSize: '17px', lineHeight: '1.75' }}>
              {service.overview}
            </p>
          </div>

          <div>
            <SectionLabel>Capabilities</SectionLabel>
            <ul className="space-y-3">
              {service.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-3 font-body text-neutral-700 text-sm leading-relaxed"
                >
                  <span className="shrink-0 w-5 h-5 border-2 flex items-center justify-center mt-0.5" style={{ borderColor: accentColor }}>
                    <span className="w-1.5 h-1.5" style={{ backgroundColor: accentColor }} />
                  </span>
                  {cap}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Engagements + Tech Stack */}
      <section className="bg-surface-raised section-gap border-b-2 border-neutral-300/40">
        <div className="container-page grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <SectionLabel>Typical Engagements</SectionLabel>
            <div className="space-y-3">
              {service.engagements.map((eng) => (
                <div
                  key={eng}
                  className="p-4 border-2 border-neutral-300/60 hover:border-ink transition-colors"
                  style={{ borderLeftColor: accentColor, borderLeftWidth: '3px' }}
                >
                  <p className="font-body text-neutral-700 text-sm">{eng}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionLabel>Tech Stack</SectionLabel>
            <div className="flex flex-wrap gap-2">
              {service.techStack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[12px] tracking-[0.06em] uppercase px-4 py-2 border-2 border-neutral-300 text-neutral-600"
                >
                  {tech}
                </span>
              ))}
            </div>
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
