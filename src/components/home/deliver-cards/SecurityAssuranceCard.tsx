import { ShieldCheck, Wrench } from 'lucide-react'

export default function SecurityAssuranceCard() {
  return (
    <article className="bento-card relative bg-surface-card border border-neutral-300 rounded-[1.75rem] md:rounded-[2rem] overflow-hidden transition-colors duration-500 hover:border-lime border-l-[3px] border-l-lime">
      <div className="flex flex-col h-full p-5 md:p-6">
        <header className="relative z-10 shrink-0 max-w-[38ch]">
          <p className="font-mono text-[9px] font-medium tracking-[0.2em] uppercase text-neutral-400 mb-2.5">
            05 — Security
          </p>
          <h4
            className="font-heading font-bold text-ink mb-2"
            style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.65rem)', lineHeight: 1.05, letterSpacing: '-0.035em' }}
          >
            Security &amp; Assurance
          </h4>
          <p className="font-body text-[13px] md:text-[14px] text-neutral-700 leading-snug line-clamp-2">
            Comprehensive Security Audits and Custom Engineering.
          </p>
          <div className="flex flex-wrap gap-1.5 mt-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-lime text-ink border border-lime rounded-full font-mono text-[9px] uppercase tracking-widest">
              <ShieldCheck size={11} strokeWidth={2.25} aria-hidden /> Security Audits
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface-raised border border-neutral-300 rounded-full font-mono text-[9px] uppercase tracking-widest text-neutral-700 hover:border-lime hover:text-ink transition-colors">
              <Wrench size={11} strokeWidth={2.25} aria-hidden /> Custom Engineering
            </span>
          </div>
        </header>
      </div>
    </article>
  )
}
