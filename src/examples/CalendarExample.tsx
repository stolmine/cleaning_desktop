import { Calendar } from '@/components/calendar';

export function CalendarExample() {
  const handleDateSelect = (date: Date) => {
    console.log('Selected date:', date);
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Cleaning Habit Calendar</h1>
        <p className="text-muted-foreground">
          View and manage your cleaning tasks across different time periods
        </p>
      </div>

      <Calendar
        initialDate={new Date()}
        onDateSelect={handleDateSelect}
      />
    </div>
  );
}

export default CalendarExample;
