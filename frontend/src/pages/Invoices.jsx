import React, { useState, useEffect } from 'react';
import { getBillingSummary } from '../api';
import { CreditCard, TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function Invoices() {
  const [billing, setBilling] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBilling = async () => {
      try {
        const res = await getBillingSummary();
        setBilling(res.data);
      } catch (err) {
        console.error("Failed to fetch billing summary", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBilling();
  }, []);

  if (loading) return <div className="text-slate-400">Loading billing information...</div>;
  if (!billing) return <div>Failed to load billing data</div>;

  const isOverBudget = billing.projected_bill > billing.budget_limit;
  const percentageUsed = Math.min(100, (billing.current_balance / billing.budget_limit) * 100);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white tracking-tight">Billing & Invoices</h2>
        <p className="text-slate-400 mt-1">Track your monthly energy costs and budget</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Current Balance */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-800/80 border border-slate-700 p-8 rounded-3xl shadow-xl relative overflow-hidden group">
          <div className="absolute -right-6 -top-6 w-32 h-32 bg-blue-500/10 blur-2xl rounded-full group-hover:bg-blue-500/20 transition-all duration-500"></div>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-blue-500/20 rounded-xl">
              <CreditCard className="text-blue-400" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-slate-200">Current Balance</h3>
          </div>
          
          <div className="mb-6">
            <span className="text-5xl font-black text-white">${billing.current_balance.toFixed(2)}</span>
            <span className="text-slate-400 ml-2">USD</span>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Budget Limit: ${billing.budget_limit.toFixed(2)}</span>
              <span className="text-slate-300 font-medium">{percentageUsed.toFixed(0)}% used</span>
            </div>
            <div className="h-2 w-full bg-slate-700 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-1000 ${percentageUsed > 90 ? 'bg-red-500' : 'bg-blue-500'}`}
                style={{ width: `${percentageUsed}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Projected Bill */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-800/80 border border-slate-700 p-8 rounded-3xl shadow-xl relative overflow-hidden group">
          <div className={`absolute -right-6 -top-6 w-32 h-32 blur-2xl rounded-full transition-all duration-500 ${isOverBudget ? 'bg-red-500/10 group-hover:bg-red-500/20' : 'bg-green-500/10 group-hover:bg-green-500/20'}`}></div>
          
          <div className="flex items-center gap-4 mb-6">
            <div className={`p-3 rounded-xl ${isOverBudget ? 'bg-red-500/20' : 'bg-green-500/20'}`}>
              <TrendingUp className={isOverBudget ? 'text-red-400' : 'text-green-400'} size={24} />
            </div>
            <h3 className="text-xl font-semibold text-slate-200">Projected Bill</h3>
          </div>
          
          <div className="mb-6">
            <span className="text-5xl font-black text-white">${billing.projected_bill.toFixed(2)}</span>
            <span className="text-slate-400 ml-2">USD</span>
          </div>

          <div className={`p-4 rounded-xl flex items-start gap-3 ${isOverBudget ? 'bg-red-500/10 border border-red-500/20' : 'bg-green-500/10 border border-green-500/20'}`}>
            {isOverBudget ? (
              <>
                <AlertCircle className="text-red-400 shrink-0 mt-0.5" size={20} />
                <div>
                  <h4 className="text-red-400 font-medium mb-1">Budget Alert</h4>
                  <p className="text-red-300/80 text-sm">You are projected to exceed your budget by ${(billing.projected_bill - billing.budget_limit).toFixed(2)}. Consider turning off some appliances.</p>
                </div>
              </>
            ) : (
              <>
                <CheckCircle2 className="text-green-400 shrink-0 mt-0.5" size={20} />
                <div>
                  <h4 className="text-green-400 font-medium mb-1">On Track</h4>
                  <p className="text-green-300/80 text-sm">You are on track to stay within your monthly budget limit.</p>
                </div>
              </>
            )}
          </div>
        </div>

      </div>
      
      {/* Recent Transactions Stub */}
      <div className="mt-8 bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-2xl p-6 shadow-xl">
        <h3 className="text-lg font-semibold text-white mb-4">Recent Invoices</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-400 uppercase bg-slate-800/50 border-b border-slate-700">
              <tr>
                <th className="px-6 py-3 rounded-tl-lg">Date</th>
                <th className="px-6 py-3">Description</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 rounded-tr-lg">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-300">Apr 01, 2026</td>
                <td className="px-6 py-4 text-slate-400">Monthly Grid Usage</td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 text-xs font-medium bg-green-500/10 text-green-400 rounded-full border border-green-500/20">Paid</span>
                </td>
                <td className="px-6 py-4 font-mono text-white">$42.50</td>
              </tr>
              <tr className="hover:bg-slate-700/30 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-300">Mar 01, 2026</td>
                <td className="px-6 py-4 text-slate-400">Monthly Grid Usage</td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 text-xs font-medium bg-green-500/10 text-green-400 rounded-full border border-green-500/20">Paid</span>
                </td>
                <td className="px-6 py-4 font-mono text-white">$58.20</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
