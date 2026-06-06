/**
 * vite-plugin-seo-meta.ts
 *
 * A lightweight Vite plugin that injects per-route <title>, <meta description>,
 * and <link rel="canonical"> directly into HTML at build time.
 *
 * Since NamoLabs is a Vite SPA, Google sees the raw HTML shell before JS runs.
 * This plugin generates a separate index.html entry for every route, each
 * pre-filled with the correct meta tags — no Puppeteer, no SSR complexity.
 *
 * How it works:
 *   1. At build end, copies dist/index.html for each route.
 *   2. Injects the correct <title>, <meta name="description">, <link rel="canonical">
 *      and the Service JSON-LD schema into each copy.
 *   3. Vercel's rewrites serve the correct HTML file for each path.
 */

import { resolve } from 'path'
import { readFileSync, writeFileSync, mkdirSync } from 'fs'
import type { Plugin } from 'vite'

const BASE_URL = 'https://www.namolabs.in'

interface RouteMeta {
  title: string
  description: string
  schema?: object
}

const ROUTE_META: Record<string, RouteMeta> = {
  '/': {
    title: 'Namo Labs — Deep-Tech Engineering Firm | Blockchain, AI, Cryptography & Quantum',
    description: 'Namo Labs is a deep-tech engineering firm specializing in blockchain, AI/ML, applied cryptography, and quantum computing. Production-grade systems for the frontier of computing.',
  },
  '/about': {
    title: 'About Namo Labs | Deep-Tech Engineering Leadership',
    description: 'Learn about Namo Labs, our team, and our mission to build next-generation cryptographic, AI, and distributed systems infrastructure.',
  },
  '/services': {
    title: 'Engineering Services | Blockchain, AI, Cryptography & Quantum — Namo Labs',
    description: 'Namo Labs delivers expert deep-tech engineering services: blockchain & Web3, AI/ML, applied cryptography, quantum computing, embedded systems, and full-stack development.',
  },
  '/services/ai-ml-development': {
    title: 'Machine Intelligence Services | LLM, RAG, AI Agents — Namo Labs',
    description: 'Autonomous architectures and deterministic ML infrastructure. LLM fine-tuning, RAG systems, multi-agent orchestration, and AI inference optimization.',
  },
  '/services/blockchain-web3': {
    title: 'Distributed Systems Engineering | Blockchain, L2, Smart Contracts — Namo Labs',
    description: 'Mission-critical distributed systems and unexploitable smart contracts. L2 rollups, DeFi protocols, cross-chain bridges, and DAO tooling.',
  },
  '/services/cryptographic-engineering': {
    title: 'Applied Cryptography Services | ZK Proofs, PQC, MPC — Namo Labs',
    description: 'High-assurance cryptography, ZK proofs, and post-quantum transitions. zk-SNARKs, zk-STARKs, MPC, FHE, and PQC migration services.',
  },
  '/services/quantum-computing': {
    title: 'Quantum Architecture Services | QKD, Post-Quantum — Namo Labs',
    description: 'Quantum-native algorithm design and cryptographic threat modeling. QKD protocols, post-quantum migration, and quantum-classical hybrid systems.',
  },
  '/services/embedded-systems-iot': {
    title: 'Embedded Systems & IoT Engineering | HSM, Firmware — Namo Labs',
    description: 'Bare-metal firmware and deeply integrated hardware orchestration. RTOS integration, HSM programming, IoT fleet management, and edge AI inference.',
  },
  '/services/full-stack-mobile-development': {
    title: 'Full-Stack & Mobile Engineering | React, Next.js, React Native — Namo Labs',
    description: 'High-velocity full-stack engineering and native cross-platform applications. React, Next.js, React Native, Go, and cloud infrastructure.',
  },
  '/services/research-collaborations': {
    title: 'Deep-Tech Research Collaborations | Cryptography, AI, Quantum — Namo Labs',
    description: 'Exploring the frontier of computational capability. Novel cryptographic protocol design, AI alignment research, and quantum feasibility studies.',
  },
  '/services/custom-engineering': {
    title: 'Custom Engineering Services | First-Principles Systems — Namo Labs',
    description: 'Unconventional engineering for mathematically hard problems. Protocol design, high-performance systems, and cross-disciplinary AI + cryptography projects.',
  },
  '/products': {
    title: 'Deep-Tech Products | QSCL, DAFS — Namo Labs',
    description: 'Namo Labs builds proprietary deep-tech products at the frontier of quantum-safe cryptography and decentralized AI systems.',
  },
  '/products/qscl': {
    title: 'QSCL — Quantum-Safe Cryptographic Layer | Namo Labs',
    description: 'A post-quantum cryptographic infrastructure layer providing quantum-resistant key exchange and digital signatures for enterprise systems.',
  },
  '/products/dafs': {
    title: 'DAFS — Decentralized AI Federated System | Namo Labs',
    description: 'A privacy-preserving federated AI training infrastructure with cryptographic guarantees for enterprise data consortiums.',
  },
  '/research': {
    title: 'Research | Cryptography, AI Alignment, Quantum — Namo Labs',
    description: 'Namo Labs research publications and technical reports covering cryptographic protocol design, AI alignment, and quantum threat modeling.',
  },
  '/careers': {
    title: 'Careers at Namo Labs | Deep-Tech Engineering Jobs',
    description: 'Join Namo Labs. We hire elite cryptographic engineers, AI researchers, and distributed systems architects. Open roles in blockchain, AI, and quantum engineering.',
  },
  '/contact': {
    title: 'Contact Namo Labs | Engage Our Engineering Team',
    description: 'Get in touch with Namo Labs. 24-hour callback. No commitment required for the initial call. Reach us for deep-tech engineering, research, and product inquiries.',
  },
  '/glossary': {
    title: 'Deep-Tech Glossary | Cryptography, Blockchain, Quantum Terms — Namo Labs',
    description: 'Comprehensive glossary of deep-tech terms including zero-knowledge proofs, post-quantum cryptography, layer-2 blockchain, and more — by Namo Labs.',
  },
  '/solutions/zero-knowledge-proof-infrastructure': {
    title: 'Zero-Knowledge Proof Infrastructure Development | Namo Labs',
    description: 'High-assurance ZK protocol engineering for privacy-preserving verification. We design and deploy zk-SNARKs and zk-STARKs for financial and enterprise infrastructure.',
  },
  '/solutions/enterprise-blockchain-architecture': {
    title: 'Enterprise Blockchain Architecture & L2 Scaling | Namo Labs',
    description: 'Mission-critical distributed ledger systems and L2 rollups for enterprise consortiums. Custom blockchain infrastructure at enterprise speed.',
  },
  '/solutions/post-quantum-cryptography-migration': {
    title: 'Post-Quantum Cryptography Migration Services | Namo Labs',
    description: 'Quantum-resistant defensive architecture for the post-RSA era. We assess, design, and implement CRYSTALS-Kyber and other PQC algorithms into legacy systems.',
  },
  '/solutions/hardware-security-module-integration': {
    title: 'Hardware Security Module (HSM) Integration Services | Namo Labs',
    description: 'Custom HSM firmware and secure enclave engineering for cryptographic key isolation. Bare-metal security for high-value transactional systems.',
  },
}

