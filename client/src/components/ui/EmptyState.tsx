import { Link } from 'react-router-dom';
import { PackageOpen } from 'lucide-react';
import Button from './Button';

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  actionTo?: string;
  onAction?: () => void;
}

export default function EmptyState({
  title = 'Nothing recorded yet',
  description = 'Try adjusting your filters or explore available releases in the catalog.',
  actionLabel,
  actionTo,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="bg-white border border-[#D6D4CC] p-10 text-center max-w-lg mx-auto my-8">
      <div className="w-12 h-12 border border-[#D6D4CC] bg-[#F7F6F2] text-[#4A4A46] flex items-center justify-center mx-auto mb-5">
        <PackageOpen className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
      </div>
      <span className="text-[10px] font-mono-tech uppercase tracking-widest text-[#71716D]">
        PATTERN // EMPTY RECORD
      </span>
      <h3 className="mt-1.5 font-display text-xl font-bold text-[#141413]">{title}</h3>
      <p className="mt-2 text-sm text-[#4A4A46] leading-relaxed">{description}</p>
      {actionLabel &&
        (actionTo ? (
          <Link to={actionTo} className="inline-block mt-6">
            <Button variant="dark">{actionLabel}</Button>
          </Link>
        ) : onAction ? (
          <Button variant="dark" onClick={onAction} className="mt-6">
            {actionLabel}
          </Button>
        ) : null)}
    </div>
  );
}
