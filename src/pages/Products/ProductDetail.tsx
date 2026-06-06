import { useParams, Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion'
import { Activity, ArrowLeft, ArrowRight, Bot, Brain, CheckCircle2, Cpu, Database, FileJson, Layers, Network, Radar, Search, ShieldCheck, Sparkles } from 'lucide-react'
import { PRODUCTS } from '../../data/products'
import { Button } from '../../components/ui/Button'
import SEOHead from '../../components/shared/SEOHead'
import type { ProductStatus } from '../../data/products'

/* ─── tokens ─── */
const S = {
  lime: 'var(--color-lime)', limeDark: 'var(--color-lime-dark)', limeLight: '#A3E635',
  limePale: 'var(--surface-ground)', limeFade: 'rgba(143, 212, 0, 0.12)',
  amber: 'var(--color-warning)', amberPale: '#FFFBEB',
  blue: 'var(--accent-aqua)', violet: 'var(--accent-violet)', rose: 'var(--accent-pink)',
  gray400: 'var(--neutral-300)',
  bg: 'var(--color-canvas)', bgSubtle: 'var(--surface-raised)', surface: 'var(--surface-card)',
  border: 'var(--neutral-300)', borderSub: '#F2F2F2',
  text: 'var(--color-ink)', textSub: 'var(--neutral-700)', textMuted: 'var(--neutral-500)', textFaint: 'var(--neutral-300)',
  r12: 12, r16: 16, r20: 20, r24: 24,
  black: 'var(--color-ink)',
} as const

const sp = { stiffness: 320, damping: 22 } as const
const ease = [0.22, 1, 0.36, 1] as const
const up = { hidden: { opacity: 0, y: 16 }, show: (d = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.52, delay: d, ease } }) }

/* ─── status pill ─── */
function StatusPill({ status }: { status: ProductStatus }) {
  const m: Record<ProductStatus, { label: string; bg: string; fg: string; dot: string }> = {
    live:             { label: 'Live',           bg: 'rgba(143,212,0,0.1)',  fg: S.lime,   dot: S.lime },
    'in-development': { label: 'In Development', bg: 'rgba(245,158,11,0.1)', fg: S.amber,  dot: S.amber },
    'coming-soon':    { label: 'Coming Soon',    bg: 'rgba(0,0,0,0.04)',     fg: S.gray400, dot: S.gray400 },
  }
  const c = m[status]
  return (
    <span className="inline-flex items-center gap-1.5 font-mono font-semibold uppercase"
      style={{ fontSize: 10, letterSpacing: '0.07em', padding: '4px 10px', borderRadius: 8,
        background: c.bg, color: c.fg, border: `1px solid ${c.dot}55`, whiteSpace: 'nowrap' }}>
      <span className="rounded-full flex-shrink-0" style={{ width: 6, height: 6, background: c.dot }} />
      {c.label}
    </span>
  )
}

/* ─── eyebrow ─── */
function Eye({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 mb-4">
      <span className="flex-shrink-0 rounded-full" style={{ width: 6, height: 6, background: S.lime }} />
      <span className="font-mono font-semibold uppercase" style={{ fontSize: 11, letterSpacing: '0.18em', color: '#8FD400'Dark }}>{children}</span>
    </div>
  )
}

/* ─── h2 ─── */
function H2({ children, d = 0 }: { children: React.ReactNode; d?: number }) {
  return (
    <motion.h2 variants={up} initial="hidden" whileInView="show" custom={d} viewport={{ once: true }}
      className="font-heading font-extrabold"
      style={{ fontSize: 'clamp(24px,3.2vw,40px)', letterSpacing: '-0.03em', lineHeight: 1.1, color: S.text }}>
      {children}
    </motion.h2>
  )
}

/* ─── scroll bar ─── */
function ReadingProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 })
  return <motion.div className="fixed top-0 left-0 right-0 z-[60] origin-left"
    style={{ height: 2, scaleX, background: `linear-gradient(90deg,${S.lime},${S.limeDark})` }} />
}

/* ─── magnetic btn ─── */
function Btn({ to, children, variant = 'primary' }: { to: string; children: React.ReactNode; variant?: 'primary' | 'ghost' }) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0); const my = useMotionValue(0)
  const sx = useSpring(mx, sp); const sy = useSpring(my, sp)
  const p = variant === 'primary'
  return (
    <motion.div ref={ref} style={{ x: sx, y: sy }}
      onMouseMove={e => { const r = ref.current!.getBoundingClientRect(); mx.set((e.clientX - r.left - r.width / 2) * 0.2); my.set((e.clientY - r.top - r.height / 2) * 0.2) }}
      onMouseLeave={() => { mx.set(0); my.set(0) }}>
      <Link to={to} className="group relative inline-flex items-center gap-2 overflow-hidden font-mono font-semibold uppercase"
        style={{ padding: '11px 24px', borderRadius: S.r12, fontSize: 11, letterSpacing: '0.1em',
          background: p ? `linear-gradient(135deg,${S.lime},${S.limeDark})` : 'rgba(255,255,255,0.8)',
          backdropFilter: 'blur(12px)', color: p ? S.black : S.textSub,
          border: `1px solid ${p ? 'transparent' : 'rgba(0,0,0,0.08)'}`,
          boxShadow: p ? '0 4px 14px rgba(143,212,0,0.28)' : '0 1px 3px rgba(0,0,0,0.06)',
          transition: 'all 0.2s ease' }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)' }}
        onMouseLeave={e => { e.currentTarget.style.transform = '' }}>
        <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full opacity-0 group-hover:opacity-100 duration-700 transition-all ease-out"
          style={{ background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.28),transparent)' }} />
        <span className="relative z-10">{children}</span>
        <motion.span className="relative z-10" animate={{ x: [0, 3, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>→</motion.span>
      </Link>
    </motion.div>
  )
}

/* ─── stat box ─── */
function StatBox({ value, label }: { value: string; label: string }) {
  return (
    <div style={{ background: S.surface, border: `1.5px solid ${S.border}`, borderRadius: S.r16, padding: '20px 24px' }}>
      <div className="font-heading font-extrabold" style={{ fontSize: 'clamp(20px,2.8vw,30px)', letterSpacing: '-0.03em', lineHeight: 1, color: S.text }}>{value}</div>
      <div className="font-mono uppercase" style={{ fontSize: 10, letterSpacing: '0.14em', color: S.textFaint, marginTop: 6 }}>{label}</div>
    </div>
  )
}
void StatBox

/* ─── card ─── */
function Card({ children, className = '', style = {}, delay = 0, accent = false, dark = false }: {
  children: React.ReactNode; className?: string; style?: React.CSSProperties; delay?: number; accent?: boolean; dark?: boolean
}) {
  const [h, setH] = useState(false)
  const [mp, setMp] = useState({ x: 0, y: 0 })
  const ref = useRef<HTMLDivElement>(null)
  return (
    <motion.div ref={ref} className={`relative overflow-hidden ${className}`}
      variants={up} initial="hidden" whileInView="show" custom={delay} viewport={{ once: true, margin: '-16px' }}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      onMouseMove={e => { const r = ref.current?.getBoundingClientRect(); if (r) setMp({ x: e.clientX - r.left, y: e.clientY - r.top }) }}
      style={{
        borderRadius: S.r20, background: dark ? S.text : S.surface,
        border: `1px solid ${h ? (dark ? 'rgba(143,212,0,0.4)' : S.lime) : (dark ? 'rgba(255,255,255,0.08)' : S.border)}`,
        boxShadow: h ? `0 0 0 3px ${dark ? 'rgba(143,212,0,0.07)' : S.limeFade}, 0 20px 48px rgba(0,0,0,${dark ? '0.3' : '0.08'})` : `0 1px 3px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,${dark ? '0.18' : '0.04'})`,
        transition: 'border-color 0.22s ease, box-shadow 0.22s ease', ...style,
      }}>
      {h && <div className="absolute pointer-events-none z-[1]" style={{ width: 240, height: 240, left: mp.x - 120, top: mp.y - 120, borderRadius: '50%', background: 'radial-gradient(circle,rgba(143,212,0,0.05) 0%,transparent 70%)' }} />}
      {accent && <div className="absolute top-0 left-0 right-0 z-[3]" style={{ height: 3, borderRadius: `${S.r20}px ${S.r20}px 0 0`, background: `linear-gradient(90deg,${S.lime},${S.limeDark})` }} />}
      <div className="relative z-[2]">{children}</div>
    </motion.div>
  )
}

/* ─── capability item ─── */
function CapItem({ text, i }: { text: string; i: number }) {
  const [h, setH] = useState(false)
  return (
    <motion.li variants={up} initial="hidden" whileInView="show" custom={i * 0.04} viewport={{ once: true }}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      className="flex items-start gap-3 py-3 select-none cursor-default"
      style={{ borderBottom: `1px solid ${S.border}` }}>
      <span className="flex-shrink-0 font-mono font-medium" style={{ width: 20, fontSize: 10, letterSpacing: '0.1em', color: h ? S.lime : S.textFaint, marginTop: 2, transition: 'color 0.15s' }}>{String(i + 1).padStart(2, '0')}</span>
      <span className="flex-shrink-0 rounded-full" style={{ width: 6, height: 6, marginTop: 5, background: h ? S.lime : 'rgba(143,212,0,0.35)', boxShadow: h ? `0 0 5px ${S.lime}` : 'none', transition: 'background 0.15s,box-shadow 0.15s' }} />
      <span className="flex-1 font-body leading-relaxed" style={{ fontSize: 14, color: h ? S.textSub : S.textMuted, transition: 'color 0.15s' }}>{text}</span>
      <span style={{ fontSize: 12, color: '#8FD400', opacity: h ? 1 : 0, transform: h ? 'none' : 'translateX(-6px)', transition: 'opacity 0.15s,transform 0.15s', flexShrink: 0, marginTop: 2 }}>↗</span>
    </motion.li>
  )
}

/* ─── tech tag ─── */
function Tag({ label, i }: { label: string; i: number }) {
  const [h, setH] = useState(false)
  return (
    <motion.span variants={up} initial="hidden" whileInView="show" custom={i * 0.04} viewport={{ once: true }}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      className="inline-flex items-center gap-1.5 font-mono uppercase cursor-default select-none"
      style={{ fontSize: 11, letterSpacing: '0.07em', padding: '8px 14px', borderRadius: 10,
        background: h ? 'rgba(143,212,0,0.12)' : S.bgSubtle,
        border: `1px solid ${h ? 'rgba(143,212,0,0.4)' : S.border}`,
        color: h ? '#365314' : S.textMuted, transition: 'all 0.2s ease' }}>
      <span className="rounded-full flex-shrink-0" style={{ width: 5, height: 5, background: h ? S.lime : '#9CA3AF', transition: 'background 0.18s' }} />
      {label}
    </motion.span>
  )
}

/* ─── ML module card ─── */
function MLCard({ idx, title, file, description, color }: { idx: string; title: string; file: string; description: string; color: string }) {
  const [h, setH] = useState(false)
  return (
    <motion.div variants={up} initial="hidden" whileInView="show" custom={Number(idx) * 0.045} viewport={{ once: true }}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ borderRadius: S.r16, background: S.surface, padding: '24px 24px 24px 28px', position: 'relative', overflow: 'hidden',
        border: `1px solid ${h ? color + '44' : S.border}`,
        boxShadow: h ? `0 0 0 2px ${color}11, 0 12px 32px rgba(0,0,0,0.06)` : '0 1px 3px rgba(0,0,0,0.04)',
        transform: h ? 'translateY(-2px)' : 'none', transition: 'border-color 0.2s,box-shadow 0.2s,transform 0.2s' }}>
      <div style={{ position: 'absolute', left: 0, top: 14, bottom: 14, width: 3, borderRadius: 2, background: color }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 8 }}>
        <span className="font-mono font-bold uppercase" style={{ fontSize: 10, letterSpacing: '0.15em', color }}>{idx}</span>
        <span className="font-mono" style={{ fontSize: 9.5, color: S.textFaint, background: S.bgSubtle, border: `1.5px solid ${S.border}`, padding: '2px 8px', borderRadius: 6, whiteSpace: 'nowrap' }}>{file}</span>
      </div>
      <h3 className="font-body font-semibold" style={{ fontSize: 13.5, color: S.text, marginBottom: 6, letterSpacing: '-0.01em' }}>{title}</h3>
      <p className="font-body leading-relaxed" style={{ fontSize: 12.5, color: S.textMuted }}>{description}</p>
    </motion.div>
  )
}

