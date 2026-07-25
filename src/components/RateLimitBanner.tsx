import React from 'react';
import { AlertOctagon } from 'lucide-react';

interface RateLimitBannerProps {
  message: string;
  onDismiss?: () => void;
}

export const RateLimitBanner: React.FC<RateLimitBannerProps> = ({ message, onDismiss }) => {
  return (
    <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 my-3 flex items-start gap-3 shadow-sm">
      <AlertOctagon className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
      <div className="flex-1">
        <h4 className="text-sm font-bold text-amber-900">Rate Limit Exceeded (HTTP 429)</h4>
        <p className="text-xs text-amber-800 mt-0.5">{message}</p>
      </div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="text-xs text-amber-700 hover:text-amber-900 font-semibold px-2 py-1 bg-amber-100 rounded"
        >
          Dismiss
        </button>
      )}
    </div>
  );
};
