import React from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import { LayoutDashboard, BarChart3, Settings2, Receipt, Zap } from 'lucide-react';

import LiveDashboard from './pages/LiveDashboard';
import UsageHistory from './pages/UsageHistory';
import SmartControl from './pages/SmartControl';
import Invoices from './pages/Invoices';
import NotFound from './pages/NotFound';
import { Bot, FileQuestion } from "lucide-react";

import FloatingAI from "./components/FloatingAI";

const navItems = [
  { path: '/', label: 'Live Dashboard', icon: <LayoutDashboard size={20} /> },
  { path: '/analytics', label: 'Usage History', icon: <BarChart3 size={20} /> },
  { path: '/devices', label: 'Smart Control', icon: <Settings2 size={20} /> },
  { path: '/billing', label: 'Invoices', icon: <Receipt size={20} /> },

];

function App() {
  return (
    <div className="flex h-screen bg-slate-900 text-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-800 border-r border-slate-700 flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <Zap className="text-yellow-400" size={28} />
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-amber-500">
            VoltStream
          </h1>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive
                  ? 'bg-blue-600/20 text-blue-400 font-medium'
                  : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'
                }`
              }
            >
              {item.icon}
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-700 m-4 rounded-xl bg-slate-800 shadow-inner">
          <div className="text-xs text-slate-400 text-center">
            Tachyon AIML Intern
            <br />
            Prosumer Copilot v4.0
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-slate-900">
        <div className="p-8 max-w-7xl mx-auto">
          <Routes>
            <Route path="/" element={<LiveDashboard />} />
            <Route path="/analytics" element={<UsageHistory />} />
            <Route path="/devices" element={<SmartControl />} />
            <Route path="/billing" element={<Invoices />} />
            <Route path="*" element={<NotFound />} />

          </Routes>
        </div>
      </main>

      <FloatingAI />
    </div>
  );
}

export default App;
