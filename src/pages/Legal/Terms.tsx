import { SectionLabel } from '../../components/ui/SectionLabel'
import SEOHead from '../../components/shared/SEOHead'

const SECTIONS = [
  {
    heading: '1. Acceptance',
    body: `By accessing this website, you agree to these Terms of Service. If you do not agree, please do not use the website. These terms are subject to change; your continued use after changes constitutes acceptance.`,
  },
  {
    heading: '2. Services',
    body: `Namo Labs provides deep-tech engineering and research services under separate engagement agreements. These Terms govern website use only — not the terms of any service engagement, which are governed by the applicable Statement of Work or Master Services Agreement.`,
  },
  {
    heading: '3. Intellectual Property',
    body: `All content on this website — including text, design, trademarks, and code — is owned by or licensed to Namo Labs and is protected by applicable intellectual property law. You may not reproduce, redistribute, or create derivative works without our prior written consent.`,
  },
  {
    heading: '4. Disclaimer of Warranties',
    body: `The website is provided "as is" without warranties of any kind, express or implied, including warranties of merchantability, fitness for a particular purpose, or non-infringement. We do not warrant that the website will be uninterrupted, error-free, or free of viruses.`,
  },
  {
    heading: '5. Limitation of Liability',
    body: `To the maximum extent permitted by law, Namo Labs shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of, or inability to use, this website.`,
  },
  {
    heading: '6. Links to Third-Party Sites',
    body: `Our website may contain links to third-party websites. We are not responsible for the content, privacy practices, or availability of these sites. Linking does not imply endorsement.`,
  },
  {
    heading: '7. Governing Law',
    body: `These Terms are governed by the laws of India. Any disputes will be subject to the exclusive jurisdiction of the courts of Chennai, Tamil Nadu.`,
  },
  {
    heading: '8. Contact',
    body: `Questions regarding these Terms: namojperiakumar@gmail.com`,
  },
]

export default function Terms() {
  return (
    <div>
      <SEOHead
        title="Terms of Service"
        description="Namo Labs terms of service — governing the use of this website."
        canonicalPath="/terms"
        robots="noindex, follow"
      />
      <section className="bg-surface-dark section-gap border-b-2 border-neutral-700">
        <div className="container-page">
          <SectionLabel className="text-neutral-500">Legal</SectionLabel>
          <h1
            className="font-heading font-extrabold text-canvas"
            style={{ fontSize: 'clamp(40px, 5vw, 80px)', lineHeight: '0.92', letterSpacing: '-0.04em' }}
          >
            Terms of Service
          </h1>
          <p className="font-mono text-[12px] tracking-[0.06em] uppercase text-neutral-500 mt-6">
            Effective date: May 2026 · Template for legal review before launch
          </p>
        </div>
      </section>

      <section className="bg-surface-ground section-gap">
        <div className="container-page max-w-3xl">
          <div className="space-y-10">
            {SECTIONS.map((section) => (
              <div key={section.heading}>
                <h2
                  className="font-heading font-bold text-ink mb-4"
                  style={{ fontSize: '20px', letterSpacing: '-0.02em' }}
                >
                  {section.heading}
                </h2>
                <p className="font-body text-neutral-600 leading-relaxed" style={{ fontSize: '16px', lineHeight: '1.75' }}>
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
