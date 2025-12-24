import React, { useState, useMemo } from 'react';
import { addMonths, subMonths, format, setYear, setMonth } from 'date-fns';
import { zhTW } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, RotateCcw } from 'lucide-react';

import Calendar from './components/Calendar';
import { getCalendarDays } from './utils/shiftCalculator';

const App: React.FC = () => {
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  
  // Memoize days calculation to avoid re-running on every render unless date changes
  const calendarDays = useMemo(() => getCalendarDays(currentDate), [currentDate]);

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const goToToday = () => setCurrentDate(new Date());
  
  const handleDateInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value) {
      setCurrentDate(new Date(e.target.value));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Navbar / Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <CalendarIcon className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight hidden md:block">
              鈞鈞的輪班表
            </h1>
          </div>

          <div className="flex items-center space-x-2 md:space-x-4">
            <button
              onClick={prevMonth}
              className="p-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors"
              aria-label="Previous Month"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex flex-col items-center">
               <h2 className="text-lg md:text-xl font-bold text-gray-800 tabular-nums">
                {format(currentDate, 'yyyy年 M月', { locale: zhTW })}
              </h2>
            </div>

            <button
              onClick={nextMonth}
              className="p-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors"
              aria-label="Next Month"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={goToToday}
              className="hidden md:flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              今天
            </button>
             {/* Mobile simple date picker access or jump */}
             <div className="relative">
                <input 
                  type="month" 
                  value={format(currentDate, 'yyyy-MM')}
                  onChange={handleDateInput}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
                <button className="md:hidden p-2 text-gray-600">
                  <CalendarIcon className="w-5 h-5" />
                </button>
             </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-2 md:px-6 lg:px-8 py-6">
        
        <div className="mb-4 flex md:hidden justify-between items-center px-1">
          <button onClick={goToToday} className="text-sm text-blue-600 font-medium flex items-center gap-1">
             <RotateCcw className="w-3 h-3" /> 回到今天
          </button>
        </div>

        <Calendar days={calendarDays} currentDate={currentDate} />

        <div className="mt-8 bg-blue-50 border border-blue-100 rounded-lg p-4 text-sm text-blue-800">
          <p className="font-semibold mb-2">💡 各班時間</p>
          <div className="flex flex-col space-y-1">
            <p>早班：0800-1630</p>
            <p>中班：1600-2330</p>
            <p>大夜：2300-0830</p>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-500">
          © 鈞鈞輪班表 design for 寶貝藍
        </div>
      </footer>
    </div>
  );
};

export default App;