/* ─── backend card ─── */
function BackendCard({ title, file, description, i }: { title: string; file: string; description: string; i: number }) {
  const [h, setH] = useState(false)
  return (
    <motion.div variants={up} initial="hidden" whileInView="show" custom={i * 0.07} viewport={{ once: true }}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ borderRadius: S.r16, background: S.surface, padding: '28px',
        border: `1px solid ${h ? S.lime : S.border}`,
        boxShadow: h ? `0 0 0 2px rgba(143,212,0,0.1), 0 12px 32px rgba(0,0,0,0.06)` : '0 1px 3px rgba(0,0,0,0.04)',
        transform: h ? 'translateY(-2px)' : 'none', transition: 'border-color 0.22s,box-shadow 0.22s,transform 0.22s' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 10 }}>
        <h3 className="font-body font-semibold" style={{ fontSize: 14.5, color: S.text, letterSpacing: '-0.01em' }}>{title}</h3>
        <span className="font-mono" style={{ fontSize: 9.5, color: S.textFaint, background: S.bgSubtle, border: `1.5px solid ${S.border}`, padding: '3px 10px', borderRadius: 6, whiteSpace: 'nowrap', flexShrink: 0 }}>{file}</span>
      </div>
      <p className="font-body leading-relaxed" style={{ fontSize: 13, color: S.textMuted }}>{description}</p>
    </motion.div>
  )
}

/* ─── workflow step ─── */
function WorkflowStep({ n, title, desc, last }: { n: number; title: string; desc: string; last?: boolean }) {
  return (
    <motion.div variants={up} initial="hidden" whileInView="show" custom={n * 0.07} viewport={{ once: true }} style={{ display: 'flex', gap: 16 }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: S.limeFade, border: `1.5px solid rgba(143,212,0,0.5)`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, color: '#365314' }}>{n}</div>
        {!last && <div style={{ flex: 1, width: 1, marginTop: 8, background: S.border, minHeight: 28 }} />}
      </div>
      <div style={{ paddingBottom: last ? 0 : 28 }}>
        <p className="font-body font-semibold" style={{ fontSize: 14, color: S.text, marginBottom: 4 }}>{title}</p>
        <p className="font-body leading-relaxed" style={{ fontSize: 13, color: S.textMuted }}>{desc}</p>
      </div>
    </motion.div>
  )
}

/* ─── sticky product nav ─── */

