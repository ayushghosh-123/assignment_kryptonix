import type { ReactNode } from 'react';

export type BadgeVariant = 'neutral' | 'primary' | 'success' | 'warning' | 'danger';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: 'bg-[#EAE8E0] text-[#4A4A46] border-[#D6D4CC]',
  primary: 'bg-[#E84C2B]/10 text-[#C83718] border-[#E84C2B]/30',
  success: 'bg-emerald-950/8 text-emerald-900 border-emerald-800/25',
  warning: 'bg-amber-950/8 text-amber-900 border-amber-800/25',
  danger: 'bg-rose-950/10 text-rose-900 border-rose-800/30',
};

export function getOrderStatusVariant(status?: string): BadgeVariant {
  switch (status) {
    case 'delivered':
    case 'paid':
    case 'captured':
      return 'success';
    case 'shipped':
    case 'confirmed':
      return 'primary';
    case 'pending':
    case 'created':
      return 'warning';
    case 'cancelled':
    case 'failed':
      return 'danger';
    default:
      return 'neutral';
  }
}

export default function Badge({ children, variant = 'neutral', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-none text-[10px] font-mono-tech font-medium border uppercase tracking-wider ${
        VARIANT_CLASSES[variant]
      } ${className}`}
    >
      {children}
    </span>
  );
}
