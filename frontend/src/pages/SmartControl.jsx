import React, { useState, useEffect, useCallback } from 'react';
import { getDevices, toggleDevice } from '../api';
import { Power, Car, Wind, Cpu, ShieldAlert } from 'lucide-react';

export default function SmartControl() {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDevices = useCallback(async () => {
    try {
      const res = await getDevices();
      setDevices(res.data);
    } catch (err) {
      console.error("Failed to fetch devices", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDevices();
  }, [fetchDevices]);

  useEffect(() => {
    const handleDeviceUpdate = () => {
      fetchDevices();
    };

    window.addEventListener(
      "device-updated",
      handleDeviceUpdate
    );

    return () => {
      window.removeEventListener(
        "device-updated",
        handleDeviceUpdate
      );
    };
  }, [fetchDevices]);

  const handleToggle = async (id) => {
    try {
      // Optimistic update
      setDevices(prev =>
        prev.map(d =>
          d.id === id
            ? { ...d, is_on: !d.is_on }
            : d
        )
      );
      await toggleDevice(id);
      // Re-fetch to ensure sync with server
      fetchDevices();
    } catch (err) {
      console.error("Failed to toggle device", err);
      // Revert on failure
      fetchDevices();
    }
  };

  const getDeviceIcon = (type) => {
    switch (type) {
      case 'HVAC': return <Wind size={24} />;
      case 'Vehicle': return <Car size={24} />;
      case 'Appliance': return <Cpu size={24} />;
      default: return <Power size={24} />;
    }
  };

  if (loading) return <div className="text-slate-400">Loading smart devices...</div>;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Smart Control</h2>
          <p className="text-slate-400 mt-1">Manage and automate your connected appliances</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {devices.map(device => (
          <div
            key={device.id}
            className={`relative overflow-hidden bg-slate-800/80 backdrop-blur-xl border p-6 rounded-2xl shadow-xl transition-all duration-300 ${device.is_on
              ? 'border-blue-500/50 shadow-blue-500/10'
              : 'border-slate-700 hover:border-slate-600'
              }`}
          >
            {/* Glow effect when on */}
            {device.is_on && (
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-blue-500/20 blur-3xl rounded-full pointer-events-none"></div>
            )}

            <div className="flex justify-between items-start mb-6">
              <div className={`p-3 rounded-xl ${device.is_on ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-700 text-slate-400'}`}>
                {getDeviceIcon(device.type)}
              </div>

              <button
                onClick={() => handleToggle(device.id)}
                className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:ring-offset-2 focus:ring-offset-slate-900 ${device.is_on ? 'bg-blue-600' : 'bg-slate-600'
                  }`}
              >
                <div className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ease-in-out flex items-center justify-center ${device.is_on ? 'translate-x-6' : 'translate-x-0'
                  }`}>
                  <Power size={12} className={device.is_on ? 'text-blue-600' : 'text-slate-400'} />
                </div>
              </button>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white mb-1">{device.name}</h3>
              <p className="text-sm font-medium text-slate-400 mb-4">{device.type}</p>

              <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
                <span className="text-sm text-slate-400">Power Draw</span>
                <span className={`font-mono font-semibold ${device.is_on ? 'text-amber-400' : 'text-slate-500'}`}>
                  {device.power_draw_w} W
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Automations Teaser */}
      <div className="mt-8 bg-slate-800/30 border border-slate-700 border-dashed rounded-2xl p-8 text-center">
        <ShieldAlert className="mx-auto text-slate-500 mb-3" size={32} />
        <h3 className="text-lg font-medium text-slate-300 mb-1">Agentic Automations</h3>
        <p className="text-sm text-slate-500 max-w-md mx-auto">
          AI Copilot will be integrated here in Week 4 to automatically manage your devices based on grid prices and solar generation.
        </p>
      </div>
    </div>
  );
}
