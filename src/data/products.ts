export type ProductStatus = 'live' | 'in-development' | 'coming-soon'

export interface Product {
  slug: string
  name: string
  shortName: string
  tagline: string
  description: string
  status: ProductStatus
  externalUrl?: string
  domain: string
  capabilities?: string[]
  techStack?: string[]
}

export const PRODUCTS: Product[] = [
  {
    slug: 'qscl',
    name: 'Quantum-Safe Communication Layer',
    shortName: 'QSCL',
    tagline: 'Post-quantum secure communication infrastructure for enterprise and developer use.',
    description:
      'QSCL is a production-ready post-quantum communication layer that replaces classical TLS with quantum-resistant primitives. Drop-in compatible with existing stacks. Designed for organizations preparing for the cryptographically relevant quantum computer.',
    status: 'live',
    externalUrl: 'https://qsclnamolabs.vercel.app/',
    domain: 'Quantum / Cryptography',
  },
  {
    slug: 'dafs',
    name: 'Digital Asset Forensics Suite',
    shortName: 'DAFS',
    tagline: 'On-chain intelligence and forensics tooling for digital asset investigation.',
    description:
      'DAFS is an advanced, multi-layered intelligence platform designed to analyze blockchain transaction flows, detect illicit financial activity, and provide actionable insights for investigators. Built on a microservice architecture combining a Graph Neural Network engine, deterministic rule-based detection, and an AI investigator copilot.',
    status: 'in-development',
    domain: 'Blockchain / Compliance',
    capabilities: [
      'Multi-chain transaction graph traversal (Bitcoin, Ethereum, Solana)',
      'Address clustering and entity resolution',
      'Risk scoring with configurable policy rules',
      'VASP identification and counterparty mapping',
      'Automated suspicious activity report (SAR) generation',
      'API access for compliance workflow integration',
    ],
    techStack: ['React', 'Node.js', 'Python', 'FastAPI', 'PyTorch', 'Neo4j', 'MongoDB', 'Kafka', 'PostgreSQL', 'Zustand'],
  },
  {
    slug: 'product-3',
    name: 'Coming Soon',
    shortName: '???',
    tagline: 'The next frontier. Details disclosed soon.',
    description: 'A third product is in early definition. Stay tuned.',
    status: 'coming-soon',
    domain: 'TBD',
  },
]
