
import React, { useState, useCallback } from 'react';
import { type DdayEvent } from './types';
import DdayForm from './components/DdayForm';
import DdayCard from './components/DdayCard';
import useLocalStorage from './hooks/useLocalStorage';

const Header: React.FC = () => (
  <header className="text-center p-6 bg-white/30 dark:bg-gray-800/30 backdrop-blur-sm rounded-xl shadow-lg">
    <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400">
      D-Day 카운터
    </h1>
    <p className="mt-2 text-gray-600 dark:text-gray-300">중요한 날짜를 기억하고 관리하세요.</p>
  </header>
);

const EmptyState: React.FC = () => (
  <div className="text-center p-10 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800">
    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
    <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">D-Day 이벤트 없음</h3>
    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">새로운 이벤트를 추가하여 시작하세요.</p>
  </div>
);

const App: React.FC = () => {
  const [events, setEvents] = useLocalStorage<DdayEvent[]>('dday-events', []);

  const addEvent = useCallback((eventData: Omit<DdayEvent, 'id'>) => {
    const newEvent: DdayEvent = {
      ...eventData,
      id: Date.now().toString(),
    };
    setEvents(prevEvents => [...prevEvents, newEvent].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
  }, [setEvents]);

  const deleteEvent = useCallback((id: string) => {
    setEvents(prevEvents => prevEvents.filter(event => event.id !== id));
  }, [setEvents]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-black dark:to-gray-900 text-gray-800 dark:text-gray-200 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <Header />
        <DdayForm onAddEvent={addEvent} />
        
        <main>
          {events.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event, index) => (
                <DdayCard 
                  key={event.id} 
                  event={event} 
                  onDelete={deleteEvent}
                  style={{ animationDelay: `${index * 100}ms` }}
                />
              ))}
            </div>
          ) : (
            <EmptyState />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
