import React from 'react';
import { format } from 'date-fns';
import { DayInfo } from '../types';
import { WEEKDAYS } from '../constants';
import { Moon, Sun, CloudSun, Coffee } from 'lucide-react';

interface CalendarProps {
  days: DayInfo[];
  currentDate: Date;
}

const ShiftIcon: React.FC<{ type: string, className?: string }> = ({ type, className }) => {
  switch (type) {
    case 'morning': return <Sun className={className} />;
    case 'afternoon': return <CloudSun className={className} />;
    case 'night': return <Moon className={className} />;
    case 'rest': return <Coffee className={className} />;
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
      <div className="grid grid-cols-7 auto-rows-fr bg-gray-50">
        {days.map((dayInfo) => (
          <div
            key={dayInfo.date.toString()}
            className={`
              min-h-[100px] md:min-h-[120px] p-1 md:p-1.5 border-b border-r border-gray-100 
              ${!dayInfo.isCurrentMonth ? 'bg-gray-50' : 'bg-white'}
            `}
          >
            <div 
              className={`
                w-full h-full rounded-lg border flex flex-col relative
                transition-all duration-200
                ${dayInfo.shift.color} 
                ${!dayInfo.isCurrentMonth ? 'opacity-40 grayscale-[0.3]' : 'opacity-100'}
                ${dayInfo.isToday ? 'ring-2 ring-blue-500 ring-offset-1 z-10' : ''}
              `}
            >
                {/* Difference Duty Badge */}
                {dayInfo.isDifferenceDuty && (
                  <div className="absolute -top-1.5 -right-1.5 z-20">
                    <span className="bg-rose-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold shadow-sm border border-white">
                      差額
                    </span>
                  </div>
                )}

                {/* Top Row: Date & Icon */}
                <div className="flex justify-between items-start p-1.5">
                    <span
                        className={`
                        text-sm font-bold w-6 h-6 flex items-center justify-center rounded-full
                        ${dayInfo.isToday 
                            ? 'bg-white text-blue-600 shadow-sm' 
                            : 'text-inherit opacity-90'}
                        `}
                    >
                        {format(dayInfo.date, 'd')}
                    </span>
                    
                    <ShiftIcon 
                        type={dayInfo.shift.type} 
                        className="w-4 h-4 md:w-5 md:h-5 opacity-70" 
                    />
                </div>

                {/* Content: Shift Name */}
                <div className="flex-1 flex flex-col items-center justify-center pb-1">
                    <span className="text-xs font-bold md:hidden">
                        {dayInfo.shift.shortName}
                    </span>
                    <span className="text-sm font-bold hidden md:block">
                        {dayInfo.shift.name}
                    </span>
                </div>

                {/* Holiday Badge (Bottom) */}
                {dayInfo.holiday && (
                  <div className="mt-auto mb-1 px-0.5 w-full flex justify-center">
                    <span className="text-[9px] sm:text-[10px] md:text-xs font-extrabold text-rose-600 bg-white/75 px-1 py-0.5 rounded-md text-center leading-tight whitespace-normal break-words max-w-full">
                      {dayInfo.holiday}
                    </span>
                  </div>
                )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calendar;