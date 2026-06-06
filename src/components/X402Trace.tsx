'use client';

import { X402Step } from '@/lib/agent';

interface X402TraceProps {
  steps: X402Step[];
  currentStep: number;
  isActive: boolean;
}

export default function X402Trace({ steps, currentStep, isActive }: X402TraceProps) {
  if (!isActive && steps.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-gray-950 p-4">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 rounded-full bg-gray-600" />
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">x402 Protocol Trace</h3>
        </div>
        <div className="text-center py-6">
          <p className="text-gray-600 text-xs font-mono">Waiting for agent activity...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-gray-700 bg-gray-950 p-4">
      <div className="flex items-center gap-2 mb-4">
        <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-green-400 animate-pulse' : 'bg-gray-500'}`} />
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">x402 Protocol Trace</h3>
        {isActive && (
          <span className="ml-auto text-xs text-green-400 font-mono">LIVE</span>
        )}
      </div>

      <div className="space-y-3">
        {steps.map((step, idx) => {
          const isDone = idx < currentStep;
          const isCurrentActive = idx === currentStep - 1 && isActive;
          const isPending = idx >= currentStep;

          return (
            <div
              key={idx}
              className={`rounded-lg border font-mono text-xs transition-all duration-500
                ${isDone || isCurrentActive
                  ? step.direction === 'outbound'
                    ? 'border-blue-800 bg-blue-950/50'
                    : step.label.includes('402')
                    ? 'border-amber-800 bg-amber-950/50'
                    : 'border-emerald-800 bg-emerald-950/50'
                  : 'border-gray-800 bg-gray-900/50 opacity-40'
                }
              `}
            >
              <div className="flex items-center gap-2 px-3 py-2 border-b border-inherit">
                <span className={`
                  ${step.direction === 'outbound' ? 'text-blue-400' : step.label.includes('402') ? 'text-amber-400' : 'text-emerald-400'}
                  ${isPending ? 'opacity-0' : ''}
                  font-bold text-sm
                `}>
                  {isDone || isCurrentActive ? (step.direction === 'outbound' ? '→' : '←') : '·'}
                </span>
                <span className={`
                  ${step.direction === 'outbound' ? 'text-blue-300' : step.label.includes('402') ? 'text-amber-300' : 'text-emerald-300'}
                  font-semibold
                `}>
                  {step.label}
                </span>
                <span className="ml-auto text-gray-600 text-[10px]">{step.timestamp}</span>
              </div>

              {(isDone || isCurrentActive) && (
                <pre className={`px-3 py-2 text-[10px] leading-relaxed whitespace-pre-wrap
                  ${step.direction === 'outbound' ? 'text-blue-200/70' : step.label.includes('402') ? 'text-amber-200/70' : 'text-emerald-200/70'}
                `}>
                  {step.detail}
                </pre>
              )}

              {isCurrentActive && (
                <div className="px-3 pb-2">
                  <div className="flex gap-1">
                    <span className="animate-bounce text-gray-500" style={{ animationDelay: '0ms' }}>.</span>
                    <span className="animate-bounce text-gray-500" style={{ animationDelay: '150ms' }}>.</span>
                    <span className="animate-bounce text-gray-500" style={{ animationDelay: '300ms' }}>.</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
