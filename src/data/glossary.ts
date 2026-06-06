export interface GlossaryTerm {
  slug: string
  term: string
  shortDefinition: string
  fullDefinition: string
  whyItMatters: string
  howNamoAppliesIt: string
  relatedServiceSlug?: string
  relatedServiceName?: string
  relatedTermSlugs?: string[]
  keywords: string
  faqs: { question: string; answer: string }[]
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    slug: 'post-quantum-cryptography',
    term: 'Post-Quantum Cryptography',
    shortDefinition: 'Cryptographic algorithms designed to resist attacks from quantum computers.',
    fullDefinition:
      'Post-quantum cryptography (PQC) refers to cryptographic algorithms that are secure against attacks by both classical and quantum computers. Current widely-deployed algorithms — such as RSA, ECDSA, and Diffie-Hellman — rely on mathematical problems (integer factorization and discrete logarithm) that a sufficiently powerful quantum computer running Shor\'s algorithm could solve efficiently. PQC algorithms rely on mathematical problems believed to be hard for both classical and quantum computers, such as lattice problems (CRYSTALS-Kyber, Dilithium), hash-based signatures (SPHINCS+), and code-based cryptography. NIST finalized the first PQC standards in 2024.',
    whyItMatters:
      'Organizations that handle sensitive data with long-term confidentiality requirements (financial records, medical data, government secrets) face a "harvest now, decrypt later" threat — adversaries can collect encrypted data today and decrypt it once quantum computers become capable. Migrations to PQC algorithms must begin years before quantum computers become cryptographically relevant.',
    howNamoAppliesIt:
      'Namo Labs designs and implements post-quantum migrations for enterprise systems. We assess your current cryptographic inventory, identify RSA/ECC dependencies, and deliver a phased migration roadmap using NIST-standardized algorithms (CRYSTALS-Kyber for key encapsulation, Dilithium for digital signatures). We also built QSCL — a production-ready post-quantum communication layer.',
    relatedServiceSlug: 'cryptographic-engineering',
    relatedServiceName: 'Applied Cryptography',
    relatedTermSlugs: ['quantum-key-distribution', 'homomorphic-encryption'],
    keywords:
      'post-quantum cryptography, PQC, quantum-safe encryption, CRYSTALS-Kyber, Dilithium, NIST PQC, quantum computer threat, cryptographic migration',
    faqs: [
      {
        question: 'What is post-quantum cryptography?',
        answer:
          'Post-quantum cryptography (PQC) is a class of cryptographic algorithms designed to be secure against attacks from quantum computers. Unlike RSA or elliptic curve cryptography, PQC algorithms rely on mathematical problems that quantum computers cannot solve efficiently.',
      },
      {
        question: 'When should organizations start migrating to post-quantum cryptography?',
        answer:
          'Organizations should start their PQC migration assessment now. The migration process takes years, and adversaries are already harvesting encrypted data to decrypt later ("harvest now, decrypt later"). NIST finalized PQC standards in 2024, making it the right time to begin.',
      },
      {
        question: 'Which post-quantum algorithms are recommended?',
        answer:
          'NIST standardized CRYSTALS-Kyber (ML-KEM) for key encapsulation, CRYSTALS-Dilithium (ML-DSA) for digital signatures, and SPHINCS+ (SLH-DSA) as a hash-based signature alternative. FALCON (FN-DSA) is also standardized for compact signatures.',
      },
      {
        question: 'Does Namo Labs offer post-quantum cryptography services?',
        answer:
          'Yes. Namo Labs provides PQC readiness assessments, migration roadmaps, and implementation services using NIST-standardized algorithms. We also developed QSCL, a production-ready post-quantum communication layer.',
      },
    ],
  },
  {
    slug: 'zero-knowledge-proof',
    term: 'Zero-Knowledge Proof',
    shortDefinition: 'A cryptographic method that proves a statement is true without revealing why it is true.',
    fullDefinition:
      'A zero-knowledge proof (ZKP) is a cryptographic protocol that allows one party (the prover) to convince another party (the verifier) that a statement is true, without revealing any information beyond the truth of the statement itself. For example, a ZKP can prove that you know a password without revealing the password, or that a transaction is valid without disclosing the transaction amounts. Modern ZKP systems include zk-SNARKs (Groth16, PLONK), zk-STARKs, and Bulletproofs. They are foundational to Layer 2 blockchain scalability (ZK rollups), privacy-preserving finance, and identity systems.',
    whyItMatters:
      'ZKPs enable privacy and scalability simultaneously — two properties that traditionally conflict. In blockchain, ZK rollups can process thousands of transactions off-chain and post a single validity proof on-chain, dramatically improving throughput. In finance and healthcare, ZKPs enable compliance verification (proving solvency, proving age) without exposing underlying data.',
    howNamoAppliesIt:
      'Namo Labs designs and implements zero-knowledge proof systems for privacy-preserving verification, ZK rollup integration, and on-chain compliance. We work with circom, gnark, and Groth16/PLONK proof systems depending on the application requirements.',
    relatedServiceSlug: 'cryptographic-engineering',
    relatedServiceName: 'Applied Cryptography',
    relatedTermSlugs: ['layer-2-blockchain', 'post-quantum-cryptography'],
    keywords:
      'zero-knowledge proof, ZKP, zk-SNARK, zk-STARK, PLONK, Groth16, ZK rollup, privacy-preserving computation, cryptographic proof',
    faqs: [
      {
        question: 'What is a zero-knowledge proof?',
        answer:
          'A zero-knowledge proof is a cryptographic method where one party proves to another that a statement is true without revealing any information beyond the truth of the statement. It enables privacy and verification simultaneously.',
      },
      {
        question: 'What are the main types of zero-knowledge proof systems?',
        answer:
          'The main ZKP systems are zk-SNARKs (Groth16, PLONK — compact proofs, fast verification), zk-STARKs (transparent setup, quantum-resistant but larger proofs), and Bulletproofs (no trusted setup, used in confidential transactions).',
      },
      {
        question: 'How are zero-knowledge proofs used in blockchain?',
        answer:
          'In blockchain, ZKPs power ZK rollups (Layer 2 scaling solutions like zkSync, StarkNet) and privacy protocols (Zcash, Tornado Cash). They allow batching thousands of transactions into a single proof, dramatically reducing on-chain costs.',
      },
      {
        question: 'Can Namo Labs build a zero-knowledge proof system for my project?',
        answer:
          'Yes. Namo Labs designs and implements ZKP systems for specific applications — including private verification, ZK rollup integration, and compliance proofs. We work with circom, gnark, and multiple proof backends.',
      },
    ],
  },
  {
    slug: 'smart-contract-audit',
    term: 'Smart Contract Audit',
    shortDefinition: 'A systematic security review of blockchain smart contract code to identify vulnerabilities before deployment.',
    fullDefinition:
      'A smart contract audit is a formal security review of smart contract source code, conducted by specialized engineers before deployment to a blockchain network. Because smart contracts are immutable once deployed and often control significant value, vulnerabilities can lead to catastrophic and irreversible losses. An audit typically involves manual code review, automated static analysis, fuzzing, and formal verification. Common vulnerabilities found include reentrancy attacks, integer overflow/underflow, access control flaws, flash loan vulnerabilities, oracle manipulation, and front-running exploits.',
    whyItMatters:
      'Over $3 billion was lost to smart contract exploits in 2022 alone. Unlike traditional software, smart contract bugs cannot be patched post-deployment without complex upgrade mechanisms. A rigorous audit before mainnet deployment is essential for any protocol controlling meaningful value.',
    howNamoAppliesIt:
      'Namo Labs conducts smart contract audits for EVM-based contracts (Solidity), Solana programs (Rust), and Move-based contracts. Our audit process combines automated analysis (Slither, Mythril), manual expert review, and a comprehensive report with severity ratings and remediation guidance.',
    relatedServiceSlug: 'blockchain-web3',
    relatedServiceName: 'Distributed Systems Engineering',
    relatedTermSlugs: ['zero-knowledge-proof', 'layer-2-blockchain'],
    keywords:
      'smart contract audit, blockchain security audit, Solidity audit, EVM audit, DeFi security, reentrancy attack, smart contract vulnerability, blockchain audit firm',
    faqs: [
      {
        question: 'What is a smart contract audit?',
        answer:
          'A smart contract audit is a professional security review of blockchain smart contract code before deployment. It identifies vulnerabilities that could lead to fund loss or protocol exploitation.',
      },
      {
        question: 'Why is a smart contract audit necessary?',
        answer:
          'Smart contracts are immutable once deployed. Any vulnerability can be exploited and losses are typically irreversible. Audits are essential for any protocol managing user funds or critical state.',
      },
      {
        question: 'What does a smart contract audit include?',
        answer:
          'A thorough audit includes: automated static analysis, manual line-by-line code review by expert engineers, economic/game theory analysis, formal verification where appropriate, and a written report with severity ratings (Critical/High/Medium/Low) and remediation guidance.',
      },
      {
        question: 'Does Namo Labs provide smart contract audits?',
        answer:
          'Yes. Namo Labs audits EVM smart contracts (Solidity), Solana programs (Rust), and Move contracts. Our process combines Slither, Mythril, and deep manual review by engineers with blockchain security expertise.',
      },
    ],
  },
  {
    slug: 'multi-party-computation',
    term: 'Multi-Party Computation (MPC)',
    shortDefinition: 'A cryptographic technique enabling multiple parties to jointly compute a function over their private inputs without revealing those inputs to each other.',
    fullDefinition:
      'Multi-Party Computation (MPC) is a subfield of cryptography that enables a group of parties to collectively compute a function of their private inputs, such that no individual party learns anything beyond the final output. Classic examples include secure auctions (bidders compute the winner without revealing individual bids) and distributed private key management (no single party ever holds the full key). Modern MPC protocols include SPDZ, GGMP, and threshold signature schemes like FROST and MuSig2. MPC is increasingly deployed in custody solutions, blockchain key management, and privacy-preserving machine learning.',
    whyItMatters:
      'MPC eliminates single points of failure in key management. For digital asset custody, MPC wallets remove the risk of a single compromised key leading to total fund loss. For privacy-preserving analytics, MPC enables multiple organizations to collaborate on sensitive data (medical, financial) without any party seeing the raw data of another.',
    howNamoAppliesIt:
      'Namo Labs designs and implements MPC protocols for distributed key management, threshold signature schemes, and privacy-preserving data collaboration. We have built production MPC systems using FROST and MuSig2 for blockchain custody applications.',
    relatedServiceSlug: 'cryptographic-engineering',
    relatedServiceName: 'Applied Cryptography',
    relatedTermSlugs: ['post-quantum-cryptography', 'homomorphic-encryption'],
    keywords:
      'multi-party computation, MPC, secure computation, threshold signature, FROST, MuSig2, distributed key management, MPC wallet, privacy-preserving computation',
    faqs: [
      {
        question: 'What is multi-party computation (MPC)?',
        answer:
          'MPC is a cryptographic technique that lets multiple parties compute a shared function over their private inputs without any party revealing their input to others. It enables collaboration on sensitive data without centralized trust.',
      },
      {
        question: 'How is MPC used in blockchain and digital assets?',
        answer:
          'MPC is used for threshold signature schemes — splitting a private key across multiple parties so that no single party can sign transactions alone. This powers MPC wallets and institutional custody solutions without the risks of single-key storage.',
      },
      {
        question: 'What is the difference between MPC and multi-signature (multisig)?',
        answer:
          'Multisig requires multiple on-chain signatures and is visible on the blockchain. MPC generates a single valid signature from a threshold of parties without any on-chain footprint. MPC is more flexible and private than traditional multisig.',
      },
    ],
  },
  {
    slug: 'homomorphic-encryption',
    term: 'Homomorphic Encryption',
    shortDefinition: 'A form of encryption that allows computation on encrypted data without decrypting it first.',
    fullDefinition:
      'Homomorphic encryption (HE) is a cryptographic technique that allows computations to be performed directly on encrypted data, producing an encrypted result that, when decrypted, matches the result of the same computation performed on the plaintext. Partially homomorphic encryption (PHE) supports either addition or multiplication. Fully homomorphic encryption (FHE) supports both, enabling arbitrary computation on encrypted data. Modern FHE schemes include TFHE, CKKS (for approximate arithmetic), BGV, and BFV. While computationally expensive, FHE is rapidly improving in performance and is increasingly viable for real-world applications.',
    whyItMatters:
      'Homomorphic encryption is the "holy grail" of data privacy — it allows a cloud provider, ML model, or third-party service to process your data without ever seeing it in plaintext. Use cases include: privacy-preserving machine learning inference, encrypted database queries, GDPR-compliant cloud analytics, and medical data processing without patient data exposure.',
    howNamoAppliesIt:
      'Namo Labs implements homomorphic encryption solutions for use cases where data must remain encrypted throughout processing. We work with concrete FHE frameworks (Microsoft SEAL, OpenFHE, TFHE-rs) and advise on scheme selection based on performance vs. precision tradeoffs.',
    relatedServiceSlug: 'cryptographic-engineering',
    relatedServiceName: 'Applied Cryptography',
    relatedTermSlugs: ['multi-party-computation', 'post-quantum-cryptography'],
    keywords:
      'homomorphic encryption, FHE, fully homomorphic encryption, CKKS, TFHE, BGV, encrypted computation, privacy-preserving ML, homomorphic encryption services',
    faqs: [
      {
        question: 'What is homomorphic encryption?',
        answer:
          'Homomorphic encryption lets you perform computations on encrypted data without decrypting it first. The result, when decrypted, equals what you would get if you had computed on the raw data.',
      },
      {
        question: 'What is the difference between partial and fully homomorphic encryption?',
        answer:
          'Partially homomorphic encryption (PHE) supports only one operation (addition or multiplication). Fully homomorphic encryption (FHE) supports both, enabling any arbitrary computation on encrypted data.',
      },
      {
        question: 'Is fully homomorphic encryption practical for production use?',
        answer:
          'FHE has historically been too slow for most use cases, but performance has improved dramatically. Modern schemes like TFHE offer sub-second latency for simple operations. It is now viable for specific use cases like encrypted ML inference and private database queries.',
      },
    ],
  },
  {
    slug: 'quantum-key-distribution',
    term: 'Quantum Key Distribution (QKD)',
    shortDefinition: 'A method of distributing encryption keys using the principles of quantum mechanics, guaranteeing information-theoretic security.',
    fullDefinition:
      'Quantum Key Distribution (QKD) is a secure communication method that uses principles of quantum mechanics to distribute cryptographic keys between parties. Unlike classical key exchange (which relies on computational hardness), QKD provides information-theoretic security — any attempt to intercept the key exchange disturbs the quantum states and is detectable by the communicating parties. The most well-known protocol is BB84. QKD requires specialized hardware (quantum channels and single-photon detectors) and is currently deployed in government and defense networks. It is distinct from and complementary to post-quantum cryptography.',
    whyItMatters:
      'QKD is the only key exchange method with security that does not depend on computational assumptions — it is secure even against unlimited computational power, including quantum computers. For the highest-assurance scenarios (government, defense, critical infrastructure), QKD provides a future-proof key establishment layer.',
    howNamoAppliesIt:
      'Namo Labs conducts QKD feasibility studies, protocol design, and simulation for organizations evaluating quantum-secure communication infrastructure. We also advise on the integration of QKD with post-quantum cryptographic systems for defense-in-depth.',
    relatedServiceSlug: 'quantum-computing',
    relatedServiceName: 'Quantum Architecture',
    relatedTermSlugs: ['post-quantum-cryptography', 'multi-party-computation'],
    keywords:
      'quantum key distribution, QKD, BB84 protocol, quantum cryptography, information-theoretic security, quantum communication, quantum-safe networking',
    faqs: [
      {
        question: 'What is quantum key distribution (QKD)?',
        answer:
          'QKD is a method of distributing cryptographic keys using quantum mechanical properties. Any eavesdropping attempt disturbs the quantum states and is detectable, making it theoretically unbreakable regardless of computational power.',
      },
      {
        question: 'How is QKD different from post-quantum cryptography?',
        answer:
          'PQC replaces classical algorithms with quantum-resistant ones — it runs on classical hardware and is a software upgrade. QKD requires specialized quantum hardware (photon sources, quantum channels) and provides information-theoretic rather than computational security. They are complementary.',
      },
      {
        question: 'Is QKD practical for enterprise use today?',
        answer:
          'QKD is currently practical for high-security government and defense networks over limited distances. Enterprise deployment is growing but requires significant infrastructure investment. Post-quantum cryptography is the more practical near-term solution for most enterprises.',
      },
    ],
  },
  {
    slug: 'layer-2-blockchain',
    term: 'Layer 2 Blockchain',
    shortDefinition: 'A secondary network built on top of a base blockchain that improves scalability while inheriting its security.',
    fullDefinition:
      'A Layer 2 (L2) blockchain is a separate network that processes transactions off-chain and periodically settles state on a base-layer blockchain (Layer 1) such as Ethereum. L2 networks dramatically increase transaction throughput and reduce fees while inheriting the security guarantees of the underlying L1. The major L2 architectures are: Optimistic Rollups (Arbitrum, Optimism — assume transactions are valid, use fraud proofs), ZK Rollups (zkSync, StarkNet, Scroll — use cryptographic validity proofs), and State Channels (Lightning Network on Bitcoin). ZK rollups are considered the long-term scaling solution due to their cryptographic finality.',
    whyItMatters:
      'Ethereum processes ~15-30 transactions per second (TPS) on L1. L2 networks can process thousands of TPS at a fraction of the cost, making decentralized applications viable at scale. For DeFi protocols, NFT platforms, and enterprise blockchain applications, L2 deployment is now often the default choice.',
    howNamoAppliesIt:
      'Namo Labs engineers L2 integration and deployment for DeFi protocols and enterprise blockchain systems. We handle Arbitrum and Optimism deployments, cross-chain messaging, ZK rollup integration, and bridge security.',
    relatedServiceSlug: 'blockchain-web3',
    relatedServiceName: 'Distributed Systems Engineering',
    relatedTermSlugs: ['zero-knowledge-proof', 'smart-contract-audit'],
    keywords:
      'Layer 2 blockchain, L2, ZK rollup, optimistic rollup, Arbitrum, Optimism, zkSync, StarkNet, blockchain scalability, Ethereum Layer 2',
    faqs: [
      {
        question: 'What is a Layer 2 blockchain?',
        answer:
          'A Layer 2 (L2) is a network built on top of a Layer 1 blockchain (like Ethereum) that processes transactions off-chain and submits compressed or proven results back to L1. This dramatically increases throughput and reduces fees.',
      },
      {
        question: 'What is the difference between ZK rollups and optimistic rollups?',
        answer:
          'Optimistic rollups (Arbitrum, Optimism) assume transactions are valid and use fraud proofs to challenge invalid ones — they have a ~7-day withdrawal delay. ZK rollups (zkSync, StarkNet) generate cryptographic validity proofs for every batch — they offer immediate finality but are more compute-intensive to generate proofs.',
      },
      {
        question: 'Should I deploy my DeFi protocol on Layer 1 or Layer 2?',
        answer:
          'For most DeFi applications, Layer 2 is now the preferred deployment target. L2 fees are 10-100x lower than Ethereum mainnet, and major L2s like Arbitrum and Optimism have battle-tested security and large liquidity. Namo Labs can help you choose the right L2 and handle the deployment.',
      },
    ],
  },
  {
    slug: 'retrieval-augmented-generation',
    term: 'Retrieval-Augmented Generation (RAG)',
    shortDefinition: 'An AI architecture that enhances large language model responses by retrieving relevant documents from a knowledge base at inference time.',
    fullDefinition:
      'Retrieval-Augmented Generation (RAG) is an AI architecture that combines the generative capabilities of large language models (LLMs) with a retrieval system that fetches relevant documents from a knowledge base before generating a response. Instead of relying solely on knowledge baked into model weights during training, a RAG system retrieves up-to-date, domain-specific documents at inference time and provides them as context to the LLM. This significantly reduces hallucination, improves factual accuracy, and allows LLMs to be grounded in proprietary data without expensive fine-tuning. RAG systems typically use vector embeddings and semantic search (FAISS, Pinecone, Weaviate) for retrieval.',
    whyItMatters:
      'LLMs hallucinate — they generate plausible-sounding but incorrect information. RAG grounds LLM responses in verified documents, dramatically reducing hallucination rates. For enterprise AI applications (customer support, legal research, technical documentation, compliance Q&A), RAG is the standard architecture for production deployment.',
    howNamoAppliesIt:
      'Namo Labs designs and deploys production RAG architectures for enterprise customers. We handle the full stack: document ingestion pipelines, chunking strategies, embedding models, vector database selection, retrieval optimization, re-ranking, and LLM integration with prompt engineering. We have deployed RAG systems on proprietary document corpora with 50,000+ documents.',
    relatedServiceSlug: 'ai-ml-development',
    relatedServiceName: 'Machine Intelligence',
    relatedTermSlugs: [],
    keywords:
      'retrieval augmented generation, RAG, LLM, vector database, semantic search, FAISS, Pinecone, AI hallucination, enterprise AI, RAG architecture',
    faqs: [
      {
        question: 'What is retrieval-augmented generation (RAG)?',
        answer:
          'RAG is an AI architecture that enhances LLM responses by fetching relevant documents from a knowledge base at inference time. Instead of relying on training data alone, the model receives retrieved context to ground its answers.',
      },
      {
        question: 'How does RAG reduce AI hallucination?',
        answer:
          'Without RAG, an LLM generates answers from its training data, which can be outdated or incomplete — leading to hallucinations. With RAG, the model is anchored to retrieved documents from your knowledge base, significantly reducing incorrect or invented information.',
      },
      {
        question: 'What is the difference between RAG and fine-tuning?',
        answer:
          'Fine-tuning updates the model weights to incorporate new knowledge — it is expensive and requires retraining when data changes. RAG keeps the base model static and retrieves fresh data at inference time — it is cheaper, more flexible, and keeps information current.',
      },
      {
        question: 'Does Namo Labs build RAG systems?',
        answer:
          'Yes. Namo Labs designs and deploys production RAG architectures including document ingestion, embedding pipelines, vector database integration (FAISS, Pinecone, Weaviate), re-ranking, and LLM integration. We have deployed enterprise RAG systems on proprietary document corpora.',
      },
    ],
  },
]

export const GLOSSARY_CATEGORIES = [
  { name: 'Cryptography', slugs: ['post-quantum-cryptography', 'zero-knowledge-proof', 'multi-party-computation', 'homomorphic-encryption', 'quantum-key-distribution'] },
  { name: 'Blockchain & Web3', slugs: ['smart-contract-audit', 'layer-2-blockchain'] },
  { name: 'Artificial Intelligence', slugs: ['retrieval-augmented-generation'] },
]
