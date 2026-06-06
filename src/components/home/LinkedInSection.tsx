import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const LINKEDIN_URL = 'https://www.linkedin.com/company/namo-labs/posts/?feedView=all'

export default function LinkedInSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      className="relative overflow-hidden"
      style={{ background: '#0D0D0D', padding: 'clamp(80px,12vw,160px) 0' }}
    >
      {/* Grain overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.06,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '180px',
        }}
      />

      {/* Subtle vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, transparent 40%, rgba(0,0,0,0.6) 100%)',
        }}
      />

      <div className="container-page relative z-10 flex flex-col items-center text-center">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-mono font-semibold uppercase mb-8"
          style={{ fontSize: 11, letterSpacing: '0.22em', color: 'rgba(255,255,255,0.3)' }}
        >
          Follow the journey
        </motion.p>

        {/* Glitch LINKEDIN heading */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative select-none mb-10"
          style={{ cursor: 'default' }}
        >
          {/* Base text */}
          <span
            className="font-mono font-black block"
            style={{
              fontSize: 'clamp(52px, 12vw, 148px)',
              letterSpacing: '0.08em',
              lineHeight: 1,
              color: 'rgba(255,255,255,0.88)',
              textTransform: 'uppercase',
            }}
          >
            LINKEDIN
          </span>

          {/* Chromatic aberration — red channel (left offset) */}
          <span
            aria-hidden
            className="font-mono font-black block absolute inset-0"
            style={{
              fontSize: 'clamp(52px, 12vw, 148px)',
              letterSpacing: '0.08em',
              lineHeight: 1,
              color: 'rgba(255,80,80,0.55)',
              textTransform: 'uppercase',
              transform: 'translate(-3px, 0)',
              mixBlendMode: 'screen',
            }}
          >
            LINKEDIN
          </span>

          {/* Chromatic aberration — blue channel (right offset) */}
          <span
            aria-hidden
            className="font-mono font-black block absolute inset-0"
            style={{
              fontSize: 'clamp(52px, 12vw, 148px)',
              letterSpacing: '0.08em',
              lineHeight: 1,
              color: 'rgba(80,160,255,0.55)',
              textTransform: 'uppercase',
              transform: 'translate(3px, 0)',
              mixBlendMode: 'screen',
            }}
          >
            LINKEDIN
          </span>

          {/* Green channel slight vertical */}
          <span
            aria-hidden
            className="font-mono font-black block absolute inset-0"
            style={{
              fontSize: 'clamp(52px, 12vw, 148px)',
              letterSpacing: '0.08em',
              lineHeight: 1,
              color: 'rgba(80,255,160,0.2)',
              textTransform: 'uppercase',
              transform: 'translate(0, 2px)',
              mixBlendMode: 'screen',
            }}
          >
            LINKEDIN
          </span>
        </motion.div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="font-body mb-10 max-w-md"
          style={{ fontSize: 'clamp(15px,1.6vw,17px)', lineHeight: 1.75, color: 'rgba(255,255,255,0.35)' }}
        >
          Follow Namo Labs on LinkedIn for updates on our products, research, and engineering at the frontier.
        </motion.p>

        {/* CTA button */}
        <motion.a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="group relative inline-flex items-center gap-3 overflow-hidden font-mono font-semibold uppercase"
          style={{
            fontSize: 12,
            letterSpacing: '0.12em',
            padding: '14px 36px',
            borderRadius: 100,
            border: '1px solid rgba(255,255,255,0.15)',
            color: 'rgba(255,255,255,0.8)',
            background: 'rgba(255,255,255,0.05)',
            backdropFilter: 'blur(12px)',
            transition: 'all 0.25s ease',
            textDecoration: 'none',
          }}
          whileHover={{
            borderColor: 'rgba(255,255,255,0.35)',
            background: 'rgba(255,255,255,0.1)',
            color: '#fff',
            y: -2,
          }}
          whileTap={{ scale: 0.97 }}
        >
          {/* LinkedIn icon */}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
          Follow on LinkedIn
          <motion.span
            animate={{ x: [0, 4, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            ↗
          </motion.span>

          {/* Shine sweep on hover */}
          <span
            className="absolute inset-0 opacity-0 group-hover:opacity-100 -translate-x-full group-hover:translate-x-full transition-all duration-700 ease-out pointer-events-none"
            style={{ background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent)' }}
          />
        </motion.a>

        {/* Bottom handle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="font-mono mt-8"
          style={{ fontSize: 11, letterSpacing: '0.14em', color: 'rgba(255,255,255,0.18)' }}
        >
          linkedin.com/company/namo-labs
        </motion.p>
      </div>
    </section>
  )
}
