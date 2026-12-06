import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'dark' | 'secondary' | 'danger' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#E84C2B] text-white border border-[#E84C2B] hover:bg-[#cf3d1e] hover:border-[#cf3d1e] focus-visible:ring-[#E84C2B]',
  dark:
    'bg-[#141413] text-[#F7F6F2] border border-[#141413] hover:bg-[#2a2a28] focus-visible:ring-[#141413]',
  secondary:
    'bg-white text-[#141413] border border-[#141413]/25 hover:border-[#141413] hover:bg-[#F7F6F2] focus-visible:ring-[#141413]',
  danger:
    'bg-rose-700 text-white border border-rose-700 hover:bg-rose-800 focus-visible:ring-rose-600',
  ghost:
    'bg-transparent text-[#4A4A46] border border-transparent hover:bg-[#EAE8E0] hover:text-[#141413] focus-visible:ring-[#141413]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-[11px] font-mono-tech tracking-wider uppercase',
  md: 'px-5 py-2.5 text-xs font-mono-tech tracking-wider uppercase',
  lg: 'px-7 py-3.5 text-xs font-mono-tech tracking-widest uppercase',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-none font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F6F2] disabled:opacity-45 disabled:cursor-not-allowed ${
        VARIANT_CLASSES[variant]
      } ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
