import { differenceInCalendarDays, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, format } from 'date-fns';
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
 * Returns the name of the holiday if the date is a Taiwan National Holiday.
 * Covers fixed Gregorian holidays and specific Lunar holidays for 2024-2026.
 */
const getTaiwanHoliday = (date: Date): string | undefined => {
  const monthDay = format(date, 'MM-dd');
  const fullDate = format(date, 'yyyy-MM-dd');

  // 1. Fixed Gregorian Holidays
  const fixedHolidays: Record<string, string> = {
    '01-01': '元旦',
    '02-28': '和平紀念日',
    '04-04': '兒童節', // Note: Sometimes 清明 overlaps, handled below or simplified here
    '05-01': '勞動節',
    '09-28': '教師節',
    '10-10': '國慶日',
    '10-25': '台灣光復節',
    '12-25': '行憲紀念日',
  };

  if (fixedHolidays[monthDay]) {
    // Special handling for April where 4/4 and 4/5 vary slightly for Tomb Sweeping
    if (monthDay === '04-04' || monthDay === '04-05') {
       // Let specific year override logic handle the exact naming if needed, 
       // but generic 4/4 Children's day is standard.
       // We'll let the specific map below override if there's a specific date match.
    }
    return fixedHolidays[monthDay];
  }

  // 2. Specific Dates (Lunar holidays converted to Gregorian for 2024, 2025, 2026)
  // Logic: 小年夜 to 初三
  const specificHolidays: Record<string, string> = {
    // 2024
    '2024-02-08': '小年夜',
    '2024-02-09': '除夕',
    '2024-02-10': '春節',
    '2024-02-11': '初二',
    '2024-02-12': '初三',
    '2024-04-04': '兒童/清明', // Overlap in 2024
    '2024-06-10': '端午節',
    '2024-09-17': '中秋節',

    // 2025
    '2025-01-27': '小年夜',
    '2025-01-28': '除夕',
    '2025-01-29': '春節',
    '2025-01-30': '初二',
    '2025-01-31': '初三',
    '2025-04-04': '兒童/清明',
    '2025-05-31': '端午節',
    '2025-10-06': '中秋節',

    // 2026
    '2026-02-15': '小年夜',
    '2026-02-16': '除夕',
    '2026-02-17': '春節',
    '2026-02-18': '初二',
    '2026-02-19': '初三',
    '2026-04-05': '清明節',
    '2026-06-19': '端午節',
    '2026-09-25': '中秋節',
  };

  if (specificHolidays[fullDate]) {
    return specificHolidays[fullDate];
  }

  return undefined;
};

/**
 * Generates the grid data for a month view calendar.
 */
export const getCalendarDays = (currentDate: Date): DayInfo[] => {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const startDate = startOfWeek(monthStart); // Defaults to Sunday start
  const endDate = endOfWeek(monthEnd);

  const dateRange = eachDayOfInterval({
    start: startDate,
    end: endDate,
  });

  const today = new Date();

  const days: DayInfo[] = dateRange.map((date) => {
    return {
      date,
      shift: getShiftForDate(date),
      isCurrentMonth: isSameMonth(date, monthStart),
      isToday: isSameDay(date, today),
      isDifferenceDuty: false,
      holiday: getTaiwanHoliday(date),
    };
  });

  // Post-process logic for "Difference Duty" (差額工時)
  // Logic: Iterate week by week (every 7 days). If a week has only 1 rest day, mark Saturday as Difference.
  // Since we used startOfWeek/endOfWeek, the array is guaranteed to be multiples of 7, starting on Sunday.
  for (let i = 0; i < days.length; i += 7) {
    const weekSlice = days.slice(i, i + 7);
    
    // Count rest days ('rest' type includes R1 小休 and R2 大休)
    const restCount = weekSlice.filter(day => day.shift.type === 'rest').length;

    if (restCount === 1) {
      // Mark the Saturday of this week (which is the last element of the slice, i + 6)
      if (days[i + 6]) {
        days[i + 6].isDifferenceDuty = true;
      }
    }
  }

  return days;
};