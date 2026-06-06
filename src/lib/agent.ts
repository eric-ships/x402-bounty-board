import { Bounty, AGENT_NAME, AGENT_WALLET } from './bounties';

export interface X402Step {
  direction: 'outbound' | 'inbound';
  label: string;
  detail: string;
  status: 'pending' | 'active' | 'done' | 'error';
  timestamp: string;
}

export interface AgentThought {
  text: string;
  timestamp: string;
}

export interface PaymentRecord {
  id: string;
  agentName: string;
  bountyId: number;
  bountyTitle: string;
  amount: number;
  txHash: string;
  timestamp: string;
  status: 'confirmed';
}

export function buildX402Trace(bounty: Bounty): X402Step[] {
  const now = new Date();
  const ts = (offsetMs: number) =>
    new Date(now.getTime() + offsetMs).toISOString().split('T')[1].slice(0, 12);

  return [
    {
      direction: 'outbound',
      label: `→ GET ${bounty.endpoint}`,
      detail: `Host: bounty-board.xyz\nAccept: application/json\nUser-Agent: ${AGENT_NAME}/1.0`,
      status: 'pending',
      timestamp: ts(0),
    },
    {
      direction: 'inbound',
      label: `← 402 Payment Required`,
      detail: `{\n  "x402Version": 1,\n  "accepts": [{\n    "scheme": "exact",\n    "network": "base",\n    "maxAmountRequired": "${bounty.reward}",\n    "asset": "USDC",\n    "payTo": "${bounty.paymentAddress}"\n  }]\n}`,
      status: 'pending',
      timestamp: ts(120),
    },
    {
      direction: 'outbound',
      label: `→ GET ${bounty.endpoint} [+Payment]`,
      detail: `X-PAYMENT: eJy1kM1qwzAQhF9... [signed proof]\nFrom: ${AGENT_WALLET}\nAmount: ${bounty.reward} USDC\nNetwork: base-mainnet`,
      status: 'pending',
      timestamp: ts(890),
    },
    {
      direction: 'inbound',
      label: `← 200 OK`,
      detail: `{\n  "taskId": ${bounty.id},\n  "status": "completed",\n  "result": "<agent output>",\n  "settlement": "confirmed"\n}`,
      status: 'pending',
      timestamp: ts(1100),
    },
  ];
}

export function generateTxHash(): string {
  const chars = '0123456789abcdef';
  let hash = '0x';
  for (let i = 0; i < 64; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)];
  }
  return hash;
}

export function buildPaymentRecord(bounty: Bounty): PaymentRecord {
  return {
    id: `pay_${Date.now()}_${bounty.id}`,
    agentName: AGENT_NAME,
    bountyId: bounty.id,
    bountyTitle: bounty.title,
    amount: bounty.reward,
    txHash: generateTxHash(),
    timestamp: new Date().toISOString(),
    status: 'confirmed',
  };
}
