import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface HeatGaugeProps {
  score: number;
}

const HeatGauge: React.FC<HeatGaugeProps> = ({ score }) => {
  const data = [
    { name: 'Heat', value: score },
    { name: 'Remaining', value: 100 - score },
  ];

  const getColor = (s: number) => {
      if (s < 30) return '#3b82f6'; // Blue (Cold)
      if (s < 70) return '#eab308'; // Yellow (Warm)
      return '#ef4444'; // Red (Hot)
  };

  const activeColor = getColor(score);
  const COLORS = [activeColor, '#e5e7eb'];

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-white rounded-xl shadow-sm border border-slate-100">
      <h3 className="text-lg font-semibold text-slate-700 mb-2">Topic Heat</h3>
      <div className="w-40 h-40 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              startAngle={180}
              endAngle={0}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pt-10">
          <span className="text-3xl font-bold" style={{ color: activeColor }}>{score}</span>
          <span className="text-xs text-slate-400">/ 100</span>
        </div>
      </div>
      <p className="text-sm text-slate-500 text-center mt-2">
        {score < 30 ? "Low activity detected." : score < 70 ? "Moderate buzz." : "Trending high!"}
      </p>
    </div>
  );
};

export default HeatGauge;