function injectMeta(html: string, path: string, meta: RouteMeta): string {
  const canonical = `${BASE_URL}${path}`

  // Replace title
  html = html.replace(
    /<title>[^<]*<\/title>/,
    `<title>${meta.title}</title>`
  )

  // Replace default description
  html = html.replace(
    /<meta name="description" content="[^"]*"/,
    `<meta name="description" content="${meta.description}"`
  )

  // Replace canonical
  html = html.replace(
    /<link rel="canonical" href="[^"]*"/,
    `<link rel="canonical" href="${canonical}"`
  )

  // Replace hreflang
  html = html.replace(
    /<link rel="alternate" hrefLang="x-default" href="[^"]*"/,
    `<link rel="alternate" hrefLang="x-default" href="${canonical}"`
  )
  html = html.replace(
    /<link rel="alternate" hrefLang="en" href="[^"]*"/,
    `<link rel="alternate" hrefLang="en" href="${canonical}"`
  )

  // Inject og:title, og:description, og:url, twitter:title, twitter:description
  html = html.replace(
    /(<meta property="og:title" content=")[^"]*(")/,
    `$1${meta.title}$2`
  )
  html = html.replace(
    /(<meta property="og:description" content=")[^"]*(")/,
    `$1${meta.description}$2`
  )
  html = html.replace(
    /(<meta property="og:url" content=")[^"]*(")/,
    `$1${canonical}$2`
  )
  html = html.replace(
    /(<meta name="twitter:title" content=")[^"]*(")/,
    `$1${meta.title}$2`
  )
  html = html.replace(
    /(<meta name="twitter:description" content=")[^"]*(")/,
    `$1${meta.description}$2`
  )

  return html
}

export default function seoMetaPlugin(): Plugin {
  return {
    name: 'vite-plugin-seo-meta',
    apply: 'build',
    closeBundle() {
      const distDir = resolve(process.cwd(), 'dist')

      let baseHtml: string
      try {
        baseHtml = readFileSync(resolve(distDir, 'index.html'), 'utf-8')
      } catch {
        console.warn('[seo-meta] dist/index.html not found — skipping prerender')
        return
      }

      let count = 0
      for (const [path, meta] of Object.entries(ROUTE_META)) {
        if (path === '/') continue // index.html already exists for root

        const injected = injectMeta(baseHtml, path, meta)
        const segments = path.split('/').filter(Boolean)
        const dir = resolve(distDir, ...segments)

        mkdirSync(dir, { recursive: true })
        writeFileSync(resolve(dir, 'index.html'), injected, 'utf-8')
        count++
      }

      // Also update root index.html in-place
      const rootInjected = injectMeta(baseHtml, '/', ROUTE_META['/'])
      writeFileSync(resolve(distDir, 'index.html'), rootInjected, 'utf-8')

      console.log(`[seo-meta] ✅ Pre-injected meta tags into ${count + 1} routes`)
    },
  }
}
