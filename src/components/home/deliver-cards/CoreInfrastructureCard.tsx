import { Boxes, Code2 } from 'lucide-react'

export default function CoreInfrastructureCard() {
  return (
    <article className="bento-card relative bg-surface-card border border-neutral-300 rounded-[1.75rem] md:rounded-[2rem] overflow-hidden transition-colors duration-500 hover:border-lime md:col-span-7">
      <div className="flex flex-col h-full p-5 md:p-6">
        <header className="relative z-10 shrink-0 max-w-[38ch]">
          <p className="font-mono text-[9px] font-medium tracking-[0.2em] uppercase text-neutral-400 mb-2.5">
            03 — Infrastructure
          </p>
          <h4
            className="font-heading font-bold text-ink mb-2"
            style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.65rem)', lineHeight: 1.05, letterSpacing: '-0.035em' }}
          >
            Core Infrastructure
          </h4>
          <p className="font-body text-[13px] md:text-[14px] text-neutral-700 leading-snug line-clamp-2">
            Resilient APIs, Microservices, and SDKs.
          </p>
          <div className="flex flex-wrap gap-1.5 mt-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-lime text-ink border border-lime rounded-full font-mono text-[9px] uppercase tracking-widest">
              <Boxes size={11} strokeWidth={2.25} aria-hidden /> APIs &amp; Microservices
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface-raised border border-neutral-300 rounded-full font-mono text-[9px] uppercase tracking-widest text-neutral-700 hover:border-lime hover:text-ink transition-colors">
              <Code2 size={11} strokeWidth={2.25} aria-hidden /> SDKs
            </span>
          </div>
        </header>
        <div className="mt-6 flex-1 flex items-center justify-center rounded-xl border border-neutral-200/80 bg-surface-ground min-h-[100px]">
          <div className="grid grid-cols-3 gap-3 p-4 w-full max-w-[240px]">
            {['API Gateway', 'gRPC', 'REST', 'SDK', 'Kafka', 'Redis'].map(t => (
              <span key={t} className="font-mono text-[8px] tracking-wider uppercase text-lime/70 border border-lime/20 rounded px-2 py-1 text-center">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}
