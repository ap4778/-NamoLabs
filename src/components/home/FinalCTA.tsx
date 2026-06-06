import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useDeferAnimation } from '../../hooks/useDeferAnimation'
import { Button } from '../ui/Button'
import { ExpandableScreen, ExpandableScreenTrigger } from '../ui/expandable-screen'
import { ContactFormContent } from '../shared/ContactFormContent'

export default function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const isReady = useDeferAnimation(400)

  useGSAP(
    () => {
      if (!isReady || !headingRef.current) return

      const split = new SplitText(headingRef.current, { type: 'chars' })

      gsap.fromTo(
        split.chars,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.015,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
          },
          onComplete: () => split.revert(),
        }
      )

      const sub = sectionRef.current?.querySelector('.cta-sub')
      const btns = sectionRef.current?.querySelector('.cta-buttons')

      if (sub && btns) {
        gsap.fromTo(
          [sub, btns],
          { y: 30, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.7, stagger: 0.15,
            delay: 0.3,
            scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
          }
        )
      }
    },
    { scope: sectionRef, dependencies: [isReady] }
  )

  return (
    <section
      ref={sectionRef}
      className="bg-surface-deep section-gap border-t-2 border-lime"
      style={{ paddingBottom: 'clamp(80px, 12vw, 160px)' }}
    >
      <div className="container-page text-center max-w-4xl mx-auto">
        <p className="font-mono text-[12px] tracking-[0.12em] uppercase text-neutral-400 mb-8">
          Start a Conversation
        </p>

        <h2
          ref={headingRef}
          className="font-heading font-extrabold text-canvas overflow-hidden"
          style={{
            fontSize: 'clamp(48px, 7vw, 112px)',
            lineHeight: '0.92',
            letterSpacing: '-0.04em',
          }}
        >
          Ready to Build Something Serious?
        </h2>

        <p className="cta-sub font-body text-neutral-300 mt-8 mx-auto max-w-lg" style={{ fontSize: '17px' }}>
          Engagements start with a 24-hour callback. Tell us what you're building and we'll tell you how we can help.
        </p>

        <div className="cta-buttons flex flex-wrap gap-4 justify-center mt-10 relative z-20">
          <ExpandableScreen layoutId="final-cta-contact-card" triggerRadius="100px" contentRadius="24px" defaultExpanded={false}>
            <ExpandableScreenTrigger>
              <Button variant="lime" size="lg" className="rounded-full">
                Get in Touch
              </Button>
            </ExpandableScreenTrigger>
            
            <ContactFormContent />
          </ExpandableScreen>
        </div>

        <p className="font-mono text-[11px] tracking-[0.06em] text-neutral-400 mt-8">
          24-HOUR CALLBACK GUARANTEED
        </p>
      </div>
    </section>
  )
}
