import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'

import { Link } from 'react-router-dom'
import { SectionLabel } from '../../components/ui/SectionLabel'
import { Button } from '../../components/ui/Button'
import { SERVICES } from '../../data/services'
import SEOHead from '../../components/shared/SEOHead'

const PROCESS_STEPS = [
  { step: '01', title: 'Tactical Discovery', desc: 'Within 24 hours. We dissect your constraints, threat model, and core engineering problem.' },
  { step: '02', title: 'Scoping Sprint', desc: '1–2 weeks of aggressive prototyping and architectural mapping. You receive a mathematically sound technical spec and risk register.' },
  { step: '03', title: 'Fixed Blueprint', desc: 'A ruthless statement of work. Zero scope creep. Hard milestones, fixed checkpoints, and absolute clarity on deliverables.' },
  { step: '04', title: 'Execution Phase', desc: 'High-velocity engineering. Direct line to the engineering team. You own the repository and IP from commit zero.' },
  { step: '05', title: 'Deployment', desc: 'Production deployment, rigorous handover documentation, and optional post-launch infrastructure support.' },
]

export default function Services() {
  const mainRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  useGSAP(
    () => {
      if (!headingRef.current || !heroRef.current) return
      const sub = heroRef.current.querySelector('.hero-sub')
      gsap.set(headingRef.current, { opacity: 0 })
      if (sub) gsap.set(sub, { opacity: 0 })
      document.fonts.ready.then(() => {
        gsap.set(headingRef.current, { opacity: 1 })
        const split = new SplitText(headingRef.current, { type: 'chars' })
        
        if (!sub) return
        
        gsap.set(split.chars, { yPercent: 110, opacity: 0 })
        gsap.set(sub, { opacity: 0, y: 20 })
        
        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
        tl.to(split.chars, { yPercent: 0, opacity: 1, duration: 1.0, stagger: 0.018 })
          .to(sub, { opacity: 1, y: 0, duration: 0.7 }, '-=0.4')
          .call(() => split.revert())
      })

      const articles = gsap.utils.toArray<HTMLElement>('[data-work-row="true"]')
      
      articles.forEach((article) => {
        const imgContainer = article.querySelector('.img-container')
        const textContent = article.querySelector('.text-content')
        
        if (imgContainer) {
          gsap.fromTo(imgContainer, 
            { opacity: 0, scale: 0.95 },
            {
              opacity: 1, 
              scale: 1, 
              duration: 1, 
              ease: 'power3.out',
              scrollTrigger: {
                trigger: article,
                start: 'top 80%',
              }
            }
          )
        }
        
        if (textContent) {
          gsap.fromTo(textContent,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'power3.out',
              delay: 0.2,
              scrollTrigger: {
                trigger: article,
                start: 'top 80%',
              }
            }
          )
        }
      })
    },
    { scope: mainRef }
  )

  return (
    <div ref={mainRef}>
      <SEOHead
        title="Deep-Tech Engineering Services"
        description="Production-grade engineering services across machine intelligence, applied cryptography, blockchain systems, quantum architecture, embedded systems, and full-stack development."
        canonicalPath="/services"
      />
      {/* Hero */}
      <section ref={heroRef} className="bg-surface-dark section-gap border-b-2 border-neutral-700">
        <div className="container-page">
          <SectionLabel className="text-neutral-500">Services</SectionLabel>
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
            Deep-Tech Engineering.<br />Delivered.
          </h1>
          <p className="hero-sub font-body text-neutral-300 mt-6 sm:mt-8 max-w-xl" style={{ fontSize: 'clamp(16px, 2vw, 18px)', lineHeight: '1.6' }}>
            Production-grade systems across blockchain, cryptography, AI, and quantum. Every engagement begins with a 24-hour callback and a focused scoping sprint.
          </p>
        </div>
      </section>

      {/* Service Catalog */}
      <section className="bg-canvas section-gap border-b-2 border-neutral-300/40" id="work">
        <div className="container-page">
          <SectionLabel>Service Catalog</SectionLabel>
          <h2
            className="font-heading font-extrabold text-ink mb-16"
            style={{ fontSize: 'clamp(32px, 4vw, 60px)', lineHeight: '0.95', letterSpacing: '-0.03em' }}
          >
            What We Build
          </h2>
          
          <div className="space-y-0 bg-surface-ground">
            {SERVICES.map((service, i) => {
              const isLeft = i % 2 === 0
              
              return (
                <article 
                  key={service.slug}
                  data-work-row="true" 
                  className="grid grid-cols-1 md:grid-cols-2 gap-0 min-h-[50vh] md:min-h-[60vh]"
                >
                  {/* Image Side */}
                  <div 
                    className={`img-container relative group ${isLeft ? 'md:order-1' : 'md:order-2'}`}
                  >
                    <div 
                      className="relative w-full h-full min-h-[300px] md:min-h-[400px] transition-transform duration-700 ease-out group-hover:scale-[1.03]" 
                    >
                      <img 
                        alt={`${service.title}`}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover grayscale opacity-90 mix-blend-multiply transition-all duration-700 group-hover:grayscale-0 group-hover:opacity-100 group-hover:mix-blend-normal"
                        src={`/images/services/${service.slug}.png`}
                      />
                      <div className="absolute inset-0 bg-ink/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 md:p-8">
                        <span className="font-heading text-canvas font-bold tracking-tight text-2xl md:text-3xl">
                          {service.title}
                        </span>
                        <Link to={`/services/${service.slug}`} className="mt-4 font-mono text-xs uppercase tracking-widest text-lime hover:text-white transition-colors">
                          Explore Service →
                        </Link>
                      </div>
                    </div>
                  </div>
                  
                  {/* Text Side */}
                  <div 
                    className={`text-content flex flex-col justify-center px-8 py-12 md:py-16 ${isLeft ? 'md:order-2 md:pl-12 lg:pl-20' : 'md:order-1 md:pr-12 lg:pr-20 md:text-right'}`}
                  >
                    <h3 className={`font-heading font-extrabold text-ink text-3xl md:text-4xl lg:text-5xl leading-[1.05] tracking-[-0.03em] text-balance mb-6 ${!isLeft ? 'md:max-w-xl md:ml-auto' : 'max-w-xl'}`}>
                      <Link to={`/services/${service.slug}`} className="hover:text-lime-dark transition-colors">
                        {service.title}
                      </Link>
                    </h3>
                    
                    <p className={`font-heading text-ink text-lg md:text-xl font-semibold tracking-[-0.01em] leading-snug text-balance mb-5 ${!isLeft ? 'md:max-w-xl md:ml-auto' : 'max-w-xl'}`}>
                      {service.tagline}
                    </p>
                    
                    <p className={`font-body text-ink/75 text-base md:text-lg leading-[1.7] ${!isLeft ? 'md:max-w-xl md:ml-auto' : 'max-w-xl'}`}>
                      {service.overview}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* How We Engage */}
      <section className="bg-surface-raised section-gap border-b-2 border-neutral-300/40">
        <div className="container-page">
          <SectionLabel>Process</SectionLabel>
          <h2
            className="font-heading font-extrabold text-ink mb-14"
            style={{ fontSize: 'clamp(32px, 4vw, 60px)', lineHeight: '0.95', letterSpacing: '-0.03em', maxWidth: '14ch' }}
          >
            How We Engage
          </h2>

          <div className="flex flex-col gap-y-0 border-2 border-ink bg-surface-ground">
            {PROCESS_STEPS.map((s, i) => (
              <div
                key={s.step}
                className={`grid grid-cols-1 lg:grid-cols-[80px_1fr_2fr] gap-4 lg:gap-12 p-6 md:p-10 items-start hover:bg-ink group transition-all duration-500 ease-out ${
                  i < PROCESS_STEPS.length - 1 ? 'border-b-2 border-ink' : ''
                }`}
              >
                <div className="font-mono text-4xl sm:text-5xl md:text-6xl font-black text-lime opacity-80 group-hover:opacity-100 group-hover:scale-110 transform-gpu transition-all duration-500 origin-left">
                  {s.step}
                </div>
                <div>
                  <h3 className="font-heading font-black text-ink group-hover:text-canvas text-3xl md:text-4xl leading-none tracking-[-0.03em] transition-colors duration-500">
                    {s.title}
                  </h3>
                </div>
                <div>
                  <p className="font-body text-ink group-hover:text-neutral-300 text-lg md:text-xl leading-relaxed max-w-2xl transition-colors duration-500">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-surface-dark section-gap">
        <div className="container-page text-center max-w-3xl mx-auto px-4">
          <h2
            className="font-heading font-extrabold text-canvas mb-6"
            style={{ fontSize: 'clamp(36px, 5vw, 72px)', lineHeight: '0.92', letterSpacing: '-0.035em' }}
          >
            Let's Scope Your Engagement.
          </h2>
          <p className="font-body text-neutral-400 mb-10" style={{ fontSize: '17px' }}>
            No public pricing. Every project is scoped directly. 24-hour callback guaranteed.
          </p>
          <Button href="/contact" variant="lime" size="lg">
            Talk to Us
          </Button>
        </div>
      </section>
    </div>
  )
}
