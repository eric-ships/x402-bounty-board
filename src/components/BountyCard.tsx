'use client';

import { Bounty } from '@/lib/bounties';

interface BountyCardProps {
  bounty: Bounty;
  isSelected?: boolean;
  onSelect?: (bounty: Bounty) => void;
}

const categoryColors: Record<string, string> = {
  Copywriting: 'bg-purple-100 text-purple-700',
  Research: 'bg-blue-100 text-blue-700',
  Design: 'bg-pink-100 text-pink-700',
  'Social Media': 'bg-yellow-100 text-yellow-700',
  Translation: 'bg-green-100 text-green-700',
  Engineering: 'bg-orange-100 text-orange-700',
};

const difficultyColors: Record<string, string> = {
  easy: 'text-green-600',
  medium: 'text-yellow-600',
  hard: 'text-red-600',
};

const statusConfig: Record<string, { label: string; className: string }> = {
  available: { label: 'Available', className: 'bg-emerald-100 text-emerald-700 border border-emerald-200' },
  'in-progress': { label: 'In Progress', className: 'bg-blue-100 text-blue-700 border border-blue-200' },
  completed: { label: 'Completed', className: 'bg-gray-100 text-gray-600 border border-gray-200' },
};

export default function BountyCard({ bounty, isSelected, onSelect }: BountyCardProps) {
  const status = statusConfig[bounty.status];
  const catColor = categoryColors[bounty.category] ?? 'bg-gray-100 text-gray-700';

  return (
    <div
      onClick={() => bounty.status === 'available' && onSelect?.(bounty)}
      className={`
        relative rounded-xl border p-4 transition-all duration-200
        ${bounty.status === 'available' ? 'cursor-pointer hover:shadow-lg hover:-translate-y-0.5' : 'cursor-default opacity-80'}
        ${isSelected ? 'border-blue-500 shadow-lg shadow-blue-100 bg-blue-50/30' : 'border-gray-200 bg-white hover:border-gray-300'}
        ${bounty.status === 'completed' ? 'border-gray-200 bg-gray-50/50' : ''}
      `}
    >
      {isSelected && (
        <div className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
      )}

      <div className="flex items-start justify-between gap-2 mb-3">
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${catColor}`}>
          {bounty.category}
        </span>
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${status.className}`}>
          {status.label}
        </span>
      </div>

      <h3 className={`font-semibold text-sm mb-1.5 leading-snug ${bounty.status === 'completed' ? 'text-gray-500' : 'text-gray-900'}`}>
        {bounty.title}
      </h3>

      <p className="text-xs text-gray-500 leading-relaxed mb-3 line-clamp-2">
        {bounty.description}
      </p>

      {bounty.status === 'completed' && bounty.result && (
        <div className="mt-2 mb-3 p-2.5 bg-gray-100 rounded-lg">
          <p className="text-xs text-gray-600 italic line-clamp-3">"{bounty.result}"</p>
        </div>
      )}

      <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-100">
        <div className="flex items-center gap-1">
          <span className="text-xs text-gray-400">Difficulty:</span>
          <span className={`text-xs font-medium capitalize ${difficultyColors[bounty.difficulty]}`}>
            {bounty.difficulty}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-lg font-bold text-gray-900">{bounty.reward.toFixed(2)}</span>
          <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">USDC</span>
        </div>
      </div>
    </div>
  );
}
