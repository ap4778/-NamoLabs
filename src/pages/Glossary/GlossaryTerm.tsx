import { useParams, Link } from 'react-router-dom'
import { SectionLabel } from '../../components/ui/SectionLabel'
import { Button } from '../../components/ui/Button'
import SEOHead from '../../components/shared/SEOHead'
import { GLOSSARY_TERMS } from '../../data/glossary'

const BASE_URL = 'https://www.namolabs.in'

export default function GlossaryTerm() {
  const { slug } = useParams<{ slug: string }>()
  const term = GLOSSARY_TERMS.find((t) => t.slug === slug)

  if (!term) {
    return (
      <div className="min-h-screen bg-canvas flex items-center justify-center">
        <div className="container-page text-center">
          <p className="font-label text-neutral-500 mb-4">404</p>
          <h1 className="font-h2 text-ink mb-6">Term Not Found</h1>
          <Button href="/glossary" variant="ghost-light">← Back to Glossary</Button>
        </div>
      </div>
    )
  }

  // DefinedTerm schema
  const definedTermSchema = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    '@id': `${BASE_URL}/glossary/${term.slug}/#term`,
    name: term.term,
    description: term.fullDefinition,
    inDefinedTermSet: {
      '@type': 'DefinedTermSet',
      name: 'Namo Labs Deep-Tech Glossary',
      url: `${BASE_URL}/glossary`,
    },
    url: `${BASE_URL}/glossary/${term.slug}`,
  }

  // Article schema for authorship/EEAT signals
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': `${BASE_URL}/glossary/${term.slug}/#article`,
    headline: `What is ${term.term}? — Definition, Explanation & Applications`,
    description: term.shortDefinition,
    url: `${BASE_URL}/glossary/${term.slug}`,
    datePublished: '2026-05-01',
    dateModified: '2026-05-31',
    author: {
      '@type': 'Organization',
      '@id': `${BASE_URL}/#organization`,
      name: 'Namo Labs',
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${BASE_URL}/#organization`,
      name: 'Namo Labs',
      logo: { '@type': 'ImageObject', url: `${BASE_URL}/logo.svg` },
    },
    about: { '@type': 'DefinedTerm', name: term.term },
    keywords: term.keywords,
  }

  // FAQPage schema
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: term.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }

  const relatedTerms = GLOSSARY_TERMS.filter(
    (t) => t.slug !== term.slug && term.relatedTermSlugs?.includes(t.slug)
  )

  return (
    <div>
      <SEOHead
        title={`What is ${term.term}? — Definition & Explanation | Namo Labs`}
        description={`${term.shortDefinition} Learn how ${term.term} works, why it matters, and how Namo Labs applies it in production systems.`}
        canonicalPath={`/glossary/${term.slug}`}
        structuredData={[definedTermSchema, articleSchema, faqSchema]}
        keywords={term.keywords}
        ogType="article"
        breadcrumbs={[
          { name: 'Glossary', path: '/glossary' },
          { name: term.term, path: `/glossary/${term.slug}` },
        ]}
      />

      {/* Hero */}
      <section className="bg-surface-dark section-gap border-b-2 border-neutral-700">
        <div className="container-page">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 mb-8" aria-label="Breadcrumb">
            <Link
              to="/glossary"
              className="font-mono text-[12px] tracking-[0.08em] uppercase text-neutral-500 hover:text-canvas transition-colors"
            >
              Glossary
            </Link>
            <span className="text-neutral-700">/</span>
            <span className="font-mono text-[12px] tracking-[0.08em] uppercase text-neutral-400">
              {term.term}
            </span>
          </nav>

          <SectionLabel className="text-lime">Definition</SectionLabel>
          <h1
            className="font-heading font-extrabold text-canvas"
            style={{
              fontSize: 'clamp(40px, 5.5vw, 96px)',
              lineHeight: '0.92',
              letterSpacing: '-0.04em',
              maxWidth: '20ch',
            }}
          >
            {term.term}
          </h1>
          <p
            className="font-body text-neutral-300 mt-8 max-w-2xl"
            style={{ fontSize: '20px', lineHeight: '1.6' }}
          >
            {term.shortDefinition}
          </p>
        </div>
      </section>

      {/* Full Definition */}
      <section className="bg-surface-ground section-gap border-b-2 border-neutral-300/40">
        <div className="container-page grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-12">
            <div>
              <SectionLabel>What is {term.term}?</SectionLabel>
              <p
                className="font-body text-ink leading-relaxed mt-6"
                style={{ fontSize: '17px', lineHeight: '1.8' }}
              >
                {term.fullDefinition}
              </p>
            </div>

            <div>
              <SectionLabel>Why it Matters</SectionLabel>
              <p
                className="font-body text-neutral-600 leading-relaxed mt-6"
                style={{ fontSize: '17px', lineHeight: '1.8' }}
              >
                {term.whyItMatters}
              </p>
            </div>

            <div>
              <SectionLabel>How Namo Labs Applies It</SectionLabel>
              <div
                className="mt-6 p-6 border-l-4 border-lime bg-surface-raised"
              >
                <p
                  className="font-body text-ink leading-relaxed"
                  style={{ fontSize: '17px', lineHeight: '1.8' }}
                >
                  {term.howNamoAppliesIt}
                </p>
                {term.relatedServiceSlug && (
                  <Link
                    to={`/services/${term.relatedServiceSlug}`}
                    className="inline-block mt-4 font-mono text-[12px] tracking-[0.08em] uppercase text-lime hover:text-canvas transition-colors"
                  >
                    Explore our {term.relatedServiceName} service →
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            {/* Quick Facts */}
            <div className="p-6 border-2 border-ink">
              <SectionLabel>Quick Facts</SectionLabel>
              <dl className="mt-4 space-y-3">
                <div>
                  <dt className="font-mono text-[10px] tracking-[0.08em] uppercase text-neutral-500">Category</dt>
                  <dd className="font-body text-ink text-sm mt-1">{term.relatedServiceName ?? 'Deep-Tech'}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] tracking-[0.08em] uppercase text-neutral-500">Applied By</dt>
                  <dd className="font-body text-ink text-sm mt-1">Namo Labs</dd>
                </div>
              </dl>
            </div>

            {/* Related Terms */}
            {relatedTerms.length > 0 && (
              <div className="p-6 border-2 border-neutral-300/60">
                <SectionLabel>Related Terms</SectionLabel>
                <ul className="mt-4 space-y-2">
                  {relatedTerms.map((related) => (
                    <li key={related.slug}>
                      <Link
                        to={`/glossary/${related.slug}`}
                        className="font-body text-sm text-neutral-600 hover:text-lime transition-colors flex items-center gap-2"
                      >
                        <span className="text-lime">→</span>
                        {related.term}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* CTA */}
            <div className="p-6 bg-surface-dark border-2 border-lime">
              <p className="font-body text-canvas text-sm leading-relaxed mb-4">
                Need {term.term} implemented for your system?
              </p>
              <Button href="/contact" variant="lime" size="sm" className="w-full justify-center">
                Talk to Our Engineers
              </Button>
            </div>
          </aside>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-surface-raised section-gap border-b-2 border-neutral-300/40">
        <div className="container-page max-w-3xl">
          <SectionLabel>Frequently Asked Questions</SectionLabel>
          <h2
            className="font-heading font-extrabold text-ink mb-10"
            style={{ fontSize: 'clamp(24px, 3vw, 44px)', lineHeight: '0.95', letterSpacing: '-0.03em' }}
          >
            Common Questions About {term.term}
          </h2>

          <div className="space-y-6">
            {term.faqs.map((faq, i) => (
              <div
                key={i}
                className="p-6 border-2 border-neutral-300/60"
                style={{ borderLeftColor: '#8FD400', borderLeftWidth: '3px' }}
              >
                <h3
                  className="font-heading font-bold text-ink mb-3"
                  style={{ fontSize: '17px', letterSpacing: '-0.01em' }}
                >
                  {faq.question}
                </h3>
                <p className="font-body text-neutral-600 text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-surface-dark section-gap">
        <div className="container-page flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2
              className="font-heading font-extrabold text-canvas"
              style={{ fontSize: 'clamp(28px, 3.5vw, 52px)', lineHeight: '0.95', letterSpacing: '-0.03em' }}
            >
              Build With This Technology.
            </h2>
            <p className="font-body text-neutral-400 mt-4 max-w-md" style={{ fontSize: '16px' }}>
              Namo Labs engineers production-grade {term.term} systems. 24-hour callback, no commitment required.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button href="/contact" variant="lime" size="lg">Get in Touch</Button>
            <Button href="/glossary" variant="ghost-dark" size="lg">← All Terms</Button>
          </div>
        </div>
      </section>
    </div>
  )
}
