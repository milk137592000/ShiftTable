import { differenceInCalendarDays, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay } from 'date-fns';
import { SHIFT_CYCLE, REFERENCE_DATE, REFERENCE_SHIFT_INDEX } from '../constants';
import { DayInfo, ShiftDefinition } from '../types';

/**
 * Calculates the shift for a given target date based on the reference date and cycle.
 */
export const getShiftForDate = (targetDate: Date): ShiftDefinition => {
  const diff = differenceInCalendarDays(targetDate, REFERENCE_DATE);
  
  // Calculate index with modulo logic handling negative numbers for past dates
  let index = (REFERENCE_SHIFT_INDEX + (diff % 8)) % 8;
  if (index < 0) {
    index += 8;
  }
  
  return SHIFT_CYCLE[index];
};

/**
 * Generates the grid data for a month view calendar.
 */
export const getCalendarDays = (currentDate: Date): DayInfo[] => {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const dateRange = eachDayOfInterval({
    start: startDate,
    end: endDate,
  });

  const today = new Date();

  return dateRange.map((date) => {
    return {
      date,
      shift: getShiftForDate(date),
      isCurrentMonth: isSameMonth(date, monthStart),
      isToday: isSameDay(date, today),
    };
  });
};