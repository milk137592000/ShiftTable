import { ShiftDefinition } from './types';

// Cycle: 早班1, 早班2, 中班1, 中班2, 小休, 大夜1, 大夜2, 大休
export const SHIFT_CYCLE: ShiftDefinition[] = [
  { 
    id: 'M1', 
    name: '早班 1', 
    shortName: '早1',
    color: 'bg-amber-100 border-amber-200 text-amber-800 hover:bg-amber-200', 
    type: 'morning' 
  },
  { 
    id: 'M2', 
    name: '早班 2', 
    shortName: '早2',
    color: 'bg-amber-100 border-amber-200 text-amber-800 hover:bg-amber-200', 
    type: 'morning' 
  },
  { 
    id: 'A1', 
    name: '中班 1', 
    shortName: '中1',
    color: 'bg-sky-100 border-sky-200 text-sky-800 hover:bg-sky-200', 
    type: 'afternoon' 
  },
  { 
    id: 'A2', 
    name: '中班 2', 
    shortName: '中2',
    color: 'bg-sky-100 border-sky-200 text-sky-800 hover:bg-sky-200', 
    type: 'afternoon' 
  },
  { 
    id: 'R1', 
    name: '小休', 
    shortName: '小休',
    color: 'bg-emerald-100 border-emerald-200 text-emerald-800 hover:bg-emerald-200', 
    type: 'rest' 
  },
  { 
    id: 'N1', 
    name: '大夜 1', 
    shortName: '夜1',
    color: 'bg-indigo-900 border-indigo-700 text-indigo-100 hover:bg-indigo-800 shadow-sm', 
    type: 'night' 
  },
  { 
    id: 'N2', 
    name: '大夜 2', 
    shortName: '夜2',
    color: 'bg-indigo-900 border-indigo-700 text-indigo-100 hover:bg-indigo-800 shadow-sm', 
    type: 'night' 
  },
  { 
    id: 'R2', 
    name: '大休', 
    shortName: '大休',
    color: 'bg-rose-100 border-rose-200 text-rose-800 hover:bg-rose-200', 
    type: 'rest' 
  },
];

// Reference Date: 2025/12/22 is "小休" (Index 4 in the 0-indexed array above)
export const REFERENCE_DATE = new Date(2025, 11, 22); // Month is 0-indexed (11 = December)
export const REFERENCE_SHIFT_INDEX = 4;

export const WEEKDAYS = ['週日', '週一', '週二', '週三', '週四', '週五', '週六'];