import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useDeferAnimation } from '../../hooks/useDeferAnimation'
import { SectionLabel } from '../ui/SectionLabel'
import { Button } from '../ui/Button'
import { LEADERSHIP } from '../../data/team'

export default function Leadership() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const isReady = useDeferAnimation(350)

  useGSAP(
    () => {
      if (!isReady || !headingRef.current) return

      const split = new SplitText(headingRef.current, { type: 'lines' })

      gsap.fromTo(
        split.lines,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 78%',
          },
          onComplete: () => split.revert(),
        }
      )

      const cards = gsap.utils.toArray<HTMLElement>('.leader-card')
      gsap.fromTo(
        cards,
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: cards[0], start: 'top 82%' },
        }
      )
    },
    { scope: sectionRef, dependencies: [isReady] }
  )

  const namoj = LEADERSHIP[0]
  // const cofounder = LEADERSHIP[1]

  return (
    <section ref={sectionRef} className="bg-surface-ground section-gap border-b border-neutral-800/50 content-visibility-auto">
      <div className="container-page">
        <SectionLabel>The Team</SectionLabel>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-12 md:mb-24">
          <h2
            ref={headingRef}
            className="font-heading font-extrabold text-ink overflow-hidden"
            style={{
              fontSize: 'clamp(36px, 4.5vw, 64px)',
              lineHeight: '1',
              letterSpacing: '-0.03em',
              maxWidth: '18ch',
            }}
          >
            Strategy by Humans — The Minds Behind the Stack.
          </h2>
          <Button href="/about" variant="ghost-light" className="mb-2">
            Full Team →
          </Button>
        </div>

        {/* 2-Column Staggered Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-[1100px] mx-auto">
          
          {/* Card 1: Text Top, Image Bottom */}
          <div className="leader-card flex flex-col rounded-[36px] overflow-hidden bg-[#fafafa] shadow-2xl shadow-black/20">
            {/* Top Text Block */}
            <div className="flex-1 p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-6 gap-3">
                  <h3 className="font-body text-[22px] sm:text-[26px] md:text-[30px] text-neutral-900 font-medium tracking-tight">
                    {namoj.name}
                  </h3>
                  <span className="font-body text-[13px] font-medium px-4 py-1.5 rounded-full border border-neutral-300 text-neutral-600 bg-white shadow-sm">
                    {namoj.title}
                  </span>
                </div>
                <p className="font-body text-neutral-500 leading-[1.6] text-[15px] line-clamp-3">
                  {namoj.bio}
                </p>
              </div>
              
              <div className="flex justify-between items-end mt-8">
                <div className="font-body text-[16px] text-neutral-900 font-medium tracking-tight">
                  Connect <span className="opacity-40">/ LinkedIn</span>
                </div>
                <a 
                  href={namoj.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-full font-body text-[14px] font-medium hover:bg-neutral-800 transition-colors hover:scale-[0.98] active:scale-95"
                >
                  Connect 
                  <span className="text-[14px] leading-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                    ↗
                  </span>
                </a>
              </div>
            </div>
            
            {/* Bottom Image Block */}
            <div className="h-[260px] sm:h-[340px] md:h-[400px] relative w-full overflow-hidden">
              <picture>
                <source srcSet="/images/team_bg_1.avif" type="image/avif" />
                <source srcSet="/images/team_bg_1.webp" type="image/webp" />
                <img
                  src="/images/team_bg_1.png"
                  alt="Alpine Landscape"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                  width="800"
                  height="548"
                />
              </picture>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                <div className="flex flex-wrap gap-2.5 max-w-[90%]">
                  {namoj.expertise.map(skill => (
                    <span 
                      key={skill} 
                      className="backdrop-blur-md bg-white/10 border border-white/20 text-white font-body text-[13px] font-medium px-4 py-1.5 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Image Top, Text Bottom */}
          {/* 
          <div className="leader-card flex flex-col rounded-[28px] sm:rounded-[36px] overflow-hidden bg-[#fafafa] shadow-2xl shadow-black/20 md:mt-16">
            <div className="h-[260px] sm:h-[340px] md:h-[400px] relative w-full overflow-hidden">
              <picture>
                <source srcSet="/images/team_bg_2.avif" type="image/avif" />
                <source srcSet="/images/team_bg_2.webp" type="image/webp" />
                <img
                  src="/images/team_bg_2.png"
                  alt="Desert Canyon Landscape"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                  width="800"
                  height="548"
                />
              </picture>
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/10 to-transparent"></div>
              
              <div className="absolute top-8 left-8 right-8 flex justify-between items-start">
                <div className="flex flex-wrap gap-2.5 max-w-[90%]">
                  {cofounder.expertise.map(skill => (
                    <span 
                      key={skill} 
                      className="backdrop-blur-md bg-white/10 border border-white/20 text-white font-body text-[13px] font-medium px-4 py-1.5 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex-1 p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-6 gap-3">
                  <h3 className="font-body text-[22px] sm:text-[26px] md:text-[30px] text-neutral-900 font-medium tracking-tight">
                    {cofounder.name}
                  </h3>
                  <span className="font-body text-[13px] font-medium px-4 py-1.5 rounded-full border border-neutral-300 text-neutral-600 bg-white shadow-sm">
                    Top rated
                  </span>
                </div>
                <p className="font-mono text-[11px] font-semibold tracking-wider text-neutral-400 uppercase mb-3">
                  {cofounder.title}
                </p>
                <p className="font-body text-neutral-500 leading-[1.6] text-[15px] line-clamp-3">
                  {cofounder.bio}
                </p>
              </div>
              
              <div className="flex justify-between items-end mt-8">
                <div className="font-body text-[16px] text-neutral-900 font-medium tracking-tight">
                  Connect <span className="opacity-40">/ Email</span>
                </div>
                <button className="group flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-full font-body text-[14px] font-medium hover:bg-neutral-800 transition-colors hover:scale-[0.98] active:scale-95">
                  Connect 
                  <span className="text-[14px] leading-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                    ↗
                  </span>
                </button>
              </div>
            </div>
          </div>
          */}

        </div>
      </div>
    </section>
  )
}
