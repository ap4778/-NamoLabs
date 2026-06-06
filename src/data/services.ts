export type Domain = 'blockchain' | 'cryptography' | 'ai' | 'quantum' | 'saas' | 'custom' | 'mobile' | 'embedded'

export interface Service {
  slug: string
  title: string
  shortTitle: string
  domain: Domain
  tagline: string
  overview: string
  capabilities: string[]
  engagements: string[]
  techStack: string[]
}

export const DOMAIN_COLORS: Record<Domain, string> = {
  blockchain: '#9D95FF',
  cryptography: '#FF6BDF',
  ai: '#00BAE2',
  quantum: '#FF8709',
  saas: '#8FD400',
  custom: '#8FD400',
  mobile: '#FF3B30',
  embedded: '#5856D6',
}

export const DOMAIN_LABELS: Record<Domain, string> = {
  blockchain: 'Blockchain',
  cryptography: 'Cryptography',
  ai: 'AI / ML',
  quantum: 'Quantum',
  saas: 'SaaS',
  custom: 'Custom Eng',
  mobile: 'Mobile & Web',
  embedded: 'Embedded',
}

export const SERVICES: Service[] = [
  {
    slug: 'ai-ml-development',
    title: 'Machine Intelligence',
    shortTitle: 'Machine Intelligence',
    domain: 'ai',
    tagline: 'Autonomous architectures and deterministic ML infrastructure.',
    overview:
      'We strip the hallucination from AI. Specializing in highly constrained, production-ready inference engines, bespoke RAG architectures, and fine-tuned proprietary models. We engineer for low latency, hardened security, and zero-bullshit business impact.',
    capabilities: [
      'LLM fine-tuning and RLHF pipelines (GPT, Claude, Llama, Mistral)',
      'RAG system design and production deployment',
      'AI calling agents and voice-native integrations',
      'WhatsApp & multi-channel AI chatbot deployment',
      'Multi-agent orchestration and autonomous workflow engineering',
      'Computer vision and multimodal AI systems',
      'AI inference optimization and latency engineering',
      'AI integration APIs and SDK development',
    ],
    engagements: [
      'Customer-facing WhatsApp AI agent with internal RAG',
      'Voice-based AI calling agent for automated outreach',
      'Enterprise RAG system on proprietary document corpus',
      'LLM fine-tuning for domain-specific code generation',
    ],
    techStack: ['Python', 'PyTorch', 'Transformers', 'LangChain', 'LlamaIndex', 'FastAPI', 'Ray', 'CUDA'],
  },
  {
    slug: 'blockchain-web3',
    title: 'Distributed Systems Engineering',
    shortTitle: 'Distributed Systems',
    domain: 'blockchain',
    tagline: 'Mission-critical distributed systems and unexploitable smart contracts.',
    overview:
      'Beyond the hype cycle. We engineer protocol-level blockchain architecture, high-throughput L2 networks, and mathematically sound smart contracts. When millions in TVL are at stake, we deliver ruthless security and zero downtime.',
    capabilities: [
      'Smart contract design, development & audit (EVM, Solana, Move)',
      'Layer 2 / rollup integration (Arbitrum, Optimism, ZK rollups)',
      'DeFi protocol engineering (AMMs, lending, staking, vaults)',
      'NFT and tokenization infrastructure',
      'Cross-chain bridges and messaging protocols',
      'On-chain data indexing and subgraph development',
      'Wallet integration and account abstraction (ERC-4337)',
      'DAO tooling and governance frameworks',
    ],
    engagements: [
      'DeFi protocol from architecture to mainnet deployment',
      'Smart contract audit and hardening for existing protocol',
      'L2 migration for enterprise blockchain system',
      'Token launch infrastructure (vesting, distribution, staking)',
    ],
    techStack: ['Solidity', 'Rust', 'Move', 'Hardhat', 'Foundry', 'The Graph', 'ethers.js', 'viem', 'wagmi'],
  },
  {
    slug: 'cryptographic-engineering',
    title: 'Applied Cryptography',
    shortTitle: 'Applied Cryptography',
    domain: 'cryptography',
    tagline: 'High-assurance cryptography, ZK proofs, and post-quantum transitions.',
    overview:
      'For systems where failure is catastrophic. We design and deploy zero-knowledge protocols, multi-party computation (MPC), and post-quantum defensive architecture. Cryptography executed with uncompromising precision.',
    capabilities: [
      'Post-quantum cryptography (CRYSTALS-Kyber, Dilithium, FALCON, SPHINCS+)',
      'Zero-knowledge proof system design (zk-SNARKs, zk-STARKs, Groth16, PLONK)',
      'Secure multi-party computation (MPC) protocols',
      'Fully homomorphic encryption (FHE) implementation',
      'Threshold signature schemes (FROST, MuSig2)',
      'Custom cryptographic protocol design and analysis',
      'Cryptographic audit and formal security review',
      'Quantum-safe migration consulting for existing systems',
    ],
    engagements: [
      'PQC migration assessment and implementation roadmap',
      'ZK proof system for privacy-preserving verification',
      'MPC protocol for distributed key management',
      'Cryptographic audit of existing protocol',
    ],
    techStack: ['Rust', 'C/C++', 'Python', 'circom', 'gnark', 'liboqs', 'OpenSSL', 'Go'],
  },
  {
    slug: 'quantum-computing',
    title: 'Quantum Architecture',
    shortTitle: 'Quantum Architecture',
    domain: 'quantum',
    tagline: 'Quantum-native algorithm design and cryptographic threat modeling.',
    overview:
      'Bridging theoretical physics with applied engineering. We build quantum-resistant defense systems and explore quantum-classical hybrid architectures. Real-world readiness for the post-RSA era.',
    capabilities: [
      'Quantum algorithm design and implementation (Qiskit, Cirq, PennyLane)',
      'Quantum cryptanalysis and threat modeling',
      'Quantum key distribution (QKD) protocol engineering',
      'Post-quantum migration advisory and implementation',
      'Quantum-classical hybrid system development',
      'Quantum simulation for optimization problems',
      'Quantum error correction design and analysis',
      'Quantum readiness assessment for enterprises',
    ],
    engagements: [
      'Quantum readiness assessment for financial institution',
      'QKD protocol design and simulation',
      'Hybrid quantum-classical optimization for logistics',
      'Post-quantum migration roadmap for enterprise PKI',
    ],
    techStack: ['Qiskit', 'Cirq', 'PennyLane', 'Python', 'Q#', 'Rust', 'liboqs', 'OpenSSL'],
  },
  {
    slug: 'embedded-systems-iot',
    title: 'Embedded Systems & IoT',
    shortTitle: 'Embedded Systems',
    domain: 'embedded',
    tagline: 'Bare-metal firmware and deeply integrated hardware orchestration.',
    overview:
      'Software that controls the physical layer. We engineer real-time OS integrations, hardware security modules (HSMs), and industrial-grade IoT architectures. No overhead, just pure execution at the silicon level.',
    capabilities: [
      'Firmware development and RTOS integration',
      'Hardware Security Module (HSM) and secure enclave programming',
      'IoT device orchestration and fleet management',
      'Low-power device optimization and protocol design',
      'Cryptographic hardware integration',
      'Embedded Linux and custom kernel module development',
      'Edge computing and on-device AI inference',
      'Industrial automation systems',
    ],
    engagements: [
      'Custom firmware for biometric security devices',
      'Hardware security module (HSM) integration for fintech',
      'On-device AI inference pipeline for edge cameras',
      'Secure over-the-air (OTA) update system for IoT fleet',
    ],
    techStack: ['C', 'C++', 'Rust', 'Embedded Linux', 'FreeRTOS', 'Zephyr', 'ARM Cortex', 'Yocto'],
  },
  {
    slug: 'full-stack-mobile-development',
    title: 'Full-Stack & Mobile Engineering',
    shortTitle: 'Full-Stack & Mobile',
    domain: 'mobile',
    tagline: 'High-velocity full-stack engineering and native cross-platform applications.',
    overview:
      'We build the platforms that run modern businesses. From ultra-responsive React Native mobile applications to high-concurrency cloud infrastructure. Architected for speed, built for scale, and designed without compromise.',
    capabilities: [
      'Full-stack web application engineering (React, Next.js, Node, Python, Go)',
      'Native and cross-platform mobile apps (React Native, iOS, Android)',
      'Real-time data pipeline and event-driven system engineering',
      'Security-first product design (auth, RBAC, audit trails)',
      'WhatsApp Business API and messaging integrations',
      'API and SDK design for developer-facing products',
      'DevOps and infrastructure (AWS, GCP, Kubernetes, Terraform)',
      'Compliance engineering (SOC 2, GDPR, HIPAA-adjacent)',
    ],
    engagements: [
      'Greenfield full-stack SaaS from zero to production launch',
      'Cross-platform mobile application with real-time sync',
      'AI-powered web app with LLM + traditional backend',
      'Enterprise portal with complex RBAC and audit requirements',
    ],
    techStack: ['React', 'Next.js', 'React Native', 'TypeScript', 'Go', 'Python', 'PostgreSQL', 'Redis', 'AWS'],
  },
  {
    slug: 'research-collaborations',
    title: 'Research Collaborations',
    shortTitle: 'Research Collabs',
    domain: 'custom',
    tagline: 'Deep-tech feasibility studies and novel protocol research.',
    overview:
      'Exploring the absolute frontier of computational capability. We execute aggressive, deeply scoped research into AI alignment, cryptographic protocol design, and theoretical vulnerabilities. Delivered as working prototypes and rigorous mathematical specifications.',
    capabilities: [
      'Novel cryptographic protocol design and analysis',
      'Blockchain consensus and MEV research',
      'Post-quantum threat modeling and migration research',
      'AI alignment and LLM safety research',
      'Quantum algorithm feasibility studies',
      'Academic literature synthesis and state-of-the-art reviews',
      'Technical due diligence for deep-tech acquisitions',
      'Standards body contribution support',
    ],
    engagements: [
      'Feasibility study: ZK rollup for healthcare data privacy',
      'Protocol design: threshold signature for custody provider',
      'Research report: PQC readiness in financial infrastructure',
      'Benchmarking study: LLM inference costs at enterprise scale',
    ],
    techStack: ['Domain-specific', 'Academic toolchains', 'Simulation frameworks', 'LaTeX / reports'],
  },
  {
    slug: 'custom-engineering',
    title: 'Custom Engineering',
    shortTitle: 'Custom Engineering',
    domain: 'custom',
    tagline: 'Unconventional engineering for mathematically hard problems.',
    overview:
      'When standard solutions fail, we build from first principles. We take on the projects others reject—high-latency constraints, hybrid cryptographic/AI networks, and unprecedented scale. If the math is hard, we want it.',
    capabilities: [
      'Protocol design and low-level systems programming',
      'High-performance and latency-critical systems',
      'Cryptographic hardware integration and HSM work',
      'Cross-disciplinary projects (e.g., AI + cryptography, blockchain + quantum)',
      'Technical architecture advisory for CTO / VP Eng',
      'Systems audit and threat modelling',
      'Legacy system modernization with security focus',
      'Bespoke SDK and developer tooling',
    ],
    engagements: [
      'Custom hardware security module (HSM) integration',
      'Ultra-low-latency trading infrastructure with cryptographic guarantees',
      'Cross-chain + AI hybrid protocol',
      'Bespoke security audit for novel architecture',
    ],
    techStack: ['Rust', 'C/C++', 'Go', 'Assembly (selective)', 'FPGA', 'Custom'],
  },
]

export const FEATURED_SERVICES = SERVICES.slice(0, 6)
