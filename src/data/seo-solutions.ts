import type { Domain } from './services'

export interface SEOSolution {
  slug: string
  keyword: string
  domain: Domain
  industry: string
  title: string
  tagline: string
  description: string
  problem: string
  solution: string
}

export const SEO_SOLUTIONS: SEOSolution[] = [
  {
    slug: 'zero-knowledge-proof-infrastructure',
    keyword: 'Zero-Knowledge Proof Infrastructure',
    domain: 'cryptography',
    industry: 'Financial & Enterprise',
    title: 'Zero-Knowledge Proof Infrastructure Development',
    tagline: 'High-assurance ZK protocol engineering for privacy-preserving verification.',
    description: 'We design and deploy zero-knowledge proof (ZKP) systems including zk-SNARKs and zk-STARKs. We enable untrusting parties to verify computation without exposing underlying data.',
    problem: 'Traditional cryptographic models expose sensitive payload data during verification, creating regulatory and security bottlenecks for modern financial and enterprise infrastructure.',
    solution: 'Our cryptographic engineers integrate zero-knowledge circuits directly into your tech stack, ensuring mathematical certainty of execution while maintaining absolute data privacy.'
  },
  {
    slug: 'enterprise-blockchain-architecture',
    keyword: 'Enterprise Blockchain Architecture',
    domain: 'blockchain',
    industry: 'Enterprise & Logistics',
    title: 'Enterprise Blockchain Architecture & L2 Scaling',
    tagline: 'Mission-critical distributed ledger systems and L2 rollups.',
    description: 'Beyond standard smart contracts. We architect high-throughput private ledgers and optimistic/ZK rollup infrastructures tailored for enterprise consortiums.',
    problem: 'Public chains lack the privacy and throughput required for enterprise use, while traditional databases lack the immutable trust mechanisms required for multi-party operations.',
    solution: 'We bridge the gap by deploying custom L2 solutions and permissioned blockchain architectures that provide cryptographic immutability at enterprise speed.'
  },
  {
    slug: 'post-quantum-cryptography-migration',
    keyword: 'Post-Quantum Cryptography Migration',
    domain: 'quantum',
    industry: 'Defense & Critical Infrastructure',
    title: 'Post-Quantum Cryptography (PQC) Migration Services',
    tagline: 'Quantum-resistant defensive architecture for the post-RSA era.',
    description: 'We assess, design, and implement post-quantum cryptographic algorithms (like CRYSTALS-Kyber) into legacy systems to defend against "Harvest Now, Decrypt Later" quantum attacks.',
    problem: 'Shor\'s algorithm on a sufficiently powerful quantum computer will break RSA and ECC encryption, leaving current critical infrastructure completely exposed.',
    solution: 'We execute a phased PQC migration, integrating quantum-safe signature schemes and key encapsulation mechanisms without disrupting current operations.'
  },
  {
    slug: 'hardware-security-module-integration',
    keyword: 'Hardware Security Module Integration',
    domain: 'embedded',
    industry: 'FinTech & Hardware',
    title: 'Custom Hardware Security Module (HSM) Integration',
    tagline: 'Deeply embedded firmware and secure enclave orchestration.',
    description: 'Software that controls the physical layer. We engineer real-time OS integrations and HSM firmware for cryptographic key generation and secure transaction signing.',
    problem: 'Software-only key management is vulnerable to memory scraping and OS-level exploits, unacceptable for high-value transactional systems.',
    solution: 'We build bare-metal firmware that isolates cryptographic operations within secure enclaves (HSMs), ensuring keys never leave the physical boundary of the chip.'
  }
]
