import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { SectionLabel } from '../../components/ui/SectionLabel'
import { Button } from '../../components/ui/Button'
import { LEADERSHIP } from '../../data/team'
import { Expandable, ExpandableTrigger, ExpandableContent } from '../../components/ui/expandable'
import SEOHead from '../../components/shared/SEOHead'

const BASE_URL = 'https://www.namolabs.in'

const founderSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${BASE_URL}/#founder`,
  name: 'Namoj Periakumar',
  jobTitle: 'Founder & CEO',
  worksFor: { '@id': `${BASE_URL}/#organization` },
  url: 'https://www.linkedin.com/in/namoj-periakumar-7abb86313/',
  sameAs: ['https://www.linkedin.com/in/namoj-periakumar-7abb86313/'],
  knowsAbout: [],
  description: 'Builder at the intersection of cryptography, blockchain, and systems engineering. Founded Namo Labs to solve hard infrastructure problems.',
}

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${BASE_URL}/#organization`,
  name: 'Namo Labs',
  url: BASE_URL,
  description:
    'Namo Labs is a deep-tech engineering firm at the intersection of blockchain, cryptography, AI, and quantum. We build infrastructure for the next era of computing.',
  foundingDate: '2023',
  foundingLocation: {
    '@type': 'Place',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Chennai',
      addressRegion: 'Tamil Nadu',
      addressCountry: 'IN',
    },
  },
  founder: { '@id': `${BASE_URL}/#founder` },
  member: [
    {
      '@type': 'OrganizationRole',
      member: { '@id': `${BASE_URL}/#founder` },
      roleName: 'Founder & CEO',
    },
  ],
  sameAs: ['https://www.linkedin.com/company/namo-labs/'],
}

const BELIEFS = [
  { label: 'First Principles', desc: "We don't copy solutions. We understand problems deeply and build from the ground up." },
  { label: 'Technical Depth', desc: 'Surface-level expertise is a liability. We hire and develop for genuine mastery.' },
  { label: 'Production Focus', desc: 'Research is only valuable when it ships. We bridge the gap between frontier and production.' },
  { label: 'Long-Term Thinking', desc: 'We take on hard problems that compound — post-quantum, AI safety, protocol design.' },
]

