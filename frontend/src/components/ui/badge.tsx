import * as React from 'react';
import { clsx } from 'clsx';

const badgeVariants: Record<string, string> = {
    default: 'bg-slate-100 text-slate-700',
    success: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    danger: 'bg-red-50 text-red-700 border border-red-200',
    warning: 'bg-amber-50 text-amber-700 border border-amber-200',
    info: 'bg-blue-50 text-blue-700 border border-blue-200',
    purple: 'bg-violet-50 text-violet-700 border border-violet-200',
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: keyof typeof badgeVariants;
}

export const Badge = ({ className, variant = 'default', ...props }: BadgeProps) => (
    <span
        className={clsx(
            'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold',
            badgeVariants[variant],
            className
        )}
        {...props}
    />
);
