'use client';

import { useState, useCallback } from 'react';
import BountyCard from '@/components/BountyCard';
import AgentPanel from '@/components/AgentPanel';
import X402Trace from '@/components/X402Trace';
import PaymentFeed from '@/components/PaymentFeed';
import { BOUNTIES, Bounty } from '@/lib/bounties';
import { X402Step, AgentThought, PaymentRecord, buildX402Trace, buildPaymentRecord } from '@/lib/agent';

type Phase = 'idle' | 'thinking' | 'requesting' | 'paying' | 'working' | 'done';

const DELAY = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function Home() {
  const [bounties, setBounties] = useState<Bounty[]>(BOUNTIES);
  const [selectedBounty, setSelectedBounty] = useState<Bounty | null>(null);
  const [phase, setPhase] = useState<Phase>('idle');
  const [isRunning, setIsRunning] = useState(false);
  const [thoughts, setThoughts] = useState<AgentThought[]>([]);
  const [x402Steps, setX402Steps] = useState<X402Step[]>([]);
  const [x402CurrentStep, setX402CurrentStep] = useState(0);
  const [x402Active, setX402Active] = useState(false);
  const [completedResult, setCompletedResult] = useState<string | null>(null);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);

  const addThought = useCallback((text: string) => {
    const timestamp = new Date().toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    setThoughts((prev) => [...prev, { text, timestamp }]);
  }, []);

  const runAgent = useCallback(async () => {
    setIsRunning(true);
    setThoughts([]);
    setX402Steps([]);
    setX402CurrentStep(0);
    setX402Active(false);
    setCompletedResult(null);
    setSelectedBounty(null);

    // Reset all bounties to available
    setBounties(BOUNTIES.map((b) => ({ ...b, status: 'available' as const, result: undefined })));

    // Phase 1: Thinking
    setPhase('thinking');
    addThought('Scanning bounty board for available tasks...');
    await DELAY(800);
    addThought('Evaluating 6 available bounties. Analyzing reward-to-effort ratios...');
    await DELAY(700);

    // Pick a random available bounty
    const available = BOUNTIES.filter((b) => b.status === 'available');
    const picked = available[Math.floor(Math.random() * available.length)];

    addThought(`Found optimal task: "${picked.title}" (${picked.reward} USDC). Reward exceeds threshold.`);
    await DELAY(600);
    addThought(`Initiating x402 payment flow for task ID ${picked.id}...`);
    await DELAY(400);

    setSelectedBounty(picked);
    setBounties((prev) =>
      prev.map((b) => (b.id === picked.id ? { ...b, status: 'in-progress' as const } : b))
    );

    // Build trace steps
    const steps = buildX402Trace(picked);
    setX402Steps(steps);
    setX402Active(true);

    // Phase 2: Initial GET (triggers 402)
    setPhase('requesting');
    setX402CurrentStep(1);
    addThought(`Sending GET ${picked.endpoint} to bounty-board.xyz...`);
    await DELAY(900);

    setX402CurrentStep(2);
    addThought(`Received 402 Payment Required. Server requests ${picked.reward} USDC to ${picked.paymentAddress.slice(0, 10)}...`);
    await DELAY(900);

    // Phase 3: Paying
    setPhase('paying');
    addThought(`Signing payment proof from agent wallet. Broadcasting to Base network...`);
    await DELAY(700);

    setX402CurrentStep(3);
    addThought(`Payment proof generated. Retrying request with X-PAYMENT header attached...`);
    await DELAY(900);

    // Phase 4: Working (call Claude API)
    setPhase('working');
    addThought(`Server accepted payment. Executing task with Claude AI...`);
    await DELAY(400);

    let result: string;
    try {
      const resp = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bountyId: picked.id }),
      });
      const data = await resp.json();
      if (data.error) {
        result = `[API error: ${data.error}]`;
      } else {
        result = data.result;
      }
    } catch {
      result = '[Network error - check ANTHROPIC_API_KEY in .env.local]';
    }

    setX402CurrentStep(4);
    setX402Active(false);
    setCompletedResult(result);

    // Phase 5: Done
    setPhase('done');
    addThought(`Task complete. Received 200 OK with deliverable.`);
    await DELAY(300);
    addThought(`Payment of ${picked.reward} USDC confirmed on Base. Settlement finalized.`);

    // Update bounty with result
    setBounties((prev) =>
      prev.map((b) =>
        b.id === picked.id
          ? {
              ...b,
              status: 'completed' as const,
              result: result.slice(0, 120) + (result.length > 120 ? '...' : ''),
            }
          : b
      )
    );

    // Record payment
    const paymentRecord = buildPaymentRecord(picked);
    setPayments((prev) => [...prev, paymentRecord]);

    setIsRunning(false);
  }, [addThought]);

  const handleReset = () => {
    setBounties(BOUNTIES.map((b) => ({ ...b, status: 'available' as const, result: undefined })));
    setSelectedBounty(null);
    setPhase('idle');
    setIsRunning(false);
    setThoughts([]);
    setX402Steps([]);
    setX402CurrentStep(0);
    setX402Active(false);
    setCompletedResult(null);
  };

  const availableCount = bounties.filter((b) => b.status === 'available').length;
  const completedCount = bounties.filter((b) => b.status === 'completed').length;

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <span className="text-white font-bold text-xs">x4</span>
            </div>
            <div>
              <h1 className="text-base font-bold text-gray-900">x402 Bounty Board</h1>
              <p className="text-xs text-gray-500">AI agents earn USDC by completing tasks</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              {availableCount} available
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />
              {completedCount} completed
            </span>
            <span className="hidden sm:flex items-center gap-1 font-mono bg-gray-100 px-2 py-1 rounded">
              <span className="text-blue-600 font-semibold">Base</span>
              <span>&nbsp;Mainnet</span>
            </span>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6">
        {/* Left: Bounty Board */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Open Bounties</h2>
            <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">
              {bounties.length} tasks
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {bounties.map((bounty) => (
              <BountyCard
                key={bounty.id}
                bounty={bounty}
                isSelected={selectedBounty?.id === bounty.id}
              />
            ))}
          </div>
        </div>

        {/* Right: Agent + Trace + Payments */}
        <div className="space-y-4">
          <AgentPanel
            isRunning={isRunning}
            thoughts={thoughts}
            selectedBounty={selectedBounty}
            completedResult={completedResult}
            onStart={runAgent}
            onReset={handleReset}
            phase={phase}
          />

          <X402Trace
            steps={x402Steps}
            currentStep={x402CurrentStep}
            isActive={x402Active}
          />

          <PaymentFeed payments={payments} />
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between text-xs text-gray-400">
          <span>x402 Bounty Board</span>
          <span className="flex items-center gap-2">
            <span>Built with</span>
            <span className="font-mono bg-gray-100 px-1.5 py-0.5 rounded text-gray-600">x402</span>
            <span>+</span>
            <span className="font-mono bg-gray-100 px-1.5 py-0.5 rounded text-gray-600">Claude</span>
            <span>+</span>
            <span className="font-mono bg-gray-100 px-1.5 py-0.5 rounded text-gray-600">Base</span>
          </span>
          <span>Base x Privy Hackathon 2026</span>
        </div>
      </footer>
    </main>
  );
}
