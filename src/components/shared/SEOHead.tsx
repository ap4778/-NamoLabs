import { Helmet } from 'react-helmet-async'

const BASE_URL = 'https://www.namolabs.in'
const SITE_NAME = 'Namo Labs'
const DEFAULT_DESCRIPTION =
  'Namo Labs is a deep-tech engineering firm specializing in blockchain, AI/ML, applied cryptography, and quantum computing. Production-grade systems for the frontier of computing.'
const DEFAULT_OG_IMAGE = `${BASE_URL}/og-image.png`

export interface BreadcrumbItem {
  name: string
  path: string
}

interface SEOHeadProps {
  /** Page title — will be suffixed with "| Namo Labs" unless it already contains the brand name */
  title?: string
  description?: string
  /** Path only, e.g. "/services/ai-ml-development" */
  canonicalPath?: string
  ogImage?: string
  /** Valid JSON-LD structured data object — rendered as application/ld+json */
  structuredData?: Record<string, unknown> | Record<string, unknown>[]
  /** Set to "noindex, nofollow" for admin / legal pages you don't want indexed */
  robots?: string
  /** Optional keywords string for content pages */
  keywords?: string
  /** Breadcrumb items for BreadcrumbList schema — auto-generates from array */
  breadcrumbs?: BreadcrumbItem[]
  /** Open Graph article type for blog/glossary pages */
  ogType?: 'website' | 'article'
}

function buildBreadcrumbSchema(breadcrumbs: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: BASE_URL + '/',
      },
      ...breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 2,
        name: crumb.name,
        item: BASE_URL + crumb.path,
      })),
    ],
  }
}

export default function SEOHead({
  title,
  description = DEFAULT_DESCRIPTION,
  canonicalPath = '/',
  ogImage = DEFAULT_OG_IMAGE,
  structuredData,
  robots = 'index, follow',
  keywords,
  breadcrumbs,
  ogType = 'website',
}: SEOHeadProps) {
  const fullTitle = title
    ? title.includes(SITE_NAME)
      ? title
      : `${title} | ${SITE_NAME}`
    : SITE_NAME

  const canonicalUrl = `${BASE_URL}${canonicalPath}`

  // Merge structured data + breadcrumb schema into an array
  const allStructuredData: Record<string, unknown>[] = []
  if (structuredData) {
    if (Array.isArray(structuredData)) {
      allStructuredData.push(...structuredData)
    } else {
      allStructuredData.push(structuredData)
    }
  }
  if (breadcrumbs && breadcrumbs.length > 0) {
    allStructuredData.push(buildBreadcrumbSchema(breadcrumbs))
  }

  const structuredDataJson = allStructuredData.length > 0
    ? JSON.stringify(allStructuredData.length === 1 ? allStructuredData[0] : allStructuredData)
    : null

  const ogImageAlt = `${SITE_NAME} — ${title ?? 'Deep-Tech Engineering'}`

  return (
    <Helmet>
      {/* Primary */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />
      <meta name="author" content="Namo Labs" />
      <link rel="canonical" href={canonicalUrl} />
      <link rel="alternate" hrefLang="x-default" href={canonicalUrl} />
      <link rel="alternate" hrefLang="en" href={canonicalUrl} />
      {keywords && <meta name="keywords" content={keywords} />}

      {/* Open Graph */}
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={ogImageAlt} />
      <meta property="og:locale" content="en_US" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@namolabs" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={ogImageAlt} />

      {/* Structured Data */}
      {structuredDataJson && (
        <script type="application/ld+json">{structuredDataJson}</script>
      )}
    </Helmet>
  )
}

