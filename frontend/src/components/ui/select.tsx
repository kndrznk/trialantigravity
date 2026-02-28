import * as React from 'react';
import { clsx } from 'clsx';
import { ChevronDown } from 'lucide-react';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    placeholder?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
    ({ className, children, placeholder, ...props }, ref) => (
        <div className="relative">
            <select
                ref={ref}
                className={clsx(
                    'appearance-none flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 pr-8 text-sm',
                    'ring-offset-white transition-colors',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1',
                    'disabled:cursor-not-allowed disabled:opacity-50',
                    className
                )}
                {...props}
            >
                {placeholder && <option value="">{placeholder}</option>}
                {children}
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        </div>
    )
);
Select.displayName = 'Select';
