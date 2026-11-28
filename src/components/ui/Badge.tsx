import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';

type BadgeVariant = 'neutral' | 'brand' | 'amber' | 'blue' | 'red';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children: ReactNode;
}

const badgeStyles: Record<BadgeVariant, string> = {
  neutral: 'bg-slate-100 text-slate-700 border-slate-200',
  brand: 'bg-brand-50 text-brand-700 border-brand-200',
  amber: 'bg-amber-50 text-amber-800 border-amber-200',
  blue: 'bg-sky-50 text-sky-800 border-sky-200',
  red: 'bg-red-50 text-red-700 border-red-200',
};

export function Badge({
  variant = 'neutral',
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        badgeStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