function ProductNav({ shortName }: { shortName: string }) {
  const [active, setActive] = useState('overview')

  const NAV_ITEMS = [
    { id: 'overview',     label: 'Overview' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'ml-engine',    label: 'ML Engine' },
    { id: 'backend',      label: 'Backend' },
    { id: 'workflow',     label: 'How It Works' },
    { id: 'tech-stack',   label: 'Tech Stack' },
  ]

  useEffect(() => {
    const onScroll = () => {
      for (const item of [...NAV_ITEMS].reverse()) {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= 120) { setActive(item.id); break }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 88, behavior: 'smooth' })
  }

  return (
    <div
      style={{ position: 'fixed', top: 24, left: 0, right: 0, zIndex: 49, display: 'flex', justifyContent: 'center', padding: '8px 16px', pointerEvents: 'none' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 1, maxWidth: 'min(940px, calc(100vw - 32px))', overflowX: 'auto', padding: '4px', borderRadius: 100, background: 'rgba(255,255,255,0.86)', backdropFilter: 'blur(22px) saturate(150%)', border: '1.5px solid var(--neutral-300)', boxShadow: '0 18px 60px rgba(10,10,10,0.10)', flexWrap: 'nowrap', pointerEvents: 'auto' }}>

        {/* Logo chip */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '5px 12px 5px 7px', marginRight: 3, borderRight: '1px solid rgba(10,10,10,0.08)', flexShrink: 0 }}>
          <div style={{ width: 22, height: 22, borderRadius: 7, background: `linear-gradient(135deg,${S.lime},${S.limeDark})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 24px rgba(143,212,0,0.26)' }}>
            <span style={{ fontSize: 10, fontWeight: 900, color: S.black, fontFamily: 'var(--font-mono)' }}>{shortName[0]}</span>
          </div>
          <span className="font-mono font-bold uppercase" style={{ fontSize: 10, letterSpacing: '0.1em', color: S.textSub }}>{shortName}</span>
        </div>

        {/* Links */}
        {NAV_ITEMS.map(({ id, label }) => (
          <button key={id} onClick={() => scrollTo(id)}
            style={{ position: 'relative', padding: '7px 12px', borderRadius: 100, border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: 12.5, fontWeight: active === id ? 700 : 500, letterSpacing: 0, color: active === id ? 'var(--color-ink)' : 'rgba(10,10,10,0.48)', background: 'transparent', transition: 'color 0.15s', whiteSpace: 'nowrap' }}
            onMouseEnter={e => { if (active !== id) e.currentTarget.style.color = 'rgba(10,10,10,0.78)' }}
            onMouseLeave={e => { if (active !== id) e.currentTarget.style.color = 'rgba(10,10,10,0.48)' }}>
            {active === id && (
              <motion.span layoutId="nav-pill" style={{ position: 'absolute', inset: 0, borderRadius: 100, background: S.limeFade, zIndex: -1, boxShadow: 'inset 0 0 0 1px rgba(143,212,0,0.26)' }}
                transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }} />
            )}
            {label}
          </button>
        ))}

        {/* CTA */}
        <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 17px', borderRadius: 100, marginLeft: 4, background: `linear-gradient(135deg,${S.lime},${S.limeDark})`, color: 'var(--color-ink)', fontFamily: 'var(--font-body)', fontSize: 12.5, fontWeight: 800, textDecoration: 'none', whiteSpace: 'nowrap', transition: 'all 0.18s ease', boxShadow: '0 10px 28px rgba(143,212,0,0.28)' }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(143,212,0,0.45)' }}
          onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 2px 8px rgba(143,212,0,0.3)' }}>
          Get Access <span style={{ fontSize: 11 }}>→</span>
        </Link>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════
   PAGE
═══════════════════════════════════════ */
export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>()
  const product = PRODUCTS.find(p => p.slug === slug)
  const h1Ref = useRef<HTMLHeadingElement>(null)
  const { scrollY } = useScroll()
  const bgY = useTransform(scrollY, [0, 600], [0, 50])

  useEffect(() => {
    if (product?.status === 'live' && product.externalUrl) window.location.replace(product.externalUrl)
  }, [product])

  useGSAP(() => {
    if (!h1Ref.current) return
    gsap.set(h1Ref.current, { opacity: 0 })
    document.fonts.ready.then(() => {
      gsap.set(h1Ref.current, { opacity: 1 })
      const s = new SplitText(h1Ref.current, { type: 'chars' })
      gsap.fromTo(s.chars, { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.014, ease: 'power4.out', onComplete: () => s.revert() })
    })
  }, { dependencies: [slug] })

  if (product?.status === 'live' && product.externalUrl) return null
  if (!product || product.status === 'coming-soon') {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: S.bg }}>
        <div style={{ textAlign: 'center' }}>
          <p className="font-mono uppercase" style={{ fontSize: 11, letterSpacing: '0.14em', color: S.textFaint, marginBottom: 16 }}>Not Available</p>
          <h1 className="font-heading font-extrabold" style={{ fontSize: 'clamp(28px,5vw,56px)', letterSpacing: '-0.04em', color: S.text, marginBottom: 32 }}>Product not found</h1>
          <Button href="/products" variant="ghost-light">← Back to Products</Button>
        </div>
      </div>
    )
  }

  const schema = {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication',
    '@id': `https://www.namolabs.in/products/${product.slug}/#product`,
    name: product.name, alternateName: product.shortName, description: product.description,
    applicationCategory: 'BusinessApplication', operatingSystem: 'Web, Cross-platform',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', description: 'Contact for enterprise pricing', availability: product.status === 'in-development' ? 'https://schema.org/PreOrder' : 'https://schema.org/InStock' },
    url: `https://www.namolabs.in/products/${product.slug}`,
    ...(product.externalUrl && { sameAs: product.externalUrl }),
    author: { '@type': 'Organization', '@id': 'https://www.namolabs.in/#organization', name: 'Namo Labs', url: 'https://www.namolabs.in' },
    ...(product.techStack && { programmingLanguage: product.techStack.join(', ') }),
  }

  const isDafs = product.slug === 'dafs'
  const pad = 'clamp(72px,9vw,120px)'

  const mlModules = [
    { idx: '01', title: 'Synthetic Dataset Generator', file: 'dataset_generator.py', color: '#00BAE2', description: 'Synthesizes realistic transaction graphs injecting fan-out dispersion, coin mixer patterns, and background traffic into real node data.' },
    { idx: '02', title: 'Feature Engineering', file: 'feature_engineering.py', color: '#9D95FF', description: 'Computes PageRank, degree centrality, clustering coefficients, and Shannon entropy mixer heuristic (uniform amounts = lower entropy = mixer signal).' },
    { idx: '03', title: 'Graph Builder', file: 'graph_builder.py', color: '#8FD400', description: 'Bridges CSV transactions to PyTorch Geometric tensors: edge_index, feature matrix x, and label tensor y with a reverse address mapping.' },
    { idx: '04', title: 'FraudGNN Model', file: 'gnn_model.py', color: '#7C3AED', description: '3-layer GraphSAGE for inductive learning on dynamic blockchain graphs. Outputs a 0–1 structural anomaly score via sigmoid + BCELoss + AUC-ROC.' },
    { idx: '05', title: 'Pattern Rule Engine', file: 'pattern_rules.py', color: '#FF8709', description: 'Deterministic detection of fan-out dispersion, fan-in aggregation, cycle detection (wash trading / layering), and identical-amount mixer behavior.' },
    { idx: '06', title: 'Temporal Anomaly Detector', file: 'temporal_model.py', color: '#FF6BDF', description: 'Isolation Forest on tx velocity and avg_amount. Flags dormant wallets with sudden large-volume transfers — a classic pre-laundering signature.' },
    { idx: '07', title: 'Inference Pipeline', file: 'inference.py', color: '#0891B2', description: 'Extracts k=2 hop subgraphs, fuses rule engine + Isolation Forest + GNN, aggregates explainability reasons, returns a JSON risk report.' },
    { idx: '08', title: 'AI Investigator Copilot', file: 'llm_agent.py', color: '#DB2777', description: 'Ollama llama3 autonomous agent with expand_wallet, get_risk_score, get_entity_info tools. Auto-renders illicit pathways onto the canvas.' },
  ]

  const backendModules = [
    { title: 'Investigation Engine', file: 'investigationEngine.js', description: 'Spiders Alchemy 1–2 hops with heuristic trimming (Top-5). Cross-references exchanges, mixers, darknet clusters. Computes anonymity_score and transactionPaths.' },
    { title: 'Intelligence Service', file: 'intelligenceService.js', description: 'Integrates NewsData.io for global threat feeds. Auto-categorizes articles (exploit, scam, incident), determines severity and affected chains.' },
    { title: 'Monitor Worker', file: 'monitorWorker.js', description: 'Background polling of monitored addresses via dispatchService. Triggers webhook and email alerts when risk thresholds are breached.' },
  ]

  const workflow = [
    { title: 'Initiation', desc: 'Investigator inputs a suspicious wallet address via Dashboard → New Case.' },
    { title: 'Backend Orchestration', desc: 'Node.js server triggers the investigation engine to spider Alchemy, pulling 1–2 hops of real on-chain transactions.' },
    { title: 'Graph Construction', desc: 'Backend applies deterministic heuristics, tags nodes (exchange, mixer, suspect, hub), and builds the initial JSON graph.' },
    { title: 'ML Inference', desc: 'Concurrently, inference.py constructs a PyG subgraph, runs rule detection + Isolation Forest + GNN, returns a fused risk report.' },
    { title: 'AI Copilot', desc: 'Investigator asks the AICopilotPanel to expand the most suspicious node. LLM reasons, calls expand_wallet, auto-renders new pathways.' },
    { title: 'Evidence Preservation', desc: 'Canvas state is written to public/evidence/ as immutable JSON snapshots for compliance record keeping.' },
  ]

  const buildPhases = [
    { phase: 'Architecture', done: true },
    { phase: 'Core Engine',  done: true },
    { phase: 'API Layer',    done: true },
  ]

  const heroStats = [
    { v: '3+', l: 'Chains', icon: Network, tone: 'var(--accent-aqua)' },
    { v: '8', l: 'ML Modules', icon: Brain, tone: S.lime },
    { v: String(product.techStack?.length ?? 0), l: 'Technologies', icon: Cpu, tone: 'var(--accent-violet)' },
  ]

  const glanceItems = [
    { icon: Network, label: 'Chains', value: 'Bitcoin, Ethereum, Solana', tone: 'var(--accent-aqua)' },
    { icon: Brain, label: 'ML Engine', value: 'GNN + IsoForest + LLM Copilot', tone: S.lime },
    { icon: Cpu, label: 'Stack Size', value: `${product.techStack?.length ?? 0} technologies`, tone: 'var(--accent-violet)' },
    { icon: Radar, label: 'Detection', value: 'Structural, temporal, rules', tone: 'var(--accent-orange)' },
    { icon: FileJson, label: 'Output', value: 'JSON risk report + evidence', tone: '#3B82F6' },
    { icon: Bot, label: 'AI Model', value: 'Ollama llama3 autonomous', tone: 'var(--accent-pink)' },
  ]

  const intelligenceFlow = [
    { label: 'Wallet Input', icon: Search, tone: 'var(--accent-aqua)' },
    { label: 'Graph Spider', icon: Network, tone: 'var(--accent-violet)' },
    { label: 'Risk Fusion', icon: Brain, tone: S.lime },
    { label: 'Evidence', icon: FileJson, tone: 'var(--accent-orange)' },
  ]

  return (
    <div style={{ background: S.bg, color: S.text, overflowX: 'hidden' }}>
      <ReadingProgress />
      {isDafs && <ProductNav shortName={product.shortName} />}

      <SEOHead
        title={`${product.name} (${product.shortName}) — ${product.domain} | Namo Labs`}
        description={`${product.tagline} ${product.description.slice(0, 120)}...`}
        canonicalPath={`/products/${product.slug}`}
        structuredData={schema}
        keywords={`${product.shortName}, ${product.name.toLowerCase()}, ${product.domain.toLowerCase()}, Namo Labs`}
        breadcrumbs={[{ name: 'Products', path: '/products' }, { name: product.shortName, path: `/products/${product.slug}` }]}
      />

      {/* Hero */}
      <section id="dafs-hero" style={{ position: 'relative', overflow: 'hidden', minHeight: 'calc(100vh - 8px)', paddingTop: 'clamp(112px,9vw,138px)', paddingBottom: 'clamp(44px,5vw,72px)', background: 'var(--color-canvas)' }}>
        <motion.div className="absolute inset-0 pointer-events-none" style={{ y: bgY, zIndex: 0 }}>
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(10,10,10,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(10,10,10,0.04) 1px,transparent 1px)', backgroundSize: '54px 54px', maskImage: 'linear-gradient(to bottom,black,transparent 82%)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg,rgba(143,212,0,0.20),transparent 30%),linear-gradient(225deg,rgba(0,186,226,0.13),transparent 36%),linear-gradient(0deg,rgba(157,149,255,0.10),transparent 48%)' }} />
          <div style={{ position: 'absolute', left: '8%', top: '18%', width: 280, height: 1, background: 'linear-gradient(90deg,transparent,rgba(143,212,0,0.55),transparent)', transform: 'rotate(-18deg)' }} />
          <div style={{ position: 'absolute', right: '10%', bottom: '18%', width: 360, height: 1, background: 'linear-gradient(90deg,transparent,rgba(0,186,226,0.45),transparent)', transform: 'rotate(15deg)' }} />
        </motion.div>
        <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none', background: 'linear-gradient(to bottom,rgba(247,248,246,0.18),var(--color-canvas) 92%)' }} />

        <div className="container-page" style={{ position: 'relative', zIndex: 5 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,0.94fr) minmax(390px,0.76fr)', gap: 'clamp(28px,4.5vw,64px)', alignItems: 'center' }} className="max-lg:!grid-cols-1">
            <div>
              <motion.div variants={up} initial="hidden" animate="show" style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 22 }}>
                <Link to="/products" className="font-mono uppercase" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 10, letterSpacing: '0.12em', color: S.textMuted, textDecoration: 'none', transition: 'color 0.18s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = S.text)} onMouseLeave={e => (e.currentTarget.style.color = S.textMuted)}>
                  <ArrowLeft size={13} /> Products
                </Link>
                <StatusPill status={product.status} />
              </motion.div>

              <motion.div variants={up} initial="hidden" animate="show" custom={0.06}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 18, padding: '8px 14px', borderRadius: 100, background: 'rgba(255,255,255,0.84)', border: '1.5px solid var(--neutral-300)', boxShadow: '0 14px 50px rgba(10,10,10,0.08)', backdropFilter: 'blur(18px)' }}>
                <Sparkles size={14} color={S.lime} />
                <span className="font-mono font-semibold uppercase" style={{ fontSize: 10, letterSpacing: '0.16em', color: S.textMuted }}>{product.domain}</span>
              </motion.div>

              <div style={{ overflow: 'hidden', marginBottom: 18 }}>
                <h1 ref={h1Ref} className="font-heading font-extrabold"
                  style={{ fontSize: 'clamp(44px,6.1vw,82px)', lineHeight: 0.97, letterSpacing: 0, color: S.text, maxWidth: 790 }}>
                  {product.name}
                </h1>
              </div>

              <motion.p variants={up} initial="hidden" animate="show" custom={0.44}
                style={{ fontSize: 'clamp(15px,1.28vw,18px)', lineHeight: 1.68, color: S.textMuted, maxWidth: '54ch', marginBottom: 26 }}>
                {product.tagline}
              </motion.p>

              <motion.div variants={up} initial="hidden" animate="show" custom={0.56}
                style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 26 }}>
                <Btn to="/contact">Get Early Access</Btn>
                <Link to="#overview" className="group font-mono font-semibold uppercase"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 9, padding: '12px 22px', borderRadius: 14, fontSize: 11, letterSpacing: '0.1em', textDecoration: 'none', color: S.textSub, background: 'rgba(255,255,255,0.84)', border: '1.5px solid var(--neutral-300)', backdropFilter: 'blur(16px)', transition: 'transform 0.18s ease, background 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.background = 'var(--surface-card)'; e.currentTarget.style.borderColor = 'rgba(143,212,0,0.42)'; e.currentTarget.style.boxShadow = '0 12px 34px rgba(10,10,10,0.08)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.background = 'rgba(255,255,255,0.84)'; e.currentTarget.style.borderColor = 'rgba(10,10,10,0.10)'; e.currentTarget.style.boxShadow = '' }}>
                  Explore Product <ArrowRight size={14} />
                </Link>
              </motion.div>

              <motion.div variants={up} initial="hidden" animate="show" custom={0.68} style={{ display: 'grid', gap: 10 }} className="sm:grid-cols-3">
                {heroStats.map(({ v, l, icon: Icon, tone }, idx) => (
                  <motion.div key={l} whileHover={{ y: -4 }} style={{ minHeight: 92, padding: '15px 16px', borderRadius: 16, background: 'rgba(255,255,255,0.82)', border: '1.5px solid var(--neutral-300)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.70),0 18px 46px rgba(10,10,10,0.08)', backdropFilter: 'blur(18px)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                      <Icon size={17} color={tone} />
                    </div>
                    <p className="font-heading font-extrabold" style={{ fontSize: 30, lineHeight: 1, letterSpacing: 0, color: S.text }}>{v}</p>
                    <p className="font-mono uppercase" style={{ fontSize: 9.5, letterSpacing: '0.12em', color: S.textFaint, marginTop: 8 }}>{l}</p>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div variants={up} initial="hidden" animate="show" custom={0.76} className="lg:hidden"
                style={{ marginTop: 18, borderRadius: 22, padding: 14, background: 'rgba(255,255,255,0.86)', border: '1.5px solid var(--neutral-300)', boxShadow: '0 24px 80px rgba(10,10,10,0.10)', backdropFilter: 'blur(18px)' }}>
                <div style={{ borderRadius: 16, overflow: 'hidden', background: 'var(--surface-card)', border: '1.5px solid var(--neutral-300)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', borderBottom: '1px solid rgba(10,10,10,0.08)' }}>
                    <span className="font-mono uppercase" style={{ fontSize: 9, letterSpacing: '0.14em', color: S.textFaint }}>Investigation Graph</span>
                    <Activity size={15} color={S.lime} />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8, padding: 14 }}>
                    {intelligenceFlow.map(({ label, icon: Icon, tone }) => (
                      <div key={label} style={{ minHeight: 84, borderRadius: 13, padding: 10, background: 'var(--color-canvas)', border: '1.5px solid var(--neutral-300)' }}>
                        <Icon size={16} color={tone} />
                        <p className="font-body font-medium" style={{ fontSize: 11.5, lineHeight: 1.25, color: S.textSub, marginTop: 10 }}>{label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div variants={up} initial="hidden" animate="show" custom={0.16} className="max-lg:hidden">
              <div style={{ position: 'relative', minHeight: 470 }}>
                <div style={{ position: 'relative', zIndex: 2, marginLeft: 'auto', width: 'min(100%,540px)', minHeight: 456, borderRadius: 28, padding: 16, background: 'linear-gradient(145deg,rgba(255,255,255,0.98),rgba(245,248,244,0.82))', border: '1.5px solid var(--neutral-300)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.95),0 34px 100px rgba(10,10,10,0.13)', backdropFilter: 'blur(24px)' }}>
                  <div style={{ height: '100%', minHeight: 424, borderRadius: 22, overflow: 'hidden', background: 'var(--surface-card)', border: '1.5px solid var(--neutral-300)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '13px 16px', borderBottom: '1px solid rgba(10,10,10,0.08)', background: 'linear-gradient(180deg,var(--surface-card),var(--surface-raised))' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-pink)' }} />
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-orange)' }} />
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: S.lime }} />
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Activity size={14} color={S.limeDark} />
                        <span className="font-mono uppercase" style={{ fontSize: 9, letterSpacing: '0.14em', color: S.textFaint }}>Live Graph</span>
                      </div>
                    </div>
                    <div style={{ position: 'relative', height: 272, overflow: 'hidden', background: 'radial-gradient(circle at 50% 46%,rgba(143,212,0,0.17),transparent 39%),linear-gradient(180deg,var(--surface-card),var(--surface-raised))' }}>
                      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle,rgba(10,10,10,0.04) 1px,transparent 1px)', backgroundSize: '28px 28px', opacity: 0.7 }} />
                      <svg viewBox="0 0 520 304" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
                        <defs>
                          <linearGradient id="dafsLine" x1="0" y1="0" x2="1" y2="1">
                            <stop stopColor="var(--color-lime)" />
                            <stop offset="1" stopColor="var(--accent-aqua)" />
                          </linearGradient>
                        </defs>
                        {[[260,150,145,82],[260,150,386,88],[260,150,132,220],[260,150,398,222],[145,82,86,144],[386,88,460,142],[132,220,82,258],[398,222,466,252]].map(([x1,y1,x2,y2], i) => (
                          <motion.line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="url(#dafsLine)" strokeWidth="1.4" strokeOpacity="0.42" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, delay: 0.45 + i * 0.08 }} />
                        ))}
                      </svg>
                      {[
                        { x: '50%', y: '49%', s: 70, c: S.lime, label: 'SUS' },
                        { x: '28%', y: '27%', s: 48, c: 'var(--accent-aqua)', label: 'EX' },
                        { x: '74%', y: '29%', s: 46, c: 'var(--accent-violet)', label: 'MX' },
                        { x: '25%', y: '72%', s: 42, c: 'var(--accent-orange)', label: 'TX' },
                        { x: '77%', y: '73%', s: 42, c: 'var(--accent-pink)', label: 'AI' },
                        { x: '16%', y: '47%', s: 28, c: '#3B82F6', label: '' },
                        { x: '88%', y: '47%', s: 28, c: 'var(--color-lime)', label: '' },
                      ].map((n, i) => (
                        <motion.div key={i} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.55 + i * 0.08, type: 'spring', stiffness: 180, damping: 16 }}
                          style={{ position: 'absolute', left: n.x, top: n.y, width: n.s, height: n.s, marginLeft: -n.s / 2, marginTop: -n.s / 2, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: `${n.c}18`, border: `1px solid ${n.c}70`, boxShadow: `0 18px 44px ${n.c}18, inset 0 1px 0 rgba(255,255,255,0.85)` }}>
                          <span className="font-mono font-bold" style={{ fontSize: n.s > 50 ? 12 : 9, color: S.text, letterSpacing: '0.06em' }}>{n.label}</span>
                        </motion.div>
                      ))}
                    </div>
                    <div style={{ padding: 14, display: 'grid', gap: 8, background: 'var(--surface-raised)' }}>
                      {intelligenceFlow.map(({ label, icon: Icon, tone }, i) => (
                        <motion.div key={label} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 + i * 0.09 }}
                          style={{ display: 'grid', gridTemplateColumns: '30px 1fr auto', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 12, background: 'var(--surface-card)', border: '1.5px solid var(--neutral-300)', boxShadow: '0 8px 24px rgba(10,10,10,0.035)' }}>
                          <span style={{ width: 30, height: 30, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', background: `${tone}18`, border: `1px solid ${tone}35` }}><Icon size={14} color={tone} /></span>
                          <span className="font-body font-medium" style={{ fontSize: 12.5, color: S.textSub }}>{label}</span>
                          <CheckCircle2 size={15} color={S.lime} />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Legacy hero */}
      <section id="dafs-hero-legacy" aria-hidden="true" style={{ display: 'none', position: 'relative', overflow: 'hidden', paddingTop: 'clamp(120px,13vw,176px)', paddingBottom: 'clamp(80px,9vw,120px)', background: S.bg }}>
        <motion.div className="absolute inset-0 pointer-events-none" style={{ y: bgY, zIndex: 0 }}>
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle,#D4D4D4 1px,transparent 1px)', backgroundSize: '28px 28px', opacity: 0.5 }} />
          <div style={{ position: 'absolute', width: 800, height: 600, top: -240, right: -200, borderRadius: '40% 60% 60% 40%', background: 'radial-gradient(ellipse,rgba(143,212,0,0.12) 0%,transparent 65%)', filter: 'blur(40px)' }} />
          <div style={{ position: 'absolute', width: 560, height: 560, bottom: -200, left: -140, borderRadius: '50%', background: 'radial-gradient(circle,rgba(99,102,241,0.07) 0%,transparent 60%)', filter: 'blur(32px)' }} />
        </motion.div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 120, zIndex: 2, pointerEvents: 'none', background: `linear-gradient(to bottom,transparent,${S.bg})` }} />

        <div className="container-page" style={{ position: 'relative', zIndex: 5 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 56, alignItems: 'center' }} className="lg:grid-cols-[1fr_400px] xl:gap-[88px]">

            {/* Left */}
            <div>
              <motion.div variants={up} initial="hidden" animate="show" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 36 }}>
                <Link to="/products" className="font-mono uppercase" style={{ fontSize: 10, letterSpacing: '0.12em', color: S.textFaint, textDecoration: 'none', transition: 'color 0.15s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = S.text)} onMouseLeave={e => (e.currentTarget.style.color = S.textFaint)}>
                  ← Products
                </Link>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ opacity: 0.3 }}><path d="M4 2l4 4-4 4" stroke="var(--color-ink)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <StatusPill status={product.status} />
              </motion.div>

              <motion.div variants={up} initial="hidden" animate="show" custom={0.06}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 28, padding: '6px 14px', borderRadius: 100, background: 'rgba(143,212,0,0.1)', border: '1px solid rgba(143,212,0,0.22)' }}>
                <motion.span style={{ width: 6, height: 6, borderRadius: '50%', background: S.lime, flexShrink: 0, display: 'block' }}
                  animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 2, repeat: Infinity }} />
                <span className="font-mono font-semibold uppercase" style={{ fontSize: 10, letterSpacing: '0.16em', color: '#3D6B00' }}>{product.domain}</span>
              </motion.div>

              <div style={{ overflow: 'hidden', marginBottom: 20 }}>
                <h1 className="font-heading font-extrabold"
                  style={{ fontSize: 'clamp(38px,6.5vw,88px)', lineHeight: 0.92, letterSpacing: '-0.04em', color: S.text }}>
                  {product.name}
                </h1>
              </div>

              <motion.p variants={up} initial="hidden" animate="show" custom={0.44}
                style={{ fontSize: 'clamp(16px,1.6vw,18px)', lineHeight: 1.75, color: S.textMuted, maxWidth: '48ch', marginBottom: 40 }}>
                {product.tagline}
              </motion.p>

              <motion.div variants={up} initial="hidden" animate="show" custom={0.56}
                style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 48 }}>
                <Btn to="/contact">Get Early Access</Btn>
                <Btn to="#overview" variant="ghost">Explore Product</Btn>
              </motion.div>

              <motion.div variants={up} initial="hidden" animate="show" custom={0.7}>
                <div style={{ height: 1, background: S.border, marginBottom: 28 }} />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)' }}>
                  {[{ v: '3+', l: 'Chains', icon: '⛓' }, { v: '8', l: 'ML Modules', icon: '🧠' }, { v: String(product.techStack?.length ?? 0), l: 'Technologies', icon: '⚙️' }].map(({ v, l, icon }, idx) => (
                    <div key={l} style={{ padding: '0 24px', borderRight: idx < 2 ? `1px solid ${S.border}` : 'none', paddingLeft: idx === 0 ? 0 : 24 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                        <span style={{ fontSize: 14 }}>{icon}</span>
                        <span className="font-heading font-extrabold" style={{ fontSize: 'clamp(22px,2.5vw,30px)', letterSpacing: '-0.04em', lineHeight: 1, color: S.text }}>{v}</span>
                      </div>
                      <p className="font-mono uppercase" style={{ fontSize: 9.5, letterSpacing: '0.12em', color: S.textFaint }}>{l}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right: product card */}
            <motion.div variants={up} initial="hidden" animate="show" custom={0.14} className="hidden lg:block">
              <div style={{ borderRadius: 24, background: '#FFF', border: `1.5px solid ${S.border}`, boxShadow: '0 4px 6px rgba(0,0,0,0.04),0 12px 40px rgba(0,0,0,0.07)', overflow: 'hidden' }}>
                <div style={{ height: 4, background: `linear-gradient(90deg,${S.lime},${S.limeDark})` }} />
                <div style={{ padding: '36px 40px 40px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                    <p className="font-mono uppercase" style={{ fontSize: 9, letterSpacing: '0.22em', color: S.textFaint }}>Product ID</p>
                    <StatusPill status={product.status} />
                  </div>
                  <div style={{ position: 'relative', marginBottom: 24, paddingBottom: 24, borderBottom: `1px solid ${S.border}` }}>
                    <p className="font-heading font-extrabold" style={{ fontSize: 72, letterSpacing: '-0.05em', lineHeight: 0.85, color: S.text }}>{product.shortName}</p>
                    <span className="font-heading font-extrabold" style={{ position: 'absolute', right: -8, bottom: 8, fontSize: 104, lineHeight: 0.85, letterSpacing: '-0.06em', color: 'rgba(143,212,0,0.07)', userSelect: 'none', pointerEvents: 'none' }}>{product.shortName}</span>
                    <p className="font-mono uppercase" style={{ fontSize: 10, letterSpacing: '0.1em', color: S.textFaint, marginTop: 8 }}>{product.domain}</p>
                  </div>
                  <p className="font-mono uppercase" style={{ fontSize: 9, letterSpacing: '0.2em', color: S.textFaint, marginBottom: 20 }}>Build Status</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                    {buildPhases.map(({ phase, done }, i) => (
                      <div key={phase} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '10px 0', borderBottom: i < buildPhases.length - 1 ? `1px solid ${S.borderSub}` : 'none' }}>
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.65 + i * 0.1, duration: 0.22, ease: [0.34, 1.56, 0.64, 1] }}
                          style={{ width: 22, height: 22, borderRadius: '50%', flexShrink: 0, background: done ? S.lime : 'transparent', border: `2px solid ${done ? S.lime : S.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: done ? '0 2px 8px rgba(143,212,0,0.35)' : 'none' }}>
                          {done && <span style={{ color: '#fff', fontSize: 11, fontWeight: 900, lineHeight: 1 }}>✓</span>}
                        </motion.div>
                        <span className="font-mono" style={{ fontSize: 12.5, letterSpacing: '0.03em', flex: 1, color: done ? S.textSub : S.textFaint, fontWeight: done ? 500 : 400 }}>{phase}</span>
                        {done && <span style={{ fontSize: 11, color: '#8FD400' }}>✦</span>}
                      </div>
                    ))}
                  </div>
                  <Link to="/contact" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 28, padding: '13px 0', borderRadius: 14, background: `linear-gradient(135deg,${S.lime},${S.limeDark})`, color: S.black, fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none', boxShadow: '0 4px 16px rgba(143,212,0,0.28)', transition: 'transform 0.15s,box-shadow 0.15s' }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(143,212,0,0.4)' }}
                    onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 4px 16px rgba(143,212,0,0.28)' }}>
                    Request Access →
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section id="overview" style={{ position: 'relative', overflow: 'hidden', background: 'var(--color-canvas)', padding: `${pad} 0`, borderTop: '1px solid rgba(10,10,10,0.06)', borderBottom: '1px solid rgba(10,10,10,0.06)' }}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: 'linear-gradient(rgba(10,10,10,0.035) 1px,transparent 1px),linear-gradient(90deg,rgba(10,10,10,0.035) 1px,transparent 1px)', backgroundSize: '56px 56px', maskImage: 'linear-gradient(to bottom,transparent,black 16%,black 84%,transparent)' }} />
        <div className="container-page" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 28, alignItems: 'end', marginBottom: 34 }} className="lg:grid-cols-[minmax(0,0.92fr)_minmax(320px,0.48fr)]">
            <div>
              <motion.div variants={up} initial="hidden" whileInView="show" viewport={{ once: true }}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 18, padding: '8px 13px', borderRadius: 999, background: 'var(--surface-card)', border: '1.5px solid var(--neutral-300)', boxShadow: '0 14px 36px rgba(10,10,10,0.05)' }}>
                <Layers size={14} color={S.limeDark} />
                <span className="font-mono font-semibold uppercase" style={{ fontSize: 10, letterSpacing: '0.16em', color: S.textMuted }}>Overview</span>
              </motion.div>
              <motion.h2 variants={up} initial="hidden" whileInView="show" custom={0.06} viewport={{ once: true }}
                className="font-heading font-extrabold" style={{ fontSize: 'clamp(34px,5.3vw,72px)', lineHeight: 0.98, letterSpacing: 0, color: S.text, maxWidth: 760 }}>
                Intelligence-grade asset forensics, designed for live investigations.
              </motion.h2>
            </div>
            <motion.p variants={up} initial="hidden" whileInView="show" custom={0.12} viewport={{ once: true }}
              className="font-body" style={{ fontSize: 'clamp(15px,1.35vw,17px)', lineHeight: 1.72, color: S.textMuted }}>
              {product.description}
            </motion.p>
          </div>

          <div style={{ display: 'grid', gap: 14 }} className="lg:grid-cols-[minmax(0,1fr)_360px]">
            <motion.div variants={up} initial="hidden" whileInView="show" viewport={{ once: true }}
              style={{ borderRadius: 24, padding: 'clamp(22px,3.5vw,36px)', background: 'rgba(255,255,255,0.78)', border: '1.5px solid var(--neutral-300)', boxShadow: '0 24px 90px rgba(10,10,10,0.08)', backdropFilter: 'blur(18px)' }}>
              <div style={{ display: 'grid', gap: 12 }} className="sm:grid-cols-2 xl:grid-cols-3">
                {glanceItems.map(({ icon: Icon, label, value, tone }, i) => (
                  <motion.div key={label} variants={up} initial="hidden" whileInView="show" custom={i * 0.04} viewport={{ once: true }} whileHover={{ y: -4 }}
                    style={{ minHeight: 150, borderRadius: 18, padding: 18, background: 'linear-gradient(145deg,rgba(255,255,255,0.92),rgba(255,255,255,0.56))', border: '1.5px solid var(--neutral-300)', boxShadow: '0 14px 38px rgba(10,10,10,0.055)' }}>
                    <div style={{ width: 42, height: 42, borderRadius: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20, background: `${tone}16`, border: `1px solid ${tone}30` }}>
                      <Icon size={19} color={tone} />
                    </div>
                    <p className="font-mono uppercase" style={{ fontSize: 9.5, letterSpacing: '0.14em', color: S.textFaint, marginBottom: 7 }}>{label}</p>
                    <p className="font-body font-semibold" style={{ fontSize: 14, lineHeight: 1.42, color: S.textSub }}>{value}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.aside variants={up} initial="hidden" whileInView="show" custom={0.1} viewport={{ once: true }}
              style={{ position: 'relative', overflow: 'hidden', borderRadius: 24, minHeight: 360, padding: 26, background: 'var(--surface-card)', border: '1.5px solid var(--neutral-300)', boxShadow: '0 28px 100px rgba(10,10,10,0.10)' }}>
              <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(135deg,rgba(143,212,0,0.18),transparent 34%),linear-gradient(225deg,rgba(0,186,226,0.14),transparent 42%)' }} />
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ width: 52, height: 52, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(143,212,0,0.14)', border: '1px solid rgba(143,212,0,0.30)', marginBottom: 24 }}>
                  <Database size={22} color={S.lime} />
                </div>
                <p className="font-mono uppercase" style={{ fontSize: 9.5, letterSpacing: '0.18em', color: 'rgba(143,212,0,0.62)', marginBottom: 12 }}>Product</p>
                <h3 className="font-heading font-extrabold" style={{ fontSize: 'clamp(36px,4vw,58px)', lineHeight: 0.95, letterSpacing: 0, color: S.text, marginBottom: 16 }}>{product.shortName}</h3>
                <p className="font-body" style={{ fontSize: 14, lineHeight: 1.62, color: S.textMuted, marginBottom: 24 }}>{product.tagline}</p>
                <div style={{ display: 'grid', gap: 10, marginBottom: 26 }}>
                  {buildPhases.map(({ phase, done }, i) => (
                    <motion.div key={phase} initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                      style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 12px', borderRadius: 14, background: 'var(--color-canvas)', border: '1.5px solid var(--neutral-300)' }}>
                      <CheckCircle2 size={16} color={done ? S.limeDark : 'rgba(10,10,10,0.28)'} />
                      <span className="font-mono" style={{ fontSize: 12, color: S.textSub }}>{phase}</span>
                    </motion.div>
                  ))}
                </div>
                <Link to="/contact" className="font-mono font-semibold uppercase"
                  style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, width: '100%', padding: '13px 18px', borderRadius: 14, background: `linear-gradient(135deg,${S.lime},var(--accent-aqua))`, color: '#061006', fontSize: 11, letterSpacing: '0.1em', textDecoration: 'none', boxShadow: '0 16px 44px rgba(143,212,0,0.28)', transition: 'transform 0.18s ease, box-shadow 0.18s ease' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 20px 56px rgba(143,212,0,0.38)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 16px 44px rgba(143,212,0,0.28)' }}>
                  Request Access <ArrowRight size={14} />
                </Link>
              </div>
            </motion.aside>
          </div>

          {product.capabilities && (
            <motion.div variants={up} initial="hidden" whileInView="show" custom={0.14} viewport={{ once: true }}
              style={{ marginTop: 14, borderRadius: 24, padding: 'clamp(22px,3.5vw,36px)', background: 'rgba(255,255,255,0.76)', border: '1.5px solid var(--neutral-300)', boxShadow: '0 24px 90px rgba(10,10,10,0.07)', backdropFilter: 'blur(18px)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <ShieldCheck size={18} color={S.limeDark} />
                  <p className="font-mono uppercase" style={{ fontSize: 10, letterSpacing: '0.18em', color: S.textMuted }}>Core Capabilities</p>
                </div>
                <span className="font-mono font-semibold uppercase" style={{ fontSize: 10, letterSpacing: '0.1em', padding: '6px 12px', borderRadius: 100, background: 'rgba(143,212,0,0.12)', color: '#3D6B00', border: '1px solid rgba(143,212,0,0.25)' }}>{product.capabilities.length} features</span>
              </div>
              <div style={{ display: 'grid', gap: 10 }} className="md:grid-cols-2">
                {product.capabilities.map((c, i) => (
                  <motion.div key={c} variants={up} initial="hidden" whileInView="show" custom={i * 0.035} viewport={{ once: true }} whileHover={{ x: 4 }}
                    style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '15px 16px', borderRadius: 16, background: '#FFF', border: '1px solid rgba(10,10,10,0.065)', boxShadow: '0 10px 30px rgba(10,10,10,0.04)' }}>
                    <span className="font-mono font-bold" style={{ fontSize: 10, color: '#8FD400'Dark, lineHeight: '20px' }}>{String(i + 1).padStart(2, '0')}</span>
                    <p className="font-body" style={{ fontSize: 14, lineHeight: 1.55, color: S.textSub }}>{c}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Legacy overview */}
      <section id="overview-legacy" aria-hidden="true" style={{ display: 'none', background: '#F5F5F5', padding: `${pad} 0`, borderTop: `1px solid ${S.border}`, borderBottom: `1px solid ${S.border}` }}>
        <div className="container-page">
          <Eye>Overview</Eye>
          <H2>What is {product.shortName}?</H2>
          <motion.p variants={up} initial="hidden" whileInView="show" custom={0.08} viewport={{ once: true }}
            style={{ fontSize: 'clamp(15px,1.5vw,16.5px)', lineHeight: 1.75, color: S.textMuted, maxWidth: '60ch', marginTop: 12, marginBottom: 40 }}>
            {product.tagline}
          </motion.p>

          <div style={{ display: 'grid', gap: 12 }} className="grid-cols-1 md:grid-cols-3">
            <Card accent style={{ padding: 'clamp(28px,3.5vw,44px)' }} delay={0.04} className="md:col-span-2">
              <p className="font-mono uppercase" style={{ fontSize: 9, letterSpacing: '0.22em', color: S.textFaint, marginBottom: 16 }}>About</p>
              <p className="font-body leading-relaxed" style={{ fontSize: 'clamp(14.5px,1.45vw,16px)', lineHeight: 1.9, color: S.textSub }}>{product.description}</p>
            </Card>
            <Card style={{ padding: 'clamp(24px,3vw,36px)', overflow: 'hidden' }} delay={0.1}>
              <p className="font-mono uppercase" style={{ fontSize: 9, letterSpacing: '0.22em', color: S.textFaint, marginBottom: 14 }}>Product</p>
              <div style={{ position: 'relative', marginBottom: 20 }}>
                <p className="font-heading font-extrabold" style={{ fontSize: 64, letterSpacing: '-0.05em', lineHeight: 0.85, color: S.text }}>{product.shortName}</p>
                <span className="font-heading font-extrabold" style={{ position: 'absolute', right: -6, bottom: -4, fontSize: 88, lineHeight: 0.85, letterSpacing: '-0.06em', color: 'rgba(143,212,0,0.07)', userSelect: 'none', pointerEvents: 'none' }}>{product.shortName}</span>
              </div>
              <StatusPill status={product.status} />
              <p className="font-mono uppercase" style={{ fontSize: 9.5, letterSpacing: '0.1em', color: S.textFaint, marginTop: 10 }}>{product.domain}</p>
            </Card>
          </div>

          <div style={{ display: 'grid', gap: 12, marginTop: 12 }} className="grid-cols-1 md:grid-cols-3">
            <Card style={{ padding: 'clamp(24px,3vw,36px)' }} delay={0.07} className="md:col-span-2">
              <p className="font-mono uppercase" style={{ fontSize: 9, letterSpacing: '0.22em', color: S.textFaint, marginBottom: 20 }}>At a Glance</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '20px 16px' }}>
                {[
                  { icon: '⛓', label: 'Chains', value: 'Bitcoin · Ethereum · Solana' },
                  { icon: '🧠', label: 'ML Engine', value: 'GNN + IsoForest + LLM Copilot' },
                  { icon: '⚙️', label: 'Stack Size', value: `${product.techStack?.length ?? 0} technologies` },
                  { icon: '🔍', label: 'Detection Modes', value: 'Structural + Temporal + Rules' },
                  { icon: '📊', label: 'Output', value: 'JSON risk report + evidence' },
                  { icon: '🤖', label: 'AI Model', value: 'Ollama llama3 autonomous' },
                ].map(({ icon, label, value }) => (
                  <div key={label}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                      <span style={{ fontSize: 13 }}>{icon}</span>
                      <p className="font-mono uppercase" style={{ fontSize: 9, letterSpacing: '0.14em', color: S.textFaint }}>{label}</p>
                    </div>
                    <p className="font-body font-medium" style={{ fontSize: 12.5, color: S.textSub, lineHeight: 1.4 }}>{value}</p>
                  </div>
                ))}
              </div>
            </Card>
            <Card dark style={{ padding: 'clamp(24px,3vw,36px)' }} delay={0.13}>
              <div style={{ position: 'absolute', bottom: -40, right: -40, width: 160, height: 160, borderRadius: '50%', background: 'radial-gradient(circle,rgba(143,212,0,0.15) 0%,transparent 70%)', filter: 'blur(16px)', pointerEvents: 'none' }} />
              <p className="font-mono uppercase" style={{ fontSize: 9, letterSpacing: '0.22em', color: 'rgba(143,212,0,0.5)', marginBottom: 14 }}>Early Access</p>
              <h3 className="font-heading font-bold" style={{ fontSize: 20, letterSpacing: '-0.02em', color: '#FFF', marginBottom: 10, lineHeight: 1.2 }}>Join the investigation.</h3>
              <p className="font-body leading-relaxed" style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginBottom: 28 }}>Request access or discuss a compliance integration.</p>
              <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '11px 20px', borderRadius: 12, background: S.lime, color: S.black, fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none', boxShadow: '0 2px 0 rgba(0,0,0,0.15) inset,0 4px 16px rgba(143,212,0,0.35)', transition: 'transform 0.15s,box-shadow 0.15s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 2px 0 rgba(0,0,0,0.15) inset,0 8px 24px rgba(143,212,0,0.48)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 2px 0 rgba(0,0,0,0.15) inset,0 4px 16px rgba(143,212,0,0.35)' }}>
                Get Access →
              </Link>
            </Card>
          </div>

          {product.capabilities && (
            <Card accent style={{ padding: 'clamp(24px,3.5vw,40px)', marginTop: 12 }} delay={0.09}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
                <p className="font-mono uppercase" style={{ fontSize: 9, letterSpacing: '0.22em', color: S.textFaint }}>Core Capabilities</p>
                <span className="font-mono font-semibold uppercase" style={{ fontSize: 10, letterSpacing: '0.1em', padding: '4px 12px', borderRadius: 100, background: 'rgba(143,212,0,0.12)', color: '#3D6B00', border: '1px solid rgba(143,212,0,0.25)' }}>{product.capabilities.length} features</span>
              </div>
              <ul style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 0, listStyle: 'none', margin: 0, padding: 0 }} className="lg:grid-cols-2 gap-x-[48px]">
                {product.capabilities.map((c, i) => <CapItem key={c} text={c} i={i} />)}
              </ul>
            </Card>
          )}
        </div>
      </section>

      {/* §3 ARCHITECTURE */}
      {isDafs && (
        <section id="architecture" style={{ background: S.bgSubtle, padding: `${pad} 0`, position: 'relative', overflow: 'hidden', borderBottom: `1px solid ${S.border}` }}>
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            <div style={{ position: 'absolute', width: 700, height: 500, top: -200, left: '50%', transform: 'translateX(-50%)', borderRadius: '50%', background: 'radial-gradient(circle,rgba(143,212,0,0.12) 0%,transparent 65%)', filter: 'blur(40px)' }} />
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle,rgba(10,10,10,0.035) 1px,transparent 1px)', backgroundSize: '32px 32px' }} />
          </div>
          <div className="container-page" style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center', marginBottom: 64 }}>
              <motion.div variants={up} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: S.lime, display: 'block' }} />
                <span className="font-mono font-semibold uppercase" style={{ fontSize: 11, letterSpacing: '0.18em', color: '#8FD400' }}>Architecture</span>
              </motion.div>
              <motion.h2 variants={up} initial="hidden" whileInView="show" custom={0.06} viewport={{ once: true }}
                className="font-heading font-extrabold" style={{ fontSize: 'clamp(28px,4vw,52px)', letterSpacing: '-0.04em', lineHeight: 1.0, color: S.text, marginBottom: 16 }}>Three-Pillar System</motion.h2>
              <motion.p variants={up} initial="hidden" whileInView="show" custom={0.12} viewport={{ once: true }}
                className="font-body" style={{ fontSize: 16, lineHeight: 1.75, color: S.textMuted }}>
                Three independently scalable services communicate in real time to produce a unified investigative view.
              </motion.p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', borderRadius: 20, overflow: 'hidden', border: `1.5px solid ${S.border}`, boxShadow: '0 24px 80px rgba(10,10,10,0.08)' }} className="md:grid-cols-3">
              {[
                { num: '01', icon: '⚛️', title: 'Frontend', color: '#60A5FA', stack: ['React', 'Vite', 'TypeScript', 'Zustand', 'ReactFlow'], description: 'Rich investigator canvas with node-link diagrams, AI Copilot sidebar, real-time graph updates, and JSON evidence snapshots for compliance.', features: ['Node-link diagram canvas', 'AI Copilot sidebar', 'Real-time graph updates', 'Evidence snapshots'] },
                { num: '02', icon: '⚙️', title: 'Backend', color: '#A78BFA', stack: ['Node.js', 'Express', 'MongoDB', 'Alchemy'], description: 'Core orchestrator for blockchain spidering, heuristic tagging, global intelligence feeds, and real-time address monitoring.', features: ['Alchemy API spidering', 'Heuristic node tagging', 'NewsData.io threat feeds', 'Webhook alerting'] },
                { num: '03', icon: '🧠', title: 'ML Engine', color: '#8FD400', stack: ['Python', 'FastAPI', 'PyTorch', 'scikit-learn', 'Neo4j'], description: 'Graph Neural Networks, Isolation Forest detectors, rule engine, and Ollama/llama3 autonomous copilot with tool use.', features: ['FraudGNN (GraphSAGE)', 'Isolation Forest', 'Pattern rule engine', 'LLM autonomous agent'] },
              ].map(({ num, icon, title, color, stack, description, features }, i) => (
                <motion.div key={title} variants={up} initial="hidden" whileInView="show" custom={i * 0.1} viewport={{ once: true }}
                  style={{ background: S.surface, padding: '44px 36px', position: 'relative', overflow: 'hidden', borderRight: i < 2 ? `1px solid ${S.border}` : 'none', transition: 'background 0.22s' }}
                  whileHover={{ background: 'var(--surface-raised)' }}>
                  <div style={{ position: 'absolute', top: 0, left: '10%', right: '10%', height: 2, background: `linear-gradient(90deg,transparent,${color},transparent)` }} />
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
                    <div style={{ width: 52, height: 52, borderRadius: 14, background: `${color}18`, border: `1px solid ${color}35`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>{icon}</div>
                    <span className="font-mono font-bold" style={{ fontSize: 11, letterSpacing: '0.2em', color: `${color}60` }}>{num}</span>
                  </div>
                  <h3 className="font-heading font-extrabold" style={{ fontSize: 28, letterSpacing: '-0.03em', color: S.text, marginBottom: 14, lineHeight: 1 }}>{title}</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
                    {stack.map(s => <span key={s} className="font-mono" style={{ fontSize: 9, letterSpacing: '0.08em', padding: '3px 8px', borderRadius: 6, background: `${color}12`, color, border: `1px solid ${color}28` }}>{s}</span>)}
                  </div>
                  <p className="font-body leading-relaxed" style={{ fontSize: 13, color: S.textMuted, marginBottom: 28 }}>{description}</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10, borderTop: `1px solid ${S.border}`, paddingTop: 22 }}>
                    {features.map(f => (
                      <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span style={{ width: 5, height: 5, borderRadius: '50%', background: color, flexShrink: 0 }} />
                        <span className="font-body" style={{ fontSize: 13, color: S.textMuted }}>{f}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
            <motion.div variants={up} initial="hidden" whileInView="show" custom={0.28} viewport={{ once: true }}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: 8, marginTop: 28, padding: '18px 28px', borderRadius: 12, background: 'rgba(255,255,255,0.78)', border: `1.5px solid ${S.border}`, boxShadow: '0 16px 44px rgba(10,10,10,0.06)' }}>
              {[{ l: 'Frontend', c: '#60A5FA', n: true }, { l: 'WebSocket / REST', n: false }, { l: 'Backend', c: '#A78BFA', n: true }, { l: 'FastAPI', n: false }, { l: 'ML Engine', c: S.lime, n: true }].map(({ l, c, n }) =>
                n ? <span key={l} className="font-mono font-semibold" style={{ fontSize: 11, letterSpacing: '0.08em', padding: '6px 14px', borderRadius: 8, background: `${c}15`, color: c, border: `1px solid ${c}28` }}>{l}</span>
                  : <span key={l} className="font-mono" style={{ fontSize: 9, letterSpacing: '0.1em', color: S.textFaint, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ width: 16, height: 1, background: S.border, display: 'block' }} />{l}<span style={{ width: 16, height: 1, background: S.border, display: 'block' }} />
                    </span>
              )}
            </motion.div>
          </div>
        </section>
      )}

      {/* §4 ML ENGINE */}
      {isDafs && (
        <section id="ml-engine" style={{ background: S.bg, padding: `${pad} 0`, borderBottom: `1px solid ${S.border}` }}>
          <div className="container-page">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 24, alignItems: 'end', marginBottom: 48 }} className="md:grid-cols-[1fr_auto]">
              <div>
                <Eye>ML Engine</Eye>
                <H2>The Intelligence Stack</H2>
                <motion.p variants={up} initial="hidden" whileInView="show" custom={0.1} viewport={{ once: true }}
                  className="font-body" style={{ fontSize: 15, lineHeight: 1.75, color: S.textMuted, marginTop: 12 }}>
                  Eight Python modules forming the fraud detection pipeline — from synthetic data generation through LLM-assisted autonomous investigation.
                </motion.p>
              </div>
              <motion.div variants={up} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ display: 'flex', gap: 12 }}>
                {[{ v: '8', l: 'Modules' }, { v: '3', l: 'Detection Modes' }].map(({ v, l }) => (
                  <div key={l} style={{ textAlign: 'center', padding: '16px 22px', borderRadius: 12, background: S.surface, border: `1.5px solid ${S.border}` }}>
                    <p className="font-heading font-extrabold" style={{ fontSize: 26, letterSpacing: '-0.04em', color: S.text, lineHeight: 1 }}>{v}</p>
                    <p className="font-mono uppercase" style={{ fontSize: 9, letterSpacing: '0.14em', color: S.textFaint, marginTop: 6 }}>{l}</p>
                  </div>
                ))}
              </motion.div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 10 }} className="md:grid-cols-2 xl:grid-cols-4">
              {mlModules.map(m => <MLCard key={m.idx} {...m} />)}
            </div>
            <Card accent style={{ padding: 'clamp(32px,4vw,52px)', marginTop: 12 }} delay={0.1}>
              <div style={{ position: 'absolute', top: -60, right: -60, width: 280, height: 280, borderRadius: '50%', background: 'radial-gradient(circle,rgba(143,212,0,0.14) 0%,transparent 70%)', filter: 'blur(32px)', pointerEvents: 'none' }} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 40 }} className="lg:grid-cols-[220px_1fr]">
                <div>
                  <p className="font-mono uppercase" style={{ fontSize: 9, letterSpacing: '0.22em', color: 'rgba(143,212,0,0.5)', marginBottom: 12 }}>Model Architecture</p>
                  <h3 className="font-heading font-extrabold" style={{ fontSize: 'clamp(28px,3.5vw,44px)', letterSpacing: '-0.04em', color: S.text, lineHeight: 0.92, marginBottom: 20 }}>FraudGNN</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {['GraphSAGE', 'PyTorch Geometric', '3-layer'].map(t => (
                      <span key={t} className="font-mono" style={{ fontSize: 10, letterSpacing: '0.06em', padding: '4px 10px', borderRadius: 8, background: 'rgba(143,212,0,0.1)', color: '#8FD400', border: '1px solid rgba(143,212,0,0.22)' }}>{t}</span>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 0 }} className="sm:grid-cols-4">
                  {[{ l: 'Architecture', v: 'GraphSAGE' }, { l: 'Layers', v: '3-layer' }, { l: 'Hidden dims', v: '64 channels' }, { l: 'Output', v: '0–1 score' }, { l: 'Optimizer', v: 'Adam lr=0.01' }, { l: 'Loss fn', v: 'BCELoss' }, { l: 'Metrics', v: 'ROC-AUC' }, { l: 'Dropout', v: '30%' }].map(({ l, v }) => (
                    <div key={l} style={{ padding: '16px 16px 16px 0', borderBottom: `1px solid ${S.border}` }}>
                      <p className="font-mono uppercase" style={{ fontSize: 9, letterSpacing: '0.14em', color: S.textFaint, marginBottom: 6 }}>{l}</p>
                      <p className="font-mono font-semibold" style={{ fontSize: 13, color: S.textSub, letterSpacing: '0.02em' }}>{v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </section>
      )}

      {/* §5 BACKEND */}
      {isDafs && (
        <section id="backend" style={{ background: S.bgSubtle, padding: `${pad} 0`, borderBottom: `1px solid ${S.border}` }}>
          <div className="container-page">
            <Eye>Backend</Eye>
            <H2>Orchestration Layer</H2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12, marginTop: 40 }} className="md:grid-cols-3">
              {backendModules.map((m, i) => <BackendCard key={m.title} {...m} i={i} />)}
            </div>
          </div>
        </section>
      )}

      {/* §6 WORKFLOW */}
      {isDafs && (
        <section id="workflow" style={{ background: S.bg, padding: `${pad} 0`, borderBottom: `1px solid ${S.border}` }}>
          <div className="container-page">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 56, alignItems: 'start' }} className="lg:grid-cols-2">
              <div>
                <Eye>Workflow</Eye>
                <H2>End-to-End Execution</H2>
                <motion.p variants={up} initial="hidden" whileInView="show" custom={0.1} viewport={{ once: true }}
                  className="font-body" style={{ fontSize: 15, lineHeight: 1.75, color: S.textMuted, marginTop: 12, maxWidth: '46ch' }}>
                  From wallet input to AI-assisted graph exploration and immutable evidence preservation — a complete on-chain investigation in minutes.
                </motion.p>
              </div>
              <div style={{ marginTop: 8 }}>
                {workflow.map((step, i) => <WorkflowStep key={step.title} n={i + 1} title={step.title} desc={step.desc} last={i === workflow.length - 1} />)}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* §7 TECH STACK */}
      {product.techStack && (
        <section id="tech-stack" style={{ background: S.bgSubtle, padding: `${pad} 0`, borderBottom: `1px solid ${S.border}` }}>
          <div className="container-page">
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 32 }}>
              <div><Eye>Engineering</Eye><H2>Built With</H2></div>
              <motion.p variants={up} initial="hidden" whileInView="show" viewport={{ once: true }}
                className="font-mono" style={{ fontSize: 11, letterSpacing: '0.07em', color: S.textFaint }}>{product.techStack.length} technologies</motion.p>
            </div>
            <Card accent style={{ padding: 'clamp(24px,3.5vw,40px)', position: 'relative' }}>
              <div style={{ position: 'absolute', inset: 0, borderRadius: S.r20, overflow: 'hidden', pointerEvents: 'none' }}>
                <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle,rgba(143,212,0,0.12) 1px,transparent 1px)', backgroundSize: '24px 24px', opacity: 0.55 }} />
              </div>
              <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {product.techStack.map((t, i) => <Tag key={t} label={t} i={i} />)}
              </div>
            </Card>
          </div>
        </section>
      )}

      {/* §8 CTA */}
      <section style={{ position: 'relative', overflow: 'hidden', background: S.bg, padding: `${pad} 0` }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
          <div style={{ width: 520, height: 520, borderRadius: '50%', background: 'radial-gradient(circle,rgba(143,212,0,0.08) 0%,transparent 64%)', filter: 'blur(20px)' }} />
        </div>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg,transparent,${S.border} 50%,transparent)` }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg,transparent,${S.border} 50%,transparent)` }} />
        <div className="container-page" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: 560, margin: '0 auto', textAlign: 'center' }}>
            <Eye>Get Involved</Eye>
            <motion.h2 variants={up} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }}
              className="font-heading font-extrabold" style={{ fontSize: 'clamp(32px,5vw,64px)', letterSpacing: '-0.04em', lineHeight: 0.94, color: S.text, marginTop: 8, marginBottom: 20 }}>
              Interested in <span style={{ color: '#8FD400' }}>{product.shortName}</span>?
            </motion.h2>
            <motion.p variants={up} initial="hidden" whileInView="show" custom={0.1} viewport={{ once: true }}
              className="font-body" style={{ fontSize: 'clamp(15px,1.55vw,17px)', lineHeight: 1.75, color: S.textMuted, marginBottom: 40 }}>
              Reach out to discuss early access, integrations, or custom deployments.
            </motion.p>
            <motion.div variants={up} initial="hidden" whileInView="show" custom={0.18} viewport={{ once: true }}
              style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
              <Btn to="/contact">Get in Touch</Btn>
              <Btn to="/products" variant="ghost">← All Products</Btn>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
