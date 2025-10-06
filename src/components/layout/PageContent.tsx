import * as React from 'react';
import { cn } from '@/lib/utils';

interface PageContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export function PageContent({ className, children, ...props }: PageContentProps) {
  return (
    <div className={cn('h-full p-6', className)} {...props}>
      {children}
    </div>
  );
}
