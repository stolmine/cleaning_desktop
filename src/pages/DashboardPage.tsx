import { Dashboard } from '@/components/dashboard';
import { useDebug } from '@/hooks/use-debug';

export function DashboardPage() {
  const debugRef = useDebug({
    componentName: 'DashboardPage',
    borderColor: 'cyan',
  });

  return (
    <div ref={debugRef} className="h-full">
      <Dashboard />
    </div>
  );
}
