import { SectionLabel } from '../../components/ui/SectionLabel'
import SEOHead from '../../components/shared/SEOHead'

const SECTIONS = [
  {
    heading: '1. Who We Are',
    body: `Namo Labs ("we", "us", "our") is a deep-tech engineering and research firm. Our registered email is namojperiakumar@gmail.com. For the purposes of data protection law, Namo Labs is the data controller in respect of personal data we hold about you.`,
  },
  {
    heading: '2. Information We Collect',
    body: `We collect information you provide directly to us — for example when you submit a contact or career application form. This includes your name, email address, phone number, company, and any content you include in messages or applications. We also collect standard server log data and analytics information when you use our website.`,
  },
  {
    heading: '3. How We Use Your Information',
    body: `We use personal information to respond to your enquiries, process job applications, improve our website, and comply with legal obligations. We do not sell your personal data to third parties. We may share information with trusted service providers (email infrastructure, analytics) who process data on our behalf under appropriate agreements.`,
  },
  {
    heading: '4. Data Retention',
    body: `We retain enquiry and application data for up to 24 months after last contact. You may request deletion at any time by emailing namojperiakumar@gmail.com.`,
  },
  {
    heading: '5. Your Rights',
    body: `Depending on your jurisdiction, you may have the right to access, correct, delete, or restrict processing of your personal data. You may also have the right to data portability and to object to processing. To exercise these rights, contact namojperiakumar@gmail.com. EU/EEA residents and individuals covered by India's DPDP Act 2023 may have additional rights as set out under applicable law.`,
  },
  {
    heading: '6. Cookies',
    body: `We use necessary cookies to operate the website and analytics cookies to understand traffic patterns. See our Cookie Policy for full details. You may withdraw cookie consent at any time via the cookie settings link in the footer.`,
  },
  {
    heading: '7. Security',
    body: `We take appropriate technical and organizational measures to protect personal data against unauthorized access, disclosure, or loss. We use HTTPS and restrict access to personal data to personnel with a legitimate business need.`,
  },
  {
    heading: '8. Changes to This Policy',
    body: `We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated effective date. Your continued use of the website after changes constitutes acceptance.`,
  },
  {
    heading: '9. Contact',
    body: `For privacy-related questions or to exercise your rights: namojperiakumar@gmail.com`,
  },
]

export default function Privacy() {
  return (
    <div>
      <SEOHead
        title="Privacy Policy"
        description="Namo Labs privacy policy — how we collect, use, and protect your personal data."
        canonicalPath="/privacy"
        robots="noindex, follow"
      />
      <section className="bg-surface-dark section-gap border-b-2 border-neutral-700">
        <div className="container-page">
          <SectionLabel className="text-neutral-500">Legal</SectionLabel>
          <h1
            className="font-heading font-extrabold text-canvas"
            style={{ fontSize: 'clamp(40px, 5vw, 80px)', lineHeight: '0.92', letterSpacing: '-0.04em' }}
          >
            Privacy Policy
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
