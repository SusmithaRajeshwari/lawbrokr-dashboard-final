import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area } from 'recharts';

interface BitcoinChartProps {
  data: { timestamp: number; price: number }[];
}

const PremiumBitcoinChart: React.FC<BitcoinChartProps> = ({ data }) => {
  // Format data for Recharts
  const chartData = data.map(item => ({
    date: item.timestamp,
    price: item.price,
    displayDate: new Date(item.timestamp).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    })
  }));

  // Custom tooltip - EXACT like reference
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-900 border border-gray-600 rounded-lg p-3 shadow-xl">
          <p className="text-white font-bold text-lg">
            ${payload[0].value.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </p>
          <p className="text-gray-400 text-sm">
            {new Date(label).toLocaleDateString('en-US', { 
              month: 'short', 
              day: 'numeric',
              year: 'numeric'
            })}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-80 bg-dark-300 rounded-lg">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart 
          data={chartData} 
          margin={{ top: 15, right: 15, left: 15, bottom: 15 }}
        >
          {/* STRONG BLUE GRADIENT like reference */}
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.8}/>   {/* Ultra strong */}
                <stop offset="40%" stopColor="#3B82F6" stopOpacity={0.4}/>  {/* Very visible */}
                <stop offset="80%" stopColor="#3B82F6" stopOpacity={0.1}/>  {/* Still there */}
                <stop offset="100%" stopColor="#3B82F6" stopOpacity={0}/>   {/* Transparent */}
            </linearGradient>
          </defs>
          
          {/* AREA WITH STRONG GRADIENT */}
          <Area
            type="monotone"
            dataKey="price"
            stroke="none"
            fill="url(#colorPrice)"
            fillOpacity={1}
          />
          
          {/* PROMINENT GRID LINES */}
          <CartesianGrid 
            strokeDasharray="3 3" 
            vertical={true}
            horizontal={true}
            stroke="#374151"
            strokeOpacity={0.3}
          />
          
          {/* X AXIS */}
          <XAxis
            dataKey="date"
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#6B7280', fontSize: 11, fontWeight: 500 }}
            tickFormatter={(value) => {
              const date = new Date(value);
              return date.toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric' 
              });
            }}
            interval="preserveStartEnd"
            minTickGap={25}
          />
          
          {/* Y AXIS */}
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#6B7280', fontSize: 11, fontWeight: 500 }}
            tickFormatter={(value) => `$${(value/1000).toFixed(0)}K`}
            domain={['dataMin - 3000', 'dataMax + 3000']}
            width={40}
          />
          
          {/* TOOLTIP */}
          <Tooltip 
            content={<CustomTooltip />}
            cursor={{ 
              stroke: '#6B7280', 
              strokeWidth: 1, 
              strokeDasharray: '3 3',
              strokeOpacity: 0.5
            }}
          />
          
          {/* BLUE LINE like reference */}
          <Line
            type="monotone"
            dataKey="price"
            stroke="#3B82F6"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ 
              r: 5, 
              fill: "#3B82F6", 
              stroke: "#ffffff", 
              strokeWidth: 2,
              className: "shadow-lg"
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PremiumBitcoinChart;