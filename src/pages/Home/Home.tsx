import { lazy, Suspense } from 'react'
import SEOHead from '../../components/shared/SEOHead'
import Hero from '../../components/home/Hero'
import FeaturedServices from '../../components/home/FeaturedServices'
import ResearchPreview from '../../components/home/ResearchPreview'
import Leadership from '../../components/home/Leadership'
import FinalCTA from '../../components/home/FinalCTA'
import LinkedInSection from '../../components/home/LinkedInSection'

const WhatWeDeliver = lazy(() => import('../../components/home/WhatWeDeliver'))
const ProductsPreview = lazy(() => import('../../components/home/ProductsPreview'))


const BASE_URL = 'https://www.namolabs.in'

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${BASE_URL}/#organization`,
  name: 'Namo Labs',
  legalName: 'Namo Labs',
  url: BASE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${BASE_URL}/logo.svg`,
    width: 200,
    height: 60,
  },
  image: `${BASE_URL}/og-image.png`,
  description:
    'Namo Labs is a deep-tech engineering firm at the intersection of blockchain, cryptography, AI, and quantum computing. We build production-grade infrastructure for the next era of computing.',
  foundingDate: '2023',
  foundingLocation: {
    '@type': 'Place',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Chennai',
      addressRegion: 'Tamil Nadu',
      addressCountry: 'IN',
    },
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Chennai',
    addressRegion: 'Tamil Nadu',
    addressCountry: 'IN',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'namojperiakumar@gmail.com',
    contactType: 'customer support',
    availableLanguage: 'English',
  },
  founder: {
    '@type': 'Person',
    name: 'Namoj Periakumar',
    url: 'https://www.linkedin.com/in/namoj-periakumar-7abb86313/',
    jobTitle: 'Founder',
  },
  knowsAbout: [
    'Blockchain Engineering',
    'Applied Cryptography',
    'Post-Quantum Cryptography',
    'Zero-Knowledge Proofs',
    'Artificial Intelligence',
    'Machine Learning',
    'Quantum Computing',
    'Embedded Systems',
    'Smart Contract Development',
    'DeFi Protocol Engineering',
  ],
  sameAs: [
    'https://www.linkedin.com/company/namo-labs/',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Deep-Tech Engineering Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI/ML Development' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Blockchain & Web3 Engineering' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Applied Cryptography' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Quantum Computing Consulting' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Embedded Systems & IoT' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Full-Stack & Mobile Engineering' } },
    ],
  },
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${BASE_URL}/#website`,
  url: BASE_URL,
  name: 'Namo Labs',
  description: 'Deep-tech engineering firm specializing in blockchain, AI, cryptography, and quantum computing.',
  publisher: { '@id': `${BASE_URL}/#organization` },
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${BASE_URL}/services?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
}

export default function Home() {
  return (
    <>
      <SEOHead
        title="Namo Labs — Deep-Tech Engineering Firm | Blockchain, AI, Cryptography & Quantum"
        description="Namo Labs is a deep-tech engineering firm specializing in blockchain, AI/ML, applied cryptography, and quantum computing. Production-grade systems engineered for the frontier of computing."
        canonicalPath="/"
        structuredData={[organizationSchema, websiteSchema]}
        keywords="deep-tech engineering firm, blockchain development company, AI ML development India, post-quantum cryptography services, zero-knowledge proof development, smart contract audit, quantum computing consulting, cryptographic engineering"
      />
      <Hero />
      <Suspense fallback={<div className="min-h-[50vh] bg-surface-dark" />}>
        <WhatWeDeliver />
      </Suspense>
      <FeaturedServices />
      <Suspense fallback={<div className="min-h-[50vh] bg-surface-dark" />}>
        <ProductsPreview />
      </Suspense>
      <ResearchPreview />
      <Leadership />
      <LinkedInSection />
      <FinalCTA />
    </>
  )
}

