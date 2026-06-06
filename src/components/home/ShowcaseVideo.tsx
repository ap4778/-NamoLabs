export default function ShowcaseVideo() {
  return (
    <section className="bg-surface-deep section-gap border-b-2 border-neutral-700/50">
      <div className="container-page flex flex-col items-center justify-center gap-16 w-full">
        <div className="text-center">
          <h2 className="font-heading font-extrabold text-canvas text-4xl md:text-5xl lg:text-7xl mb-6 tracking-tight">
            Built to Last.
          </h2>
          <p className="font-body text-neutral-400 max-w-2xl mx-auto text-lg md:text-xl">
            Deep-tech infrastructure for blockchain, AI, and the post-quantum era.
          </p>
        </div>

        <div className="w-full max-w-6xl aspect-video border-2 border-neutral-700/60 rounded-lg overflow-hidden bg-surface-dark flex items-center justify-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 w-full">
            {[
              { label: 'Blockchain', value: '3+ Years' },
              { label: 'Cryptography', value: 'Post-Quantum' },
              { label: 'AI / ML', value: 'Production RAG' },
              { label: 'Quantum', value: 'QKD Ready' },
            ].map(({ label, value }) => (
              <div key={label} className="flex flex-col items-center gap-2 text-center p-4 border border-neutral-700/40 rounded">
                <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-neutral-500">{label}</span>
                <span className="font-heading font-bold text-lime text-lg">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
