import { Bot, Database, Workflow } from 'lucide-react'

export default function IntelligentSystemsCard() {
  return (
    <article className="bento-card relative bg-surface-card border border-neutral-300 rounded-[1.75rem] md:rounded-[2rem] overflow-hidden transition-colors duration-500 hover:border-lime border-l-[3px] border-l-[#00BAE2]">
      <div className="flex flex-col h-full p-5 md:p-6">
        <header className="relative z-10 shrink-0 max-w-[38ch]">
          <p className="font-mono text-[9px] font-medium tracking-[0.2em] uppercase text-neutral-400 mb-2.5">
            02 — AI
          </p>
          <h4
            className="font-heading font-bold text-ink mb-2"
            style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.65rem)', lineHeight: 1.05, letterSpacing: '-0.035em' }}
          >
            Intelligent Systems
          </h4>
          <p className="font-body text-[13px] md:text-[14px] text-neutral-700 leading-snug line-clamp-2">
            Next-generation AI Agents, robust RAG Systems, and automated Data Pipelines.
          </p>
          <div className="flex flex-wrap gap-1.5 mt-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-lime text-ink border border-lime rounded-full font-mono text-[9px] uppercase tracking-widest">
              <Bot size={11} strokeWidth={2.25} aria-hidden /> AI Agents
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface-raised border border-neutral-300 rounded-full font-mono text-[9px] uppercase tracking-widest text-neutral-700 hover:border-lime hover:text-ink transition-colors">
              <Database size={11} strokeWidth={2.25} aria-hidden /> RAG Systems
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface-raised border border-neutral-300 rounded-full font-mono text-[9px] uppercase tracking-widest text-neutral-700 hover:border-lime hover:text-ink transition-colors">
              <Workflow size={11} strokeWidth={2.25} aria-hidden /> Data Pipelines
            </span>
          </div>
        </header>
      </div>
    </article>
  )
}
