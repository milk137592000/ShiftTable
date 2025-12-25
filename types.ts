export type ShiftType = 'morning' | 'afternoon' | 'night' | 'rest';

export interface ShiftDefinition {
  id: string;
  name: string;
  color: string;
  iconColor?: string;
  type: ShiftType;
  shortName: string;
}

export interface DayInfo {
  date: Date;
  shift: ShiftDefinition;
  isCurrentMonth: boolean;
  isToday: boolean;
  isDifferenceDuty?: boolean;
  holiday?: string;
}