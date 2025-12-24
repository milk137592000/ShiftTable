import React, { useMemo } from 'react';
import { format } from 'date-fns';
import { zhTW } from 'date-fns/locale';
import { DayInfo } from '../types';
import { WEEKDAYS } from '../constants';
import { Moon, Sun, CloudSun, Coffee, Home } from 'lucide-react';

interface CalendarProps {
  days: DayInfo[];
  currentDate: Date;
}

const ShiftIcon: React.FC<{ type: string, className?: string }> = ({ type, className }) => {
  switch (type) {
    case 'morning': return <Sun className={className} />;
    case 'afternoon': return <CloudSun className={className} />;
    case 'night': return <Moon className={className} />;
    case 'rest': return <Coffee className={className} />; // Or Home
    default: return <div />;
  }
};

const Calendar: React.FC<CalendarProps> = ({ days }) => {
  return (
    <div className="w-full bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden flex flex-col">
      {/* Weekday Header */}
      <div className="grid grid-cols-7 border-b border-gray-200 bg-gray-50">
        {WEEKDAYS.map((day, idx) => (
          <div 
            key={day} 
            className={`py-3 text-center text-sm font-semibold ${
              idx === 0 || idx === 6 ? 'text-rose-500' : 'text-gray-600'
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 auto-rows-fr">
        {days.map((dayInfo, index) => (
          <div
            key={dayInfo.date.toString()}
            className={`
              min-h-[100px] md:min-h-[120px] p-1 md:p-2 border-b border-r border-gray-100 relative transition-colors duration-200
              ${!dayInfo.isCurrentMonth ? 'bg-gray-50/50' : 'bg-white'}
              ${dayInfo.isToday ? 'bg-blue-50/30' : ''}
              hover:bg-gray-50
            `}
          >
            {/* Date Number */}
            <div className="flex justify-between items-start mb-1">
              <span
                className={`
                  text-sm font-medium w-6 h-6 flex items-center justify-center rounded-full
                  ${dayInfo.isToday 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : dayInfo.isCurrentMonth ? 'text-gray-700' : 'text-gray-400'}
                `}
              >
                {format(dayInfo.date, 'd')}
              </span>
              
              {/* Mobile Icon Only */}
              <div className="md:hidden">
                <ShiftIcon 
                   type={dayInfo.shift.type} 
                   className={`w-4 h-4 ${dayInfo.shift.type === 'night' ? 'text-indigo-800' : dayInfo.shift.type === 'rest' ? 'text-green-600' : 'text-amber-500'}`} 
                />
              </div>
            </div>

            {/* Shift Card */}
            <div 
              className={`
                h-full flex flex-col justify-center items-center rounded-lg p-1 md:p-2 border
                cursor-default transition-all duration-200
                ${dayInfo.shift.color}
                ${!dayInfo.isCurrentMonth ? 'opacity-50' : 'opacity-100'}
              `}
            >
              <div className="hidden md:block mb-1">
                <ShiftIcon type={dayInfo.shift.type} className="w-5 h-5 opacity-80" />
              </div>
              
              <span className="text-xs md:text-sm font-bold text-center block md:hidden">
                {dayInfo.shift.shortName}
              </span>
              <span className="text-xs md:text-sm font-bold text-center hidden md:block">
                {dayInfo.shift.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calendar;