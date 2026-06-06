export interface TeamMember {
  name: string
  title: string
  bio: string
  expertise: string[]
  linkedIn?: string
}

export const LEADERSHIP: TeamMember[] = [
  {
    name: 'Namoj Periakumar',
    title: 'Founder & CEO',
    bio: 'Builder at the intersection of cryptography, blockchain, and systems engineering. Founded Namo Labs to solve hard infrastructure problems. Passionate about post-quantum preparedness.',
    expertise: [],
    linkedIn: 'https://www.linkedin.com/in/namoj-periakumar-7abb86313/',
  },
  /*
  {
    name: 'Co-founder',
    title: 'Co-founder & CTO',
    bio: 'Deep expertise in AI systems and quantum computing research. Leads Namo Labs\' technical vision across research and product engineering.',
    expertise: ['AI / ML Systems', 'Quantum Algorithms', 'Research', 'Infrastructure'],
  },
  */
]
