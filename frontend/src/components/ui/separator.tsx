import * as React from 'react';
import { clsx } from 'clsx';

const Separator = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement> & { orientation?: 'horizontal' | 'vertical' }
>(({ className, orientation = 'horizontal', ...props }, ref) => (
    <div
        ref={ref}
        className={clsx(
            'shrink-0 bg-slate-200',
            orientation === 'horizontal' ? 'h-px w-full' : 'h-full w-px',
            className
        )}
        {...props}
    />
));
Separator.displayName = 'Separator';

export { Separator };
