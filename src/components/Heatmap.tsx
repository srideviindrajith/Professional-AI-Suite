import React, { useState } from 'react';
import { heatmapData, getHeatmapColor } from '../data/mockData';

const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const hours = Array.from({ length: 24 }, (_, i) => i);

const Heatmap: React.FC = () => {
  const [hoveredCell, setHoveredCell] = useState<{ hour: number; day: string; value: number } | null>(null);

  const getValue = (hour: number, day: string): number => {
    const row = heatmapData.find((h) => h.hour === hour);
    if (!row) return 0;
    const dayKey = day.toLowerCase() as keyof typeof row;
    return typeof row[dayKey] === 'number' ? (row[dayKey] as number) : 0;
  };

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white">Activity Heatmap</h3>
          <p className="text-xs text-dark-400 mt-1">User engagement by hour and day</p>
        </div>
        {hoveredCell && (
          <div className="px-3 py-2 rounded-lg bg-accent-500/10 border border-accent-500/20">
            <span className="text-xs text-dark-400">{hoveredCell.day} {hoveredCell.hour}:00 - </span>
            <span className="text-xs font-medium text-accent-400">{hoveredCell.value} active users</span>
          </div>
        )}
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[600px]">
          {/* Header with days */}
          <div className="flex mb-2">
            <div className="w-12" />
            {days.map((day) => (
              <div key={day} className="flex-1 text-center">
                <span className="text-xs text-dark-400">{day}</span>
              </div>
            ))}
          </div>

          {/* Grid */}
          <div className="space-y-1">
            {hours.map((hour) => (
              <div key={hour} className="flex items-center">
                <div className="w-12 text-right pr-2">
                  <span className="text-xs text-dark-500">{hour.toString().padStart(2, '0')}:00</span>
                </div>
                <div className="flex-1 flex gap-1">
                  {days.map((day) => {
                    const value = getValue(hour, day);
                    return (
                      <div
                        key={`${hour}-${day}`}
                        className="flex-1 h-5 rounded cursor-pointer transition-all hover:ring-2 hover:ring-white/20"
                        style={{ backgroundColor: getHeatmapColor(value) }}
                        onMouseEnter={() => setHoveredCell({ hour, day, value })}
                        onMouseLeave={() => setHoveredCell(null)}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-end gap-2 mt-4">
            <span className="text-xs text-dark-500">Less</span>
            {Array.from({ length: 5 }, (_, i) => (
              <div
                key={i}
                className="w-4 h-4 rounded"
                style={{ backgroundColor: getHeatmapColor(i * 25) }}
              />
            ))}
            <span className="text-xs text-dark-500">More</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Heatmap;
