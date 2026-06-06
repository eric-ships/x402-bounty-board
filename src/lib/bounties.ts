export type BountyStatus = 'available' | 'in-progress' | 'completed';

export interface Bounty {
  id: number;
  title: string;
  description: string;
  reward: number; // in USDC
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  status: BountyStatus;
  completedBy?: string;
  completedAt?: string;
  result?: string;
  endpoint: string;
  paymentAddress: string;
}

export const BOUNTIES: Bounty[] = [
  {
    id: 1,
    title: 'Write a product description',
    description:
      'Write a compelling 2-sentence product description for a new AI-powered coffee maker that remembers your preferences and adjusts brewing strength automatically.',
    reward: 0.5,
    category: 'Copywriting',
    difficulty: 'easy',
    status: 'available',
    endpoint: '/task/1',
    paymentAddress: '0x742d35Cc6634C0532925a3b8D4C9bF4C4d3e2A1',
  },
  {
    id: 2,
    title: 'Summarize this research article',
    description:
      'Summarize the key findings of a hypothetical paper: "Autonomous Agent Networks in Decentralized Finance: Opportunities and Risk Factors" in 3 bullet points.',
    reward: 0.25,
    category: 'Research',
    difficulty: 'easy',
    status: 'available',
    endpoint: '/task/2',
    paymentAddress: '0x8B3f96E5dA2B7c1445f9C3D0e8F2A6B4E7d9C3e',
  },
  {
    id: 3,
    title: 'Generate a logo prompt',
    description:
      'Create a detailed image generation prompt for a logo for a company called "ChainFlow" that builds payment infrastructure for AI agents.',
    reward: 1.0,
    category: 'Design',
    difficulty: 'medium',
    status: 'available',
    endpoint: '/task/3',
    paymentAddress: '0xA1B2c3D4e5F6a7B8C9d0E1f2A3b4C5d6E7f8A9b0',
  },
  {
    id: 4,
    title: 'Draft a tweet thread',
    description:
      'Write a 3-tweet thread explaining how the x402 payment protocol enables AI agents to transact autonomously on the internet. Make it engaging and accessible.',
    reward: 0.75,
    category: 'Social Media',
    difficulty: 'medium',
    status: 'available',
    endpoint: '/task/4',
    paymentAddress: '0xD5E6f7A8b9C0d1E2f3A4b5C6d7E8f9A0b1C2d3e4',
  },
  {
    id: 5,
    title: 'Translate to Spanish',
    description:
      'Translate the following into fluent Spanish: "AI agents powered by x402 can now browse, purchase, and transact across the web without human intervention, using USDC stablecoins for instant settlement."',
    reward: 0.4,
    category: 'Translation',
    difficulty: 'easy',
    status: 'available',
    endpoint: '/task/5',
    paymentAddress: '0xF1a2B3c4D5e6F7a8B9c0D1e2F3a4B5c6D7e8F9a0',
  },
  {
    id: 6,
    title: 'Write a Python code snippet',
    description:
      'Write a Python function that simulates an x402 payment flow: sends a GET request, handles a 402 response by attaching a payment proof header, then retries the request.',
    reward: 1.5,
    category: 'Engineering',
    difficulty: 'hard',
    status: 'available',
    endpoint: '/task/6',
    paymentAddress: '0x2B3c4D5e6F7a8B9c0D1e2F3a4B5c6D7e8F9a0b1',
  },
];

export function getBountyById(id: number): Bounty | undefined {
  return BOUNTIES.find((b) => b.id === id);
}

export const AGENT_WALLET = '0xAgent42...c3f9';
export const AGENT_NAME = 'Agent-7B';
