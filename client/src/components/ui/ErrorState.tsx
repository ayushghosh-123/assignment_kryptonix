import { AlertTriangle, RotateCcw } from 'lucide-react';
import Button from './Button';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export default function ErrorState({
  title = 'Request interrupted',
  message = 'We encountered an unexpected error while fetching this view.',
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="bg-white border border-rose-800/30 p-8 text-center max-w-lg mx-auto my-8"
    >
      <div className="w-11 h-11 border border-rose-800/25 bg-rose-950/5 text-rose-800 flex items-center justify-center mx-auto mb-4">
        <AlertTriangle className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
      </div>
      <span className="text-[10px] font-mono-tech uppercase tracking-widest text-rose-700">
        SYSTEM // EXCEPTION
      </span>
      <h3 className="mt-1 font-display text-lg font-bold text-[#141413]">{title}</h3>
      <p className="mt-1.5 text-sm text-[#4A4A46]">{message}</p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry} className="mt-5">
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          Retry Request
        </Button>
      )}
    </div>
  );
}
