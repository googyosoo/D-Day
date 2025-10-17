
import React, { useMemo } from 'react';
import { type DdayEvent } from '../types';

interface DdayCardProps {
  event: DdayEvent;
  onDelete: (id: string) => void;
  style?: React.CSSProperties;
}

const calculateDays = (dateString: string) => {
  const targetDate = new Date(dateString);
  const today = new Date();

  // Set time to 00:00:00 to count full days
  targetDate.setUTCHours(0, 0, 0, 0);
  today.setUTCHours(0, 0, 0, 0);

  const diffTime = targetDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays;
};

const DdayCard: React.FC<DdayCardProps> = ({ event, onDelete, style }) => {
  const diffDays = useMemo(() => calculateDays(event.date), [event.date]);

  const getDdayString = () => {
    if (diffDays > 0) return `D-${diffDays}`;
    if (diffDays === 0) return 'D-Day!';
    return `D+${-diffDays}`;
  };
  
  const cardBgColor = useMemo(() => {
    if (diffDays === 0) return 'bg-green-100 dark:bg-green-900/50 border-green-500';
    if (diffDays < 0) return 'bg-gray-100 dark:bg-gray-800/50 opacity-70 border-gray-500';
    return 'bg-white dark:bg-gray-800/80 border-indigo-500';
  }, [diffDays]);

  const textColor = useMemo(() => {
    if (diffDays === 0) return 'text-green-600 dark:text-green-300';
    if (diffDays < 0) return 'text-gray-500 dark:text-gray-400';
    return 'text-indigo-600 dark:text-indigo-300';
  }, [diffDays]);

  const formattedDate = new Date(event.date).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

  return (
    <div 
      className={`relative flex flex-col justify-between p-6 rounded-lg shadow-lg border-l-4 transition-all duration-300 hover:shadow-xl hover:scale-105 animate-fade-in ${cardBgColor}`}
      style={style}
    >
        <style>{`
          @keyframes fade-in {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in {
            animation: fade-in 0.5s ease-out forwards;
          }
        `}</style>
      <button
        onClick={() => onDelete(event.id)}
        className="absolute top-2 right-2 p-1 rounded-full text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 hover:text-gray-600 dark:hover:text-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500 transition"
        aria-label="삭제"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div className="text-center">
        <p className={`text-5xl font-extrabold ${textColor}`}>{getDdayString()}</p>
        <h3 className="mt-2 text-xl font-bold text-gray-800 dark:text-gray-100 break-words">{event.title}</h3>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 text-center">
        <p className="text-sm text-gray-500 dark:text-gray-400">{formattedDate}</p>
      </div>
    </div>
  );
};

export default DdayCard;
