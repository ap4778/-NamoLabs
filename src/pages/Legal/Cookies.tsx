import { SectionLabel } from '../../components/ui/SectionLabel'
import SEOHead from '../../components/shared/SEOHead'

const COOKIE_TYPES = [
  {
    name: 'Necessary Cookies',
    required: true,
    description: 'These cookies are required for the website to function. They enable core functionality such as security and session management. They cannot be disabled.',
    examples: 'Session tokens, CSRF protection cookies',
  },
  {
    name: 'Analytics Cookies',
    required: false,
    description: 'We use analytics cookies (Google Analytics 4) to understand how visitors interact with the website — pages visited, time on site, and traffic sources. This data is aggregated and anonymized.',
    examples: '_ga, _ga_*, _gid (Google Analytics)',
  },
]

export default function Cookies() {
  return (
    <div>
      <SEOHead
        title="Cookie Policy"
        description="Namo Labs cookie policy — how we use necessary and analytics cookies on this website."
        canonicalPath="/cookies"
        robots="noindex, follow"
      />
      <section className="bg-surface-dark section-gap border-b-2 border-neutral-700">
        <div className="container-page">
          <SectionLabel className="text-neutral-500">Legal</SectionLabel>
          <h1
            className="font-heading font-extrabold text-canvas"
            style={{ fontSize: 'clamp(40px, 5vw, 80px)', lineHeight: '0.92', letterSpacing: '-0.04em' }}
          >
            Cookie Policy
          </h1>
          <p className="font-mono text-[12px] tracking-[0.06em] uppercase text-neutral-500 mt-6">
            Effective date: May 2026 · Template for legal review before launch
          </p>
        </div>
      </section>

      <section className="bg-surface-ground section-gap">
        <div className="container-page max-w-3xl space-y-10">
          <div>
            <h2 className="font-heading font-bold text-ink mb-4" style={{ fontSize: '20px', letterSpacing: '-0.02em' }}>
              What Are Cookies
            </h2>
            <p className="font-body text-neutral-600 leading-relaxed" style={{ fontSize: '16px', lineHeight: '1.75' }}>
              Cookies are small text files placed on your device by websites you visit. They are widely used to make websites work, or work more efficiently, and to provide information to site owners.
            </p>
          </div>

          <div>
            <h2 className="font-heading font-bold text-ink mb-6" style={{ fontSize: '20px', letterSpacing: '-0.02em' }}>
              Cookies We Use
            </h2>

            <div className="space-y-0 border-2 border-ink">
              {COOKIE_TYPES.map((type, i) => (
                <div
                  key={type.name}
                  className={`p-7 ${i < COOKIE_TYPES.length - 1 ? 'border-b-2 border-ink' : ''}`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="font-heading font-bold text-ink" style={{ fontSize: '18px', letterSpacing: '-0.02em' }}>
                      {type.name}
                    </h3>
                    <span
                      className={`font-mono text-[10px] tracking-[0.08em] uppercase px-2 py-0.5 rounded-sm ${
                        type.required
                          ? 'bg-ink text-canvas'
                          : 'border border-neutral-300 text-neutral-500'
                      }`}
                    >
                      {type.required ? 'Required' : 'Optional'}
                    </span>
                  </div>
                  <p className="font-body text-neutral-600 text-sm leading-relaxed mb-3">{type.description}</p>
                  <p className="font-mono text-[11px] tracking-[0.04em] text-neutral-400">{type.examples}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-heading font-bold text-ink mb-4" style={{ fontSize: '20px', letterSpacing: '-0.02em' }}>
              Managing Cookies
            </h2>
            <p className="font-body text-neutral-600 leading-relaxed" style={{ fontSize: '16px', lineHeight: '1.75' }}>
              You can control and delete cookies through your browser settings. Blocking necessary cookies may affect website functionality. For analytics cookies, you may also opt out by installing the Google Analytics opt-out browser add-on at tools.google.com/dlpage/gaoptout.
            </p>
          </div>

          <div>
            <h2 className="font-heading font-bold text-ink mb-4" style={{ fontSize: '20px', letterSpacing: '-0.02em' }}>
              Contact
            </h2>
            <p className="font-body text-neutral-600 text-sm">
              Questions about our use of cookies:{' '}
              <a href="mailto:namojperiakumar@gmail.com" className="text-ink underline underline-offset-2 hover:text-lime transition-colors">
                namojperiakumar@gmail.com
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
