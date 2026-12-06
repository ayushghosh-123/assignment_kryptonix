import { useEffect } from 'react';
import { AlertCircle, X } from 'lucide-react';
import Button, { type ButtonVariant } from './Button';

interface ConfirmDialogProps {
  isOpen: boolean;
  title?: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: ButtonVariant;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({
  isOpen,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/55 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      <div className="bg-[#F7F6F2] border border-[#141413] shadow-2xl max-w-md w-full p-6">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#D6D4CC]">
          <div className="flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 text-[#E84C2B] shrink-0" aria-hidden="true" />
            <h3 id="confirm-dialog-title" className="font-display text-lg font-bold text-[#141413]">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="p-1 text-[#71716D] hover:text-[#141413]"
            aria-label="Close confirmation dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-4 text-sm text-[#4A4A46] leading-relaxed">{message}</p>

        <div className="mt-6 flex items-center justify-end gap-3 pt-4 border-t border-[#D6D4CC]">
          <Button variant="secondary" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button variant={variant} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
