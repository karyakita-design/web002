import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'text' | 'navy';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--laguna-dark)] text-white hover:bg-[var(--laut-dalam)] active:translate-y-[1px] border border-transparent',
  navy:
    'bg-[var(--laut-dalam)] text-white hover:bg-[var(--laguna-dark)] active:translate-y-[1px] border border-transparent',
  secondary:
    'bg-transparent text-[var(--laut-dalam)] border border-[var(--laut-dalam)] hover:bg-[var(--laut-dalam)] hover:text-white active:translate-y-[1px]',
  text:
    'bg-transparent text-[var(--laguna-dark)] hover:text-[var(--laut-dalam)] underline decoration-[rgba(21,105,105,0.45)] underline-offset-4 hover:decoration-[var(--laut-dalam)] border border-transparent px-1',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-sm',
  md: 'min-h-[44px] px-6 py-2.5 text-[15px]',
  lg: 'min-h-[48px] px-7 py-3 text-base',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  const isText = variant === 'text';
  return (
    <button
      type={type}
      className={[
        'inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed',
        isText ? 'rounded-md min-h-[40px] text-[15px]' : `rounded-full ${SIZE_CLASSES[size]}`,
        VARIANT_CLASSES[variant],
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </button>
  );
}
