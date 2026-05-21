import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const mockData = [
  { time: '06:00', occupancy: 10 },
  { time: '08:00', occupancy: 85 },
  { time: '10:00', occupancy: 95 },
  { time: '12:00', occupancy: 80 },
  { time: '14:00', occupancy: 90 },
  { time: '16:00', occupancy: 60 },
  { time: '18:00', occupancy: 30 },
];

export const OccupancyChart = () => {
  return (
    <div className="h-[300px] w-full mt-4 text-xs font-mono">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={mockData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorOccupancy" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00E5FF" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#00E5FF" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
          <XAxis dataKey="time" stroke="rgba(255,255,255,0.4)" tick={{ fill: 'rgba(255,255,255,0.4)' }} />
          <YAxis stroke="rgba(255,255,255,0.4)" tick={{ fill: 'rgba(255,255,255,0.4)' }} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#121212', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
            itemStyle={{ color: '#00E5FF' }}
          />
          <Area type="monotone" dataKey="occupancy" stroke="#00E5FF" strokeWidth={2} fillOpacity={1} fill="url(#colorOccupancy)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
