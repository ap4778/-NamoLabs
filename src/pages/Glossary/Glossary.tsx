import { Link } from 'react-router-dom'
import { SectionLabel } from '../../components/ui/SectionLabel'
import { Button } from '../../components/ui/Button'
import SEOHead from '../../components/shared/SEOHead'
import { GLOSSARY_TERMS, GLOSSARY_CATEGORIES } from '../../data/glossary'

const BASE_URL = 'https://www.namolabs.in'

const glossarySchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${BASE_URL}/glossary/#page`,
  name: 'Deep-Tech Engineering Glossary — Namo Labs',
  description:
    'Expert definitions and explanations of key terms in blockchain, cryptography, AI, and quantum computing from the engineers at Namo Labs.',
  url: `${BASE_URL}/glossary`,
  publisher: {
    '@type': 'Organization',
    '@id': `${BASE_URL}/#organization`,
    name: 'Namo Labs',
  },
  hasPart: GLOSSARY_TERMS.map((term) => ({
    '@type': 'DefinedTerm',
    name: term.term,
    description: term.shortDefinition,
    url: `${BASE_URL}/glossary/${term.slug}`,
  })),
}

const DOMAIN_COLORS: Record<string, string> = {
  'Cryptography': '#FF6BDF',
  'Blockchain & Web3': '#9D95FF',
  'Artificial Intelligence': '#00BAE2',
}

export default function Glossary() {
  return (
    <div>
      <SEOHead
        title="Deep-Tech Glossary — Blockchain, Cryptography, AI & Quantum Terms"
        description="Expert definitions of key deep-tech terms: post-quantum cryptography, zero-knowledge proofs, smart contract audits, MPC, homomorphic encryption, RAG, and more — by Namo Labs engineers."
        canonicalPath="/glossary"
        structuredData={glossarySchema}
        keywords="deep-tech glossary, blockchain terms, cryptography glossary, post-quantum cryptography explained, zero knowledge proof explained, AI ML glossary, quantum computing terms"
        ogType="website"
      />

      {/* Hero */}
      <section className="bg-surface-dark section-gap border-b-4 border-lime">
        <div className="container-page">
          <SectionLabel className="text-neutral-500">Glossary</SectionLabel>
          <h1
            className="font-heading font-extrabold text-canvas"
            style={{
              fontSize: 'clamp(48px, 6.5vw, 110px)',
              lineHeight: '0.92',
              letterSpacing: '-0.04em',
              maxWidth: '18ch',
            }}
          >
            Deep-Tech Terminology, Explained.
          </h1>
          <p
            className="font-body text-neutral-300 mt-8 max-w-2xl"
            style={{ fontSize: '18px', lineHeight: '1.6' }}
          >
            Expert definitions of the key concepts at the frontier of computing — written by the engineers at Namo Labs who build with these technologies every day.
          </p>
        </div>
      </section>

      {/* All Terms — by category */}
      <section className="bg-surface-ground section-gap">
        <div className="container-page">
          {GLOSSARY_CATEGORIES.map((category) => {
            const terms = GLOSSARY_TERMS.filter((t) => category.slugs.includes(t.slug))
            const color = DOMAIN_COLORS[category.name] ?? '#8FD400'
            return (
              <div key={category.name} className="mb-16">
                <div className="flex items-center gap-4 mb-8">
                  <span
                    className="w-3 h-3 shrink-0"
                    style={{ backgroundColor: color }}
                    aria-hidden="true"
                  />
                  <h2
                    className="font-heading font-bold text-ink"
                    style={{ fontSize: 'clamp(20px, 2.5vw, 32px)', letterSpacing: '-0.02em' }}
                  >
                    {category.name}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {terms.map((term) => (
                    <Link
                      key={term.slug}
                      to={`/glossary/${term.slug}`}
                      className="group p-6 border-2 border-neutral-300/60 hover:border-ink transition-all duration-200 hover:bg-surface-dark"
                      style={{ borderLeftColor: color, borderLeftWidth: '3px' }}
                    >
                      <h3
                        className="font-heading font-bold text-ink group-hover:text-canvas transition-colors mb-3"
                        style={{ fontSize: '18px', letterSpacing: '-0.02em' }}
                      >
                        {term.term}
                      </h3>
                      <p className="font-body text-neutral-600 group-hover:text-neutral-300 text-sm leading-relaxed transition-colors line-clamp-3">
                        {term.shortDefinition}
                      </p>
                      <span
                        className="font-mono text-[11px] tracking-[0.08em] uppercase mt-4 inline-block transition-colors"
                        style={{ color }}
                      >
                        Read definition →
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-surface-dark section-gap border-t-2 border-neutral-700">
        <div className="container-page flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2
              className="font-heading font-extrabold text-canvas"
              style={{ fontSize: 'clamp(28px, 3.5vw, 52px)', lineHeight: '0.95', letterSpacing: '-0.03em' }}
            >
              Need This Technology Built?
            </h2>
            <p className="font-body text-neutral-400 mt-4 max-w-md" style={{ fontSize: '16px' }}>
              Namo Labs doesn't just define these concepts — we engineer production systems with them.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button href="/services" variant="lime" size="lg">View Our Services</Button>
            <Button href="/contact" variant="ghost-dark" size="lg">Talk to Us</Button>
          </div>
        </div>
      </section>
    </div>
  )
}
