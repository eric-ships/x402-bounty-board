'use client';

import { AgentThought } from '@/lib/agent';
import { Bounty } from '@/lib/bounties';
import { AGENT_NAME, AGENT_WALLET } from '@/lib/bounties';

interface AgentPanelProps {
  isRunning: boolean;
  thoughts: AgentThought[];
  selectedBounty: Bounty | null;
  completedResult: string | null;
  onStart: () => void;
  onReset: () => void;
  phase: 'idle' | 'thinking' | 'requesting' | 'paying' | 'working' | 'done';
}

export default function AgentPanel({
  isRunning,
  thoughts,
  selectedBounty,
  completedResult,
  onStart,
  onReset,
  phase,
}: AgentPanelProps) {
  const phaseLabels: Record<string, string> = {
    idle: 'Idle',
    thinking: 'Analyzing bounties...',
    requesting: 'Sending HTTP request...',
    paying: 'Processing x402 payment...',
    working: 'Completing task...',
    done: 'Task complete',
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 bg-gradient-to-r from-gray-900 to-gray-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className={`w-2.5 h-2.5 rounded-full ${isRunning ? 'bg-green-400 animate-pulse' : 'bg-gray-500'}`} />
          <div>
            <p className="text-xs font-bold text-white">{AGENT_NAME}</p>
            <p className="text-[10px] font-mono text-gray-400 truncate">{AGENT_WALLET}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {phase !== 'idle' && (
            <span className="text-[10px] font-mono text-green-400 bg-green-400/10 px-2 py-0.5 rounded border border-green-400/20">
              {phaseLabels[phase] ?? phase}
            </span>
          )}
          {!isRunning && phase === 'idle' ? (
            <button
              onClick={onStart}
              className="text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg transition-colors"
            >
              Start Agent
            </button>
          ) : phase === 'done' ? (
            <button
              onClick={onReset}
              className="text-xs font-semibold bg-gray-700 hover:bg-gray-600 text-white px-3 py-1.5 rounded-lg transition-colors"
            >
              Run Again
            </button>
          ) : (
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          )}
        </div>
      </div>

      {/* Thoughts */}
      <div className="p-4 space-y-2 min-h-[120px] bg-gray-50">
        {thoughts.length === 0 ? (
          <p className="text-xs text-gray-400 italic text-center py-4">
            Agent is standing by. Click &quot;Start Agent&quot; to begin.
          </p>
        ) : (
          thoughts.map((thought, idx) => (
            <div
              key={idx}
              className="flex gap-2 items-start animate-in fade-in slide-in-from-left-2 duration-300"
            >
              <span className="text-[10px] font-mono text-gray-400 mt-0.5 shrink-0">{thought.timestamp}</span>
              <p className="text-xs text-gray-700 leading-relaxed">{thought.text}</p>
            </div>
          ))
        )}
      </div>

      {/* Selected bounty */}
      {selectedBounty && (
        <div className="px-4 py-3 border-t border-gray-100 bg-blue-50/50">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-semibold text-blue-600 uppercase tracking-wide">Selected Task</span>
          </div>
          <p className="text-xs font-medium text-gray-800">{selectedBounty.title}</p>
          <div className="flex items-center gap-1 mt-1">
            <span className="text-xs text-gray-500">Reward:</span>
            <span className="text-xs font-bold text-gray-900">{selectedBounty.reward.toFixed(2)}</span>
            <span className="text-[10px] font-semibold text-blue-600">USDC</span>
          </div>
        </div>
      )}

      {/* Result */}
      {completedResult && (
        <div className="px-4 py-3 border-t border-gray-100 bg-emerald-50/50">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-[10px] font-semibold text-emerald-700 uppercase tracking-wide">Task Output</span>
          </div>
          <div className="bg-white rounded-lg border border-emerald-200 p-3">
            <p className="text-xs text-gray-700 leading-relaxed whitespace-pre-wrap">{completedResult}</p>
          </div>
          <div className="mt-2 flex items-center gap-1">
            <span className="text-[10px] text-emerald-600 font-medium">Payment confirmed</span>
            <span className="text-[10px] text-gray-400">via x402 on Base</span>
          </div>
        </div>
      )}
    </div>
  );
}
