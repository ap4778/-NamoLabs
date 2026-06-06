import { useParams, Link } from 'react-router-dom'
import { useRef, useState, useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { ROLES } from '../../data/careers'
import { Button } from '../../components/ui/Button'
import { SectionLabel } from '../../components/ui/SectionLabel'
import { useApplication } from '../../hooks/useApplication'
import SEOHead from '../../components/shared/SEOHead'

export default function RoleDetail() {
  const { slug } = useParams<{ slug: string }>()
  const role = ROLES.find((r) => r.slug === slug)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const [formState, setFormState] = useState<'idle' | 'success'>('idle')
  const { submit, uploading, submitting, error: submitError, success } = useApplication()

  // Form persistence states using sessionStorage
  const [fullName, setFullName] = useState(() => sessionStorage.getItem('apply_fullName') || '')
  const [email, setEmail] = useState(() => sessionStorage.getItem('apply_email') || '')
  const [phone, setPhone] = useState(() => sessionStorage.getItem('apply_phone') || '')
  const [linkedin, setLinkedin] = useState(() => sessionStorage.getItem('apply_linkedin') || '')
  const [github, setGithub] = useState(() => sessionStorage.getItem('apply_github') || '')
  const [whyNamo, setWhyNamo] = useState(() => sessionStorage.getItem('apply_whyNamo') || '')
  const [recentProject, setRecentProject] = useState(() => sessionStorage.getItem('apply_recentProject') || '')

  const [emailTouched, setEmailTouched] = useState(false)
  const [linkedinTouched, setLinkedinTouched] = useState(false)
  const [githubTouched, setGithubTouched] = useState(false)
  const [consent, setConsent] = useState(false)

  const MAX_TEXT_CHARS = 2000
  const emailValid = email.trim() === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const linkedinValid = linkedin.trim() === '' || /^(https?:\/\/)?([\w]+\.)?linkedin\.com\/.*$/i.test(linkedin)
  const githubValid = github.trim() === '' || /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/i.test(github)
  
  const isFormValid = fullName.trim() !== '' && 
    email.trim() !== '' && emailValid && 
    phone.trim() !== '' &&
    linkedinValid && githubValid &&
    whyNamo.trim() !== '' && whyNamo.length <= MAX_TEXT_CHARS && 
    recentProject.trim() !== '' && recentProject.length <= MAX_TEXT_CHARS && 
    consent

  const handleFieldChange = (key: string, val: string, setter: (v: string) => void) => {
    setter(val)
    sessionStorage.setItem(key, val)
  }

  useEffect(() => {
    if (success) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormState('success')
      sessionStorage.removeItem('apply_fullName')
      sessionStorage.removeItem('apply_email')
      sessionStorage.removeItem('apply_phone')
      sessionStorage.removeItem('apply_linkedin')
      sessionStorage.removeItem('apply_github')
      sessionStorage.removeItem('apply_whyNamo')
      sessionStorage.removeItem('apply_recentProject')
    }
  }, [success])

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
                  yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.015, ease: 'power4.out',
                  onComplete: () => split.revert(),
                }
              )
      })
    },
    { dependencies: [slug] }
  )

  if (!role) {
    return (
      <div className="min-h-screen bg-canvas flex items-center justify-center">
        <div className="container-page text-center">
          <p className="font-label text-neutral-500 mb-4">Not Found</p>
          <h1 className="font-h2 text-ink mb-6">Role not found</h1>
          <Button href="/careers" variant="ghost-light">← Back to Careers</Button>
        </div>
      </div>
    )
  }

  const jobSchema = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    '@id': `https://www.namolabs.in/careers/${role.slug}/#job`,
    title: role.title,
    description: `${role.overview}\n\nResponsibilities:\n${role.responsibilities.join('\n')}\n\nRequirements:\n${role.requirements.join('\n')}`,
    hiringOrganization: {
      '@type': 'Organization',
      '@id': 'https://www.namolabs.in/#organization',
      name: 'Namo Labs',
      sameAs: 'https://www.namolabs.in',
      logo: 'https://www.namolabs.in/logo.svg',
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Chennai',
        addressRegion: 'Tamil Nadu',
        addressCountry: 'IN',
        postalCode: '600001',
      },
    },
    // Remote-friendly roles also appear in remote job searches
    jobLocationType: 'TELECOMMUTE',
    applicantLocationRequirements: {
      '@type': 'Country',
      name: 'India',
    },
    employmentType: role.type === 'Full-time' ? 'FULL_TIME' : role.type === 'Internship' ? 'INTERN' : 'CONTRACTOR',
    workHours: role.mode,
    // Salary range: ₹50,000 – ₹1,00,000/month
    baseSalary: {
      '@type': 'MonetaryAmount',
      currency: 'INR',
      value: {
        '@type': 'QuantitativeValue',
        minValue: 50000,
        maxValue: 100000,
        unitText: 'MONTH',
      },
    },
    datePosted: '2026-05-01',
    validThrough: '2026-12-31T23:59:59',
    url: `https://www.namolabs.in/careers/${role.slug}`,
    directApply: true,
    industry: 'Technology / Deep-Tech Engineering',
    occupationalCategory: '15-1256.00',
    skills: role.techStack.join(', '),
  }

  return (
    <div>
      <SEOHead
        title={`${role.title} — Join Namo Labs | Deep-Tech Engineering Careers`}
        description={`Apply for ${role.title} at Namo Labs. ${role.overview.slice(0, 120)}... ${role.type} · ${role.mode} · Chennai, India.`}
        canonicalPath={`/careers/${role.slug}`}
        structuredData={jobSchema}
        keywords={`${role.title.toLowerCase()}, ${role.department.toLowerCase()} jobs, deep-tech careers India, Namo Labs hiring, ${role.techStack.slice(0, 3).join(', ').toLowerCase()} engineer jobs`}
        breadcrumbs={[
          { name: 'Careers', path: '/careers' },
          { name: role.title, path: `/careers/${role.slug}` },
        ]}
      />

      {/* Hero */}
      <section className="bg-surface-dark section-gap border-b-2 border-lime">
        <div className="container-page">
          <div className="flex items-center gap-3 mb-8">
            <Link to="/careers" className="font-mono text-[12px] tracking-[0.08em] uppercase text-neutral-500 hover:text-canvas transition-colors">
              Careers
            </Link>
            <span className="text-neutral-700">/</span>
            <span className="font-mono text-[12px] tracking-[0.08em] uppercase text-neutral-400">
              {role.department}
            </span>
          </div>

          <h1
            ref={headingRef}
            className="font-heading font-extrabold text-canvas overflow-hidden"
            style={{
              fontSize: 'clamp(40px, 5.5vw, 96px)',
              lineHeight: '0.92',
              letterSpacing: '-0.04em',
              maxWidth: '18ch',
            }}
          >
            {role.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 mt-6">
            {[role.type, role.mode, role.location].map((tag) => (
              <span
                key={tag}
                className="font-mono text-[11px] tracking-[0.08em] uppercase px-3 py-1 border border-neutral-700 text-neutral-400"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Apply Form */}
      <section className="bg-surface-raised section-gap" id="apply">
        <div className="container-page max-w-2xl">
          <SectionLabel>Apply</SectionLabel>
          <h2
            className="font-heading font-extrabold text-ink mb-10"
            style={{ fontSize: 'clamp(28px, 3.5vw, 48px)', lineHeight: '0.95', letterSpacing: '-0.03em' }}
          >
            Apply for {role.title}
          </h2>

          {formState === 'success' ? (
            <div className="p-8 border-2 border-lime text-center">
              <p className="font-heading font-bold text-ink text-xl mb-2">Application Received</p>
              <p className="font-body text-neutral-500 text-sm">
                We'll review your application and be in touch within a few days. Thank you for your interest in Namo Labs.
              </p>
            </div>
          ) : (
            <form
              onSubmit={async (e) => {
                e.preventDefault()
                if (!role || !isFormValid) return
                const form = e.currentTarget
                const fileInput = form.querySelector('input[type="file"]') as HTMLInputElement
                const file = fileInput?.files?.[0] || null

                // Format URL strings to ensure https:// protocol is present
                const formatUrl = (url: string) => {
                  const trimmed = url.trim()
                  if (!trimmed) return 'N/A'
                  if (/^https?:\/\//i.test(trimmed)) {
                    return trimmed
                  }
                  return `https://${trimmed}`
                }

                const formattedLinkedin = formatUrl(linkedin)
                const formattedGithub = formatUrl(github)

                const cover_letter = `Why Namo Labs:\n${whyNamo}\n\nRecent Project:\n${recentProject}\n\nLinkedIn: ${formattedLinkedin}\nGitHub: ${formattedGithub}`

                await submit({
                  file,
                  job_id: role.title,
                  full_name: fullName,
                  email,
                  phone: phone.trim(),
                  cover_letter,
                })
              }}
              className="space-y-5"
            >
              <input type="hidden" name="role" value={role.title} />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="font-mono text-[11px] tracking-[0.08em] uppercase text-neutral-500 block mb-2">
                    Full Name *
                  </label>
                  <input required value={fullName} onChange={(e) => handleFieldChange('apply_fullName', e.target.value, setFullName)} className="w-full bg-surface-card border-2 border-ink px-4 py-3 font-body text-ink text-sm focus:outline-none focus:border-lime transition-colors" placeholder="Your name" />
                </div>
                <div>
                  <label className="font-mono text-[11px] tracking-[0.08em] uppercase text-neutral-500 block mb-2 flex justify-between">
                    <span>Email *</span>
                    {emailTouched && !emailValid && <span className="text-red-500 normal-case tracking-normal">Invalid email</span>}
                  </label>
                  <input 
                    required 
                    type="email" 
                    value={email} 
                    onChange={(e) => handleFieldChange('apply_email', e.target.value, setEmail)} 
                    onBlur={() => setEmailTouched(true)}
                    className={`w-full bg-surface-card border-2 px-4 py-3 font-body text-ink text-sm focus:outline-none transition-colors ${emailTouched && !emailValid ? 'border-red-500 focus:border-red-500' : 'border-ink focus:border-lime'}`} 
                    placeholder="your@email.com" 
                  />
                </div>
              </div>

              {/* Phone Number */}
              <div>
                <label className="font-mono text-[11px] tracking-[0.08em] uppercase text-neutral-500 block mb-2">
                  Phone Number *
                </label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => handleFieldChange('apply_phone', e.target.value, setPhone)}
                  className="w-full bg-surface-card border-2 border-ink px-4 py-3 font-body text-ink text-sm focus:outline-none focus:border-lime transition-colors"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="font-mono text-[11px] tracking-[0.08em] uppercase text-neutral-500 block mb-2 flex justify-between">
                    <span>LinkedIn URL</span>
                    {linkedinTouched && !linkedinValid && <span className="text-red-500 normal-case tracking-normal">Must be a linkedin.com URL</span>}
                  </label>
                  <input 
                    type="text" 
                    value={linkedin} 
                    onChange={(e) => handleFieldChange('apply_linkedin', e.target.value, setLinkedin)} 
                    onBlur={() => setLinkedinTouched(true)}
                    className={`w-full bg-surface-card border-2 px-4 py-3 font-body text-ink text-sm focus:outline-none transition-colors ${linkedinTouched && !linkedinValid ? 'border-red-500 focus:border-red-500' : 'border-ink focus:border-lime'}`} 
                    placeholder="linkedin.com/in/..." 
                  />
                </div>
                <div>
                  <label className="font-mono text-[11px] tracking-[0.08em] uppercase text-neutral-500 block mb-2 flex justify-between">
                    <span>GitHub / Portfolio URL</span>
                    {githubTouched && !githubValid && <span className="text-red-500 normal-case tracking-normal">Must be a valid URL</span>}
                  </label>
                  <input 
                    type="text" 
                    value={github} 
                    onChange={(e) => handleFieldChange('apply_github', e.target.value, setGithub)} 
                    onBlur={() => setGithubTouched(true)}
                    className={`w-full bg-surface-card border-2 px-4 py-3 font-body text-ink text-sm focus:outline-none transition-colors ${githubTouched && !githubValid ? 'border-red-500 focus:border-red-500' : 'border-ink focus:border-lime'}`} 
                    placeholder="github.com/..." 
                  />
                </div>
              </div>

              <div>
                <label className="font-mono text-[11px] tracking-[0.08em] uppercase text-neutral-500 block mb-2 flex justify-between">
                  <span>Why Namo Labs? *</span>
                  <span className={whyNamo.length > MAX_TEXT_CHARS ? "text-red-500" : ""}>{whyNamo.length} / {MAX_TEXT_CHARS}</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={whyNamo}
                  onChange={(e) => handleFieldChange('apply_whyNamo', e.target.value, setWhyNamo)}
                  className={`w-full bg-surface-card border-2 px-4 py-3 font-body text-ink text-sm focus:outline-none transition-colors resize-none ${whyNamo.length > MAX_TEXT_CHARS ? 'border-red-500 focus:border-red-500' : 'border-ink focus:border-lime'}`}
                  placeholder="What draws you to this role and to Namo Labs specifically?"
                />
              </div>

              <div>
                <label className="font-mono text-[11px] tracking-[0.08em] uppercase text-neutral-500 block mb-2 flex justify-between">
                  <span>A Recent Project You're Proud Of *</span>
                  <span className={recentProject.length > MAX_TEXT_CHARS ? "text-red-500" : ""}>{recentProject.length} / {MAX_TEXT_CHARS}</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={recentProject}
                  onChange={(e) => handleFieldChange('apply_recentProject', e.target.value, setRecentProject)}
                  className={`w-full bg-surface-card border-2 px-4 py-3 font-body text-ink text-sm focus:outline-none transition-colors resize-none ${recentProject.length > MAX_TEXT_CHARS ? 'border-red-500 focus:border-red-500' : 'border-ink focus:border-lime'}`}
                  placeholder="Describe a technical project that shows your depth in a relevant area."
                />
              </div>

              <div>
                <label className="font-mono text-[11px] tracking-[0.08em] uppercase text-neutral-500 block mb-2">
                  Resume (PDF)
                </label>
                <input
                  type="file"
                  accept=".pdf"
                  className="w-full font-body text-sm text-neutral-600 file:font-mono file:text-[11px] file:tracking-[0.06em] file:uppercase file:border-2 file:border-ink file:bg-surface-raised file:px-4 file:py-2 file:mr-4 file:cursor-pointer hover:file:bg-surface-dark hover:file:text-canvas file:transition-colors"
                />
                <p className="font-mono text-[10px] tracking-[0.06em] uppercase text-neutral-400 mt-1">
                  PDF only, max 10MB
                </p>
              </div>

              <div className="flex items-start gap-3">
                <input required type="checkbox" id="consent" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 w-4 h-4 border-2 border-ink" />
                <label htmlFor="consent" className="font-body text-neutral-600 text-sm leading-relaxed">
                  I agree to the{' '}
                  <Link to="/privacy" target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-2 hover:text-lime transition-colors">
                    Privacy Policy
                  </Link>{' '}
                  and consent to Namo Labs processing my application data.
                </label>
              </div>

              {submitError && (
                <div className="p-4 border-2 border-red-600 bg-red-50 text-red-700 font-mono text-xs uppercase tracking-wide">
                  <span className="font-bold block mb-1">⚠ Submission Error</span>
                  {submitError}
                </div>
              )}
              <Button 
                type="submit" 
                variant="lime" 
                size="lg" 
                className={`w-full md:w-auto justify-center transition-all ${(!isFormValid || uploading || submitting) ? 'opacity-50 cursor-not-allowed grayscale' : ''}`} 
                disabled={!isFormValid || uploading || submitting}
              >
                {uploading ? 'Uploading Resume...' : submitting ? 'Submitting...' : 'Submit Application'}
              </Button>
            </form>
          )}
        </div>
      </section>
      {/* Role content */}
      <section className="bg-surface-ground section-gap border-b-2 border-neutral-300/40">
        <div className="container-page grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <div>
              <SectionLabel>Overview</SectionLabel>
              <div className="mt-6 pl-6 md:pl-8 border-l border-ink/10 hover:border-lime transition-colors duration-500">
                <p className="font-body text-ink/90" style={{ fontSize: 'clamp(18px, 1.5vw, 22px)', lineHeight: '1.75', letterSpacing: '-0.01em' }}>
                  {role.overview}
                </p>
              </div>
            </div>

            {role.responsibilities.length > 0 && (
              <div>
                <SectionLabel>Responsibilities</SectionLabel>
                <ul className="space-y-3">
                  {role.responsibilities.map((r) => (
                    <li key={r} className="flex items-start gap-3 font-body text-neutral-700 text-sm leading-relaxed">
                      <span className="shrink-0 w-4 h-4 border-2 border-lime flex items-center justify-center mt-0.5">
                        <span className="w-1.5 h-1.5 bg-lime" />
                      </span>
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {role.requirements.length > 0 && (
              <div>
                <SectionLabel>Requirements</SectionLabel>
                <ul className="space-y-3">
                  {role.requirements.map((r) => (
                    <li key={r} className="flex items-start gap-3 font-body text-neutral-700 text-sm leading-relaxed">
                      <span className="shrink-0 text-lime mt-0.5">→</span>
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {role.niceToHave.length > 0 && (
              <div>
                <SectionLabel>Nice to Have</SectionLabel>
                <ul className="space-y-3">
                  {role.niceToHave.map((r) => (
                    <li key={r} className="flex items-start gap-3 font-body text-neutral-500 text-sm leading-relaxed">
                      <span className="shrink-0 text-neutral-400 mt-0.5">+</span>
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="space-y-8">
            {role.techStack.length > 0 && (
              <div className="p-6 border-2 border-ink">
                <SectionLabel>Tech Stack</SectionLabel>
                <div className="flex flex-wrap gap-2">
                  {role.techStack.map((tech) => (
                    <span key={tech} className="font-mono text-[11px] tracking-[0.06em] uppercase px-3 py-1 bg-surface-raised border border-neutral-300 text-neutral-600">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="p-6 border-2 border-ink">
              <SectionLabel>Compensation</SectionLabel>
              <p className="font-body text-neutral-600 text-sm">{role.compensation}</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
