import { useRef, useState, useMemo } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import { SectionLabel } from '../../components/ui/SectionLabel'
import { ROLES, type Department, type Role } from '../../data/careers'
import SEOHead from '../../components/shared/SEOHead'
import { motion, AnimatePresence } from 'motion/react'

const WHY_JOIN = [
  { label: 'Bleeding-Edge Problems', desc: 'PQC, GNNs, quantum algorithms, MEV research — real frontier work, not buzzword consulting.' },
  { label: 'Real Infrastructure', desc: 'We build systems that run in production. No hype, no demos that never ship.' },
  { label: 'First-Principles Culture', desc: 'We understand problems deeply before solving them. Cargo-culting is the enemy.' },
  { label: 'High Ownership', desc: 'Small teams, high autonomy. You own what you build.' },
]

const DEPT_ORDER: Department[] = ['Engineering', 'AI & Research', 'Adjacent', 'Early Career', 'Always Open']

export default function Careers() {
  const heroRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const [activeTab, setActiveTab] = useState<'full-time' | 'internship'>('internship')

  // Filter ROLES based on activeTab
  const filteredRoles = useMemo(() => {
    return ROLES.filter((role) => {
      if (role.type === 'Open') return true;
      return activeTab === 'full-time' 
        ? role.type === 'Full-time'
        : role.type === 'Internship';
    })
  }, [activeTab])

  // Group by department dynamically
  const rolesByDepartment = useMemo(() => {
    return filteredRoles.reduce<Record<Department, Role[]>>((acc, role) => {
      if (!acc[role.department]) acc[role.department] = []
      acc[role.department].push(role)
      return acc
    }, {} as Record<Department, Role[]>)
  }, [filteredRoles])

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

      const roles = gsap.utils.toArray<HTMLElement>('.role-item')
      ScrollTrigger.batch(roles, {
        onEnter: (batch) =>
          gsap.fromTo(batch, { x: -20, opacity: 0 }, {
            x: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power3.out',
          }),
        start: 'top 86%',
      })

      const whyJoinCards = gsap.utils.toArray<HTMLElement>('.why-join-card')
      ScrollTrigger.batch(whyJoinCards, {
        onEnter: (batch) =>
          gsap.fromTo(batch, { y: 50, opacity: 0 }, {
            y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          }),
        start: 'top 85%',
      })
    },
    { scope: heroRef }
  )

  return (
    <div>
      <SEOHead
        title="Engineering Careers at Namo Labs"
        description="Join Namo Labs — open engineering roles in blockchain, applied cryptography, AI/ML, and quantum computing. We hire for genuine depth, not credentials."
        canonicalPath="/careers"
      />
      {/* Hero */}
      <section ref={heroRef} className="bg-surface-dark section-gap border-b-2 border-neutral-700">
        <div className="container-page">
          <SectionLabel className="text-neutral-500">Careers</SectionLabel>
          <h1
            ref={headingRef}
            className="font-heading font-extrabold text-canvas overflow-hidden"
            style={{
              fontSize: 'clamp(42px, 7vw, 120px)',
              lineHeight: '0.92',
              letterSpacing: '-0.04em',
              maxWidth: '16ch',
            }}
          >
            Build the Future of Deep-Tech Infrastructure.
          </h1>
          <p className="font-body text-neutral-300 mt-6 sm:mt-8 max-w-xl" style={{ fontSize: 'clamp(16px, 2vw, 18px)', lineHeight: '1.6' }}>
            We hire engineers and researchers who want to work at the frontier — people who care about getting it right, not just shipping fast.
          </p>
        </div>
      </section>

      {/* Open Roles */}
      <section className="bg-surface-ground section-gap border-b-2 border-neutral-300/40 min-h-[60vh]">
        <div className="container-page">
          <SectionLabel>Open Roles</SectionLabel>
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10 md:mb-14">
            <h2
              className="font-heading font-extrabold text-ink m-0"
              style={{ fontSize: 'clamp(28px, 4vw, 60px)', lineHeight: '0.95', letterSpacing: '-0.03em' }}
            >
              {filteredRoles.length} Position{filteredRoles.length !== 1 ? 's' : ''} Open
            </h2>

            {/* Segmented Control */}
            <div className="flex p-1.5 border-2 border-ink bg-surface-card shadow-[4px_4px_0_0_#1A1A1A]">
              {(['full-time', 'internship'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative px-6 py-2.5 font-mono text-[11px] font-bold tracking-widest uppercase transition-colors z-10 focus:outline-none ${
                    activeTab === tab ? 'text-canvas' : 'text-neutral-500 hover:text-ink'
                  }`}
                >
                  {activeTab === tab && (
                    <motion.div
                      layoutId="activeTabIndicator"
                      className="absolute inset-0 bg-ink z-[-1]"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  {tab === 'full-time' ? 'Full-Time Roles' : 'Internships'}
                </button>
              ))}
            </div>
          </div>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="space-y-8 md:space-y-12"
              >
                {filteredRoles.length === 0 ? (
                  <div className="border-4 border-dashed border-ink p-16 text-center bg-surface-card">
                    <p className="font-mono font-bold text-ink text-[12px] uppercase tracking-widest">No Openings Currently</p>
                    <p className="font-mono text-neutral-500 text-[10px] uppercase tracking-widest mt-2">
                      Check back later or submit an open application.
                    </p>
                  </div>
                ) : (
                  DEPT_ORDER.filter((dept) => rolesByDepartment[dept]).map((dept) => (
                    <div key={dept} className="border-4 border-ink shadow-[4px_4px_0_0_#1A1A1A] md:shadow-[8px_8px_0_0_#1A1A1A] bg-canvas flex flex-col md:flex-row overflow-hidden group/dept">
                      
                      {/* Left: Department Name */}
                      <div className="md:w-1/3 lg:w-1/4 p-5 md:p-8 md:border-r-4 border-b-4 md:border-b-0 border-ink bg-surface-card relative overflow-hidden">
                        <h3 className="font-heading font-extrabold text-ink transition-colors relative z-10" style={{ fontSize: 'clamp(20px, 3vw, 36px)', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
                          {dept}
                        </h3>
                        {/* Decorative background element */}
                        <div className="absolute -bottom-10 -left-10 w-32 h-32 border-[16px] border-lime/20 rounded-full group-hover/dept:scale-150 transition-transform duration-700 ease-out" />
                      </div>

                      {/* Right: Roles List */}
                      <div className="md:w-2/3 lg:w-3/4 flex flex-col">
                        {rolesByDepartment[dept].map((role, i, arr) => (
                          <Link
                            key={role.slug}
                            to={`/careers/${role.slug}`}
                            className={`role-item group flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 md:p-8 hover:bg-surface-dark transition-all duration-300 ease-out ${
                              i < arr.length - 1 ? 'border-b-4 border-ink' : ''
                            }`}
                          >
                            <div className="flex-1 min-w-0 sm:pr-6 md:pr-8">
                              <h4
                                className="font-heading font-extrabold text-ink group-hover:text-canvas transition-colors duration-300"
                                style={{ fontSize: 'clamp(18px, 2vw, 28px)', letterSpacing: '-0.02em' }}
                              >
                                {role.title}
                              </h4>
                              <div className="flex flex-wrap items-center gap-2 mt-3 md:mt-4">
                                {[role.type, role.mode, role.location].map((tag) => (
                                  <span
                                    key={tag}
                                    className="font-mono text-[9px] md:text-[11px] tracking-[0.06em] uppercase px-2.5 py-1 border-2 border-ink group-hover:border-neutral-600 bg-surface-raised group-hover:bg-neutral-800 text-neutral-700 group-hover:text-neutral-300 transition-colors"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="mt-4 sm:mt-0 shrink-0 flex items-center justify-center w-11 h-11 sm:w-14 sm:h-14 border-4 border-ink group-hover:border-lime group-hover:bg-lime transition-all duration-300 bg-canvas sm:md:-translate-x-2 group-hover:translate-x-0 shadow-[4px_4px_0_0_#1A1A1A] group-hover:shadow-[0_0_0_0_#1A1A1A]">
                              <span className="text-ink text-xl sm:text-2xl font-bold transition-transform duration-300 group-hover:-rotate-45 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                                →
                              </span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Why Join */}
      <section className="bg-surface-ground section-gap border-b-2 border-neutral-300/40 overflow-hidden">
        <div className="container-page">
          <SectionLabel>Why Join Namo Labs</SectionLabel>
          <div className="mt-10 flex flex-col gap-5 md:gap-6">
            {WHY_JOIN.map((item, i) => (
              <div
                key={item.label}
                className="why-join-card relative p-5 md:p-8 border-2 border-ink bg-canvas transition-all duration-300 ease-out hover:-translate-y-1 hover:-translate-x-1 shadow-[4px_4px_0_0_#1A1A1A] hover:shadow-[8px_8px_0_0_#8FD400] group flex flex-col gap-3 md:gap-8 items-start z-10 overflow-hidden"
              >
                {/* Huge Number */}
                <span
                  className="absolute -top-4 -right-2 font-heading font-extrabold text-[72px] md:text-[120px] text-neutral-200 group-hover:text-lime transition-colors pointer-events-none select-none z-0 tracking-tighter mix-blend-multiply"
                  style={{ lineHeight: 0.75 }}
                >
                  0{i + 1}
                </span>

                <div className="relative z-10 max-w-2xl">
                  <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
                    <span className="w-6 md:w-8 h-1.5 bg-ink group-hover:bg-lime transition-colors duration-300 shrink-0" />
                    <h3
                      className="font-heading font-extrabold text-ink transition-colors"
                      style={{ fontSize: 'clamp(18px, 3vw, 32px)', letterSpacing: '-0.02em' }}
                    >
                      {item.label}
                    </h3>
                  </div>
                  <p className="font-body text-neutral-600 group-hover:text-neutral-800 text-sm md:text-lg leading-relaxed transition-colors pl-9 md:pl-12">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture statement */}
      <section className="bg-surface-dark section-gap">
        <div className="container-page max-w-3xl">
          <p
            className="font-heading font-extrabold text-canvas border-l-4 border-lime pl-6 md:pl-8"
            style={{ fontSize: 'clamp(18px, 3vw, 36px)', lineHeight: '1.2', letterSpacing: '-0.025em' }}
          >
            "We're not building a lifestyle company. We're building critical infrastructure for the post-quantum, AI-augmented future. If that sounds serious to you — you're our kind of engineer."
          </p>
          <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-neutral-500 mt-5 md:mt-6 pl-6 md:pl-8">
            — Namo Labs, Engineering Philosophy
          </p>
        </div>
      </section>
    </div>
  )
}
