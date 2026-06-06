'use client';

import { PaymentRecord } from '@/lib/agent';

interface PaymentFeedProps {
  payments: PaymentRecord[];
}

export default function PaymentFeed({ payments }: PaymentFeedProps) {
  const totalPaid = payments.reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="rounded-xl border border-gray-200 bg-white">
      <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${payments.length > 0 ? 'bg-emerald-400' : 'bg-gray-300'}`} />
          <h3 className="text-sm font-semibold text-gray-900">Payment Feed</h3>
        </div>
        {payments.length > 0 && (
          <div className="text-right">
            <span className="text-xs text-gray-500">Total paid out</span>
            <div className="flex items-center gap-1">
              <span className="text-sm font-bold text-gray-900">{totalPaid.toFixed(2)}</span>
              <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-1 py-0.5 rounded">USDC</span>
            </div>
          </div>
        )}
      </div>

      <div className="divide-y divide-gray-50">
        {payments.length === 0 ? (
          <div className="px-4 py-6 text-center">
            <p className="text-xs text-gray-400">No payments yet. Start the agent to begin.</p>
          </div>
        ) : (
          [...payments].reverse().map((payment) => (
            <div key={payment.id} className="px-4 py-3 hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="text-xs font-semibold text-gray-800 truncate">{payment.bountyTitle}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-gray-400 truncate">
                      {payment.txHash.slice(0, 10)}...{payment.txHash.slice(-6)}
                    </span>
                    <span className="text-[10px] text-gray-400">
                      {new Date(payment.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end shrink-0">
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-bold text-emerald-600">+{payment.amount.toFixed(2)}</span>
                    <span className="text-[10px] font-semibold text-blue-600">USDC</span>
                  </div>
                  <span className="text-[10px] text-emerald-500 font-medium">Confirmed</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
