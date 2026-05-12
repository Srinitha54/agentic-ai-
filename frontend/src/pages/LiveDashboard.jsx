import React, { useState, useEffect } from 'react';
import { getLiveDashboard } from '../api';
import { Activity, Zap, Sun, ArrowDownToLine, ArrowUpFromLine } from 'lucide-react';
import { RadialBarChart, RadialBar, Legend, Tooltip, ResponsiveContainer } from 'recharts';

export default function LiveDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Polling every 5 seconds for live feel
    const fetchData = async () => {
      try {
        const res = await getLiveDashboard();
        setData(res.data);
      } catch (err) {
        console.error("Failed to fetch live data", err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  if (loading) return <div className="animate-pulse flex space-x-4"><div className="flex-1 space-y-6 py-1"><div className="h-2 bg-slate-700 rounded"></div><div className="space-y-3"><div className="grid grid-cols-3 gap-4"><div className="h-2 bg-slate-700 rounded col-span-2"></div><div className="h-2 bg-slate-700 rounded col-span-1"></div></div><div className="h-2 bg-slate-700 rounded"></div></div></div></div>;
  if (!data) return <div>Failed to load live data</div>;

  const chartData = [
    { name: 'Grid Draw', uv: data.grid_draw_kw, fill: '#ef4444' }, // red-500
    { name: 'Solar Gen', uv: data.solar_generation_kw, fill: '#22c55e' }, // green-500
  ];

  const isNetPositive = data.net_usage_kw > 0;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Live Dashboard</h2>
          <p className="text-slate-400 mt-1">Real-time energy monitoring for your property</p>
        </div>
        <div className="flex items-center gap-2 bg-slate-800 px-4 py-2 rounded-full border border-slate-700">
          <Activity className="text-green-400 animate-pulse" size={18} />
          <span className="text-sm font-medium text-slate-300">Live Connection</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Grid Draw Card */}
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 p-6 rounded-2xl shadow-xl hover:shadow-red-500/10 transition-all duration-300">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-400">Current Grid Draw</p>
              <h3 className="text-4xl font-bold text-white mt-2">{data.grid_draw_kw} <span className="text-xl text-slate-500 font-normal">kW</span></h3>
            </div>
            <div className="p-3 bg-red-500/20 rounded-xl">
              <Zap className="text-red-500" size={24} />
            </div>
          </div>
        </div>

        {/* Solar Generation Card */}
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 p-6 rounded-2xl shadow-xl hover:shadow-green-500/10 transition-all duration-300">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-400">Solar Generation</p>
              <h3 className="text-4xl font-bold text-white mt-2">{data.solar_generation_kw} <span className="text-xl text-slate-500 font-normal">kW</span></h3>
            </div>
            <div className="p-3 bg-green-500/20 rounded-xl">
              <Sun className="text-green-500" size={24} />
            </div>
          </div>
        </div>

        {/* Net Usage Card */}
        <div className={`bg-slate-800/50 backdrop-blur-xl border border-slate-700 p-6 rounded-2xl shadow-xl transition-all duration-300 ${isNetPositive ? 'hover:shadow-amber-500/10' : 'hover:shadow-blue-500/10'}`}>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-400">Net Usage</p>
              <h3 className="text-4xl font-bold text-white mt-2">{Math.abs(data.net_usage_kw)} <span className="text-xl text-slate-500 font-normal">kW</span></h3>
              <p className={`text-sm mt-2 font-medium flex items-center gap-1 ${isNetPositive ? 'text-amber-500' : 'text-blue-400'}`}>
                {isNetPositive ? <ArrowDownToLine size={16} /> : <ArrowUpFromLine size={16} />}
                {isNetPositive ? 'Drawing from Grid' : 'Sending to Grid'}
              </p>
            </div>
            <div className={`p-3 rounded-xl ${isNetPositive ? 'bg-amber-500/20' : 'bg-blue-500/20'}`}>
              <Activity className={isNetPositive ? 'text-amber-500' : 'text-blue-400'} size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-slate-800/30 border border-slate-700 rounded-2xl p-6 shadow-xl h-96">
         <h3 className="text-lg font-semibold mb-4">Power Flow Balance</h3>
         <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart cx="50%" cy="50%" innerRadius="30%" outerRadius="100%" barSize={30} data={chartData}>
              <RadialBar
                minAngle={15}
                label={{ position: 'insideStart', fill: '#fff' }}
                background={{ fill: '#1e293b' }}
                clockWise
                dataKey="uv"
              />
              <Legend iconSize={10} layout="vertical" verticalAlign="middle" wrapperStyle={{ top: 0, left: 350, lineHeight: '24px' }} />
              <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '0.5rem' }} />
            </RadialBarChart>
          </ResponsiveContainer>
      </div>

    </div>
  );
}