export default function About() {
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

      const sub = heroRef.current?.querySelector('.about-sub')
      if (sub) gsap.fromTo(sub, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, delay: 0.5, ease: 'power3.out' })
    },
    { scope: heroRef }
  )

  return (
    <div>
      <SEOHead
        title="About Namo Labs — Deep-Tech Engineering Firm | Our Mission & Team"
        description="Namo Labs is a deep-tech engineering firm at the intersection of blockchain, cryptography, AI, and quantum. Meet the team building infrastructure for the next era of computing."
        canonicalPath="/about"
        structuredData={[aboutSchema, founderSchema]}
        keywords="about Namo Labs, deep-tech engineering company India, blockchain cryptography AI quantum team, Namoj Periakumar founder, Chennai tech company"
      />
      {/* Hero */}
      <section ref={heroRef} className="bg-surface-dark section-gap border-b-2 border-neutral-700">
        <div className="container-page">
          <SectionLabel className="text-neutral-500">About</SectionLabel>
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
            We Build the Hard Things.
          </h1>
          <p
            className="about-sub font-body text-neutral-300 mt-8 max-w-xl"
            style={{ fontSize: '18px', lineHeight: '1.6' }}
          >
            Namo Labs is a deep-tech engineering firm at the intersection of blockchain, cryptography, AI, and quantum. We exist to solve the infrastructure problems that define the next era of computing.
          </p>
        </div>
      </section>

      {/* Mission / Story */}
      <section className="bg-surface-ground section-gap border-b-2 border-neutral-300/40">
        <div className="container-page grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <SectionLabel>Our Mission</SectionLabel>
            <h2
              className="font-heading font-extrabold text-ink mb-8"
              style={{ fontSize: 'clamp(28px, 3.5vw, 52px)', lineHeight: '0.95', letterSpacing: '-0.03em' }}
            >
              Engineering Infrastructure at the Frontier.
            </h2>
            <p className="font-body text-neutral-600 leading-relaxed mb-6" style={{ fontSize: '17px', lineHeight: '1.75' }}>
              The next decade of computing is being shaped by post-quantum cryptography, blockchain infrastructure, AI systems, and quantum computing. Most organizations don't have the in-house expertise to navigate this transition.
            </p>
            <p className="font-body text-neutral-600 leading-relaxed" style={{ fontSize: '17px', lineHeight: '1.75' }}>
              Namo Labs bridges that gap. We provide the engineering depth and research capability that enterprises, startups, and institutions need to build secure, future-proof systems — without waiting 5 years to hire the right team.
            </p>
          </div>

          <div>
            <SectionLabel>What We Believe</SectionLabel>
            <div className="space-y-0 border-2 border-ink">
              {BELIEFS.map((belief, i) => (
                <div
                  key={belief.label}
                  className={`p-6 ${i < BELIEFS.length - 1 ? 'border-b-2 border-ink' : ''} hover:bg-surface-dark group transition-colors`}
                  style={{ borderLeftColor: '#8FD400', borderLeftWidth: '4px', borderLeftStyle: 'solid' }}
                >
                  <h3
                    className="font-heading font-bold text-ink group-hover:text-canvas mb-2 transition-colors"
                    style={{ fontSize: '18px', letterSpacing: '-0.02em' }}
                  >
                    {belief.label}
                  </h3>
                  <p className="font-body text-neutral-500 group-hover:text-neutral-300 text-sm leading-relaxed transition-colors">
                    {belief.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-surface-raised section-gap border-b-2 border-neutral-300/40">
        <div className="container-page">
          <SectionLabel>Leadership</SectionLabel>
          <h2
            className="font-heading font-extrabold text-ink mb-14"
            style={{ fontSize: 'clamp(32px, 4vw, 60px)', lineHeight: '0.95', letterSpacing: '-0.03em', maxWidth: '16ch' }}
          >
            Strategy by Humans — The Minds Behind the Stack.
          </h2>

          <div className="grid grid-cols-1 gap-4 md:gap-6">
            {LEADERSHIP.map((member) => (
              <Expandable key={member.name}>
                <div
                  className="p-8 border-2 border-ink hover:bg-surface-dark group transition-colors duration-300 h-full flex flex-col"
                >
                  <ExpandableTrigger className="w-full text-left outline-none">
                    <div className="w-16 h-16 bg-surface-card border-2 border-neutral-300 mb-6 flex items-center justify-center">
                      <span className="font-heading font-extrabold text-ink text-2xl group-hover:text-canvas transition-colors">
                        {member.name[0]}
                      </span>
                    </div>

                    <h3
                      className="font-heading font-bold text-ink group-hover:text-canvas mb-1 transition-colors"
                      style={{ fontSize: '24px', letterSpacing: '-0.02em' }}
                    >
                      {member.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-[12px] tracking-[0.08em] uppercase text-neutral-500 mb-0">
                        {member.title}
                      </p>
                      <span className="text-lime group-hover:text-canvas transition-colors text-xl leading-none">
                        +
                      </span>
                    </div>
                  </ExpandableTrigger>

                  <ExpandableContent preset="slide-up">
                    <div className="pt-6">
                      <p className="font-body text-neutral-500 group-hover:text-neutral-300 text-sm leading-relaxed mb-6 transition-colors">
                        {member.bio}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {member.expertise.map((skill) => (
                          <span
                            key={skill}
                            className="font-mono text-[10px] tracking-[0.06em] uppercase px-3 py-1 border border-neutral-300 text-neutral-500 group-hover:border-neutral-600 transition-colors"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      {member.linkedIn && (
                        <a
                          href={member.linkedIn}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[11px] tracking-[0.08em] uppercase text-lime hover:text-canvas transition-colors inline-block mt-5"
                        >
                          LinkedIn →
                        </a>
                      )}
                    </div>
                  </ExpandableContent>
                </div>
              </Expandable>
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
              Work With Us.
            </h2>
            <p className="font-body text-neutral-400 mt-4 max-w-md" style={{ fontSize: '16px' }}>
              Engagements, research collaborations, or careers — we're open to all three.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button href="/contact" variant="lime" size="lg">Get in Touch</Button>
            <Button href="/careers" variant="ghost-dark" size="lg">Join the Team</Button>
          </div>
        </div>
      </section>
    </div>
  )
}
