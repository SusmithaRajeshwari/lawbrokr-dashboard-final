import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface VolumeVolatilityData {
  volume: number;
  volatility: number;
  timestamp: number;
}

interface VolumeVolatilityChartProps {
  data: VolumeVolatilityData[];
  loading?: boolean;
}

const VolumeVolatilityChart: React.FC<VolumeVolatilityChartProps> = ({ data, loading = false }) => {
  console.log('📈 CHART RECEIVED DATA:', data);

  // Calculate dynamic domains based on actual data - UPDATED FOR BITCOIN RANGES
  const getDynamicDomains = () => {
    if (!data.length) return { xDomain: [0, 50000000000], yDomain: [0, 20] };
    
    const volumes = data.map(d => d.volume);
    const volatilities = data.map(d => d.volatility);
    
    const maxVolume = Math.max(...volumes);
    const maxVolatility = Math.max(...volatilities);
    
    return {
      xDomain: [0, Math.max(maxVolume * 1.1, 30000000000)], // At least 30B min range
      yDomain: [0, Math.max(maxVolatility * 1.1, 15)] // At least 15% min range
    };
  };

  const { xDomain, yDomain } = getDynamicDomains();

  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-gray-900 border border-gray-600 rounded-lg p-3 shadow-xl">
          <p className="text-white font-semibold text-sm">
            Volatility: {data.volatility.toFixed(2)}%
          </p>
          <p className="text-gray-400 text-sm">
            Volume: ${(data.volume / 1000000000).toFixed(1)}B
          </p>
          <p className="text-gray-400 text-xs mt-1">
            {new Date(data.timestamp).toLocaleDateString('en-US', { 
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

  // Color based on volatility - UPDATED FOR BITCOIN RANGES
  const getColor = (volatility: number) => {
    if (volatility < 3) return '#10B981';    // Green - low volatility (<3%)
    if (volatility < 8) return '#3B82F6';    // Blue - medium volatility (3-8%)
    return '#EF4444';                        // Red - high volatility (>8%)
  };

  if (loading) {
    return (
      <div className="w-full h-80 bg-dark-300 rounded-lg flex items-center justify-center">
        <div className="text-white">Loading volume vs volatility data...</div>
      </div>
    );
  }

  // Debug info
  if (data.length > 0) {
    console.log('🎯 FINAL CHART CONFIG:');
    console.log('Data points:', data.length);
    console.log('X Domain (Volume):', xDomain.map(v => `$${(v / 1000000000).toFixed(0)}B`));
    console.log('Y Domain (Volatility):', yDomain.map(v => `${v.toFixed(1)}%`));
  }

  return (
    <div className="w-full h-80 bg-dark-300 rounded-lg p-4">
      <div className="text-white font-semibold mb-4">Volume vs Price Volatility</div>
      <ResponsiveContainer width="100%" height="90%">
        <ScatterChart
          data={data}
          margin={{ top: 20, right: 20, left: 20, bottom: 20 }}
        >
          {/* Grid */}
          <CartesianGrid 
            strokeDasharray="3 3" 
            stroke="#374151"
            strokeOpacity={0.3}
          />
          
          {/* X Axis - Volume in Billions */}
          <XAxis
            type="number"
            dataKey="volume"
            name="Volume"
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#6B7280', fontSize: 11 }}
            tickFormatter={(value) => `$${(value / 1000000000).toFixed(0)}B`}
            domain={xDomain}
          />
          
          {/* Y Axis - Volatility */}
          <YAxis
            type="number"
            dataKey="volatility"
            name="Volatility"
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#6B7280', fontSize: 11 }}
            tickFormatter={(value) => `${value.toFixed(1)}%`}
            domain={yDomain}
          />
          
          {/* Tooltip */}
          <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
          
          {/* Scatter Points with Color Coding */}
          <Scatter name="Volume vs Volatility" fill="#8884d8">
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={getColor(entry.volatility)} 
                r={6}
              />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
};

export default VolumeVolatilityChart;