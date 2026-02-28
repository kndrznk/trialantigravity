import * as React from 'react';
import { clsx } from 'clsx';

const Avatar = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
        <div
            ref={ref}
            className={clsx(
                'relative flex h-9 w-9 shrink-0 overflow-hidden rounded-full',
                className
            )}
            {...props}
        />
    )
);
Avatar.displayName = 'Avatar';

const AvatarFallback = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
        <div
            ref={ref}
            className={clsx(
                'flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-sm font-medium',
                className
            )}
            {...props}
        />
    )
);
AvatarFallback.displayName = 'AvatarFallback';

export { Avatar, AvatarFallback };
