import { Link } from 'react-router-dom'
import { SEO_SOLUTIONS } from '../../data/seo-solutions'

const FOOTER_COLS = [
  {
    heading: 'Company',
    links: [
      { to: '/about',   label: 'About' },
      { to: '/careers', label: 'Careers' },
      { to: '/contact', label: 'Contact' },
    ],
  },
  {
    heading: 'Capabilities',
    links: [
      { to: '/services', label: 'Services' },
      { to: '/research', label: 'Research' },
      { to: '/products', label: 'Products' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { to: '/privacy', label: 'Privacy Policy' },
      { to: '/terms',   label: 'Terms of Service' },
      { to: '/cookies', label: 'Cookie Policy' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-surface-dark border-t-2 border-neutral-700">
      <div className="container-page py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="inline-flex items-center gap-3 mb-5 group">
              <img src="/logo.svg" alt="Namo Labs Logo" className="w-10 h-10 bg-white p-1.5 rounded-sm group-hover:opacity-80 transition-opacity" />
              <span className="font-label text-canvas tracking-label mt-1">NAMO LABS</span>
            </Link>
            <p className="font-body text-sm text-neutral-400 leading-relaxed max-w-xs">
              Deep-tech infrastructure firm at the intersection of blockchain, cryptography, AI, and quantum.
            </p>
            <p className="font-body text-xs text-neutral-500 leading-relaxed max-w-xs mt-4">
              <strong>Note:</strong> We are Namo Labs Deep-Tech Engineering. If you are looking for the Namo Labs Financial Research and Crypto Intelligence platform, please visit <a href="https://namolabs.org" target="_blank" rel="noopener noreferrer" className="underline hover:text-neutral-300">namolabs.org</a>.
            </p>
          </div>

          {FOOTER_COLS.map(({ heading, links }) => (
            <div key={heading}>
              <span className="font-label text-neutral-400 tracking-label text-xs block mb-4">{heading}</span>
              <ul className="space-y-3">
                {links.map(({ to, label }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="font-body text-sm text-neutral-300 hover:text-canvas transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Programmatic SEO Sitemap Column */}
          <div>
            <span className="font-label text-neutral-400 tracking-label text-xs block mb-4">Enterprise Solutions</span>
            <ul className="space-y-3">
              {SEO_SOLUTIONS.slice(0, 4).map((solution) => (
                <li key={solution.slug}>
                  <Link
                    to={`/solutions/${solution.slug}`}
                    className="font-body text-sm text-neutral-300 hover:text-canvas transition-colors"
                  >
                    {solution.keyword}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-caption text-neutral-400">
            &copy; {new Date().getFullYear()} Namo Labs. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/namolabs"
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-xs tracking-label text-neutral-400 hover:text-canvas transition-colors"
            >
              GITHUB
            </a>
            <a
              href="https://linkedin.com/company/namolabs"
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-xs tracking-label text-neutral-400 hover:text-canvas transition-colors"
            >
              LINKEDIN
            </a>
            <a
              href="https://x.com/namolabs"
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-xs tracking-label text-neutral-400 hover:text-canvas transition-colors"
            >
              X
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
