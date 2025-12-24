import React from 'react';
import { SHIFT_CYCLE } from '../constants';

const Legend: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
      <h3 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wider">輪班循環順序 (8天)</h3>
      <div className="flex flex-wrap gap-2 md:gap-4">
        {SHIFT_CYCLE.map((shift, index) => (
          <div key={shift.id} className="flex items-center gap-2">
            <span className="text-xs text-gray-400 font-mono">{index + 1}</span>
            <div className={`px-2 py-1 rounded-md text-xs font-medium border ${shift.color}`}>
              {shift.name}
            </div>
            {index < SHIFT_CYCLE.length - 1 && (
              <span className="text-gray-300">→</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Legend;