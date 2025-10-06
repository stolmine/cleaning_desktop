import * as React from 'react';
import { cn } from '@/lib/utils';
import { useDebug } from '@/hooks/use-debug';

interface PageContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export function PageContent({ className, children, ...props }: PageContentProps) {
  const debugRef = useDebug({
    componentName: 'PageContent',
    borderColor: 'yellow',
  });

  return (
    <div ref={debugRef} className={cn('container mx-auto p-6', className)} {...props}>
      {children}
    </div>
  );
}
