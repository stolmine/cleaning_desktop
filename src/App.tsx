import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { DashboardPage } from '@/pages/DashboardPage';
import { CalendarPage } from '@/pages/CalendarPage';
import { TasksPage } from '@/pages/TasksPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { initDatabase } from '@/db/client';
import { seedDatabase } from '@/db/seed';
import { queryClient } from '@/lib/query-provider';

function App() {
  const [dbReady, setDbReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Initialize database on mount (only once)
  useEffect(() => {
    async function init() {
      try {
        console.log('Initializing database...');
        await initDatabase();
        console.log('Seeding database...');
        await seedDatabase();
        console.log('Database ready!');
        setDbReady(true);
      } catch (err) {
        console.error('Database initialization failed:', err);
        const errorMessage = err instanceof Error
          ? err.message
          : typeof err === 'string'
            ? err
            : JSON.stringify(err);
        setError(errorMessage);
      }
    }
    init();
  }, []);

  if (error) {
    return <div className="p-4 text-red-500">Error: {error}</div>;
  }

  if (!dbReady) {
    return <div className="p-4">Initializing database...</div>;
  }

  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="tasks" element={<TasksPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </ErrorBoundary>
  );
}

export default App;
