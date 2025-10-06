import { Calendar } from '@/components/calendar';
import { PageContent } from '@/components/layout/PageContent';
import { useDebug } from '@/hooks/use-debug';

export function CalendarPage() {
  const debugRef = useDebug({
    componentName: 'CalendarPage',
    borderColor: 'cyan',
  });

  return (
    <div ref={debugRef} className="h-full">
      <PageContent>
        <Calendar initialDate={new Date()} />
      </PageContent>
    </div>
  );
}
