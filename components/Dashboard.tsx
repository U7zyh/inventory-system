
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { UserRole, InventoryItem } from '../types';

interface DashboardProps {
  role: UserRole;
  items: InventoryItem[];
}

const data = [
  { name: 'Mon', sales: 4000, stock: 2400 },
  { name: 'Tue', sales: 3000, stock: 1398 },
  { name: 'Wed', sales: 2000, stock: 9800 },
  { name: 'Thu', sales: 2780, stock: 3908 },
  { name: 'Fri', sales: 1890, stock: 4800 },
  { name: 'Sat', sales: 2390, stock: 3800 },
  { name: 'Sun', sales: 3490, stock: 4300 },
];

const Dashboard: React.FC<DashboardProps> = ({ role, items }) => {
  const lowStockItems = items.filter(i => i.status === 'Low Stock');
  const totalValue = items.reduce((acc, i) => acc + (i.price * i.quantity), 0);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Predictive Summary Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <p className="text-sm font-semibold text-slate-500 mb-1">Total Assets</p>
          <h3 className="text-2xl font-bold">${totalValue.toLocaleString()}</h3>
          <div className="mt-2 text-xs text-green-600 font-bold flex items-center gap-1">
             <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd"></path></svg>
             +12.5% vs last month
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <p className="text-sm font-semibold text-slate-500 mb-1">Active Alerts</p>
          <h3 className="text-2xl font-bold text-rose-500">{lowStockItems.length} Critical</h3>
          <p className="mt-2 text-xs text-slate-400">Predicted out-of-stock in 48h</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <p className="text-sm font-semibold text-slate-500 mb-1">Order Efficiency</p>
          <h3 className="text-2xl font-bold">98.4%</h3>
          <p className="mt-2 text-xs text-indigo-500 font-bold">AI Optimized</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <p className="text-sm font-semibold text-slate-500 mb-1">Storage Usage</p>
          <h3 className="text-2xl font-bold">64%</h3>
          <div className="mt-2 w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500 rounded-full" style={{width: '64%'}}></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h4 className="text-lg font-bold text-slate-800">Inventory Flow & Demand Prediction</h4>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-slate-100 rounded-lg text-xs font-bold text-slate-500">Real-time</span>
              <span className="px-3 py-1 bg-indigo-50 rounded-lg text-xs font-bold text-indigo-600">Smart Forecast</span>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  cursor={{ stroke: '#6366f1', strokeWidth: 2 }}
                />
                <Area type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                <Area type="monotone" dataKey="stock" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Action Items */}
        <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl overflow-hidden relative">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 112 0v1a1 1 0 11-2 0zM13.536 14.95a1 1 0 011.414 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.414zM15.657 14.95l-.707-.707a1 1 0 011.414-1.414l.707.707a1 1 0 01-1.414 1.414z"></path></svg>
          </div>
          <h4 className="text-xl font-bold mb-6 flex items-center gap-2">
            <span className="p-1.5 bg-indigo-500 rounded-lg">
               <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            </span>
            Omni Insights
          </h4>
          <div className="space-y-4">
            <div className="p-4 bg-slate-800 rounded-2xl border border-slate-700 hover:border-indigo-500 transition-colors cursor-pointer group">
              <p className="text-sm font-bold text-indigo-400 mb-1 group-hover:text-indigo-300">Optimization Opportunity</p>
              <p className="text-xs text-slate-400 leading-relaxed">SKU-882 is slow moving. System suggests 20% clearance to free up high-demand bin space.</p>
            </div>
            <div className="p-4 bg-slate-800 rounded-2xl border border-slate-700 hover:border-indigo-500 transition-colors cursor-pointer group">
              <p className="text-sm font-bold text-amber-400 mb-1 group-hover:text-amber-300">Supply Risk Alert</p>
              <p className="text-xs text-slate-400 leading-relaxed">Forecasted heavy rain in transit corridor. Order SKU-991 now to avoid weekend stockout.</p>
            </div>
            <div className="p-4 bg-slate-800 rounded-2xl border border-slate-700 hover:border-indigo-500 transition-colors cursor-pointer group">
              <p className="text-sm font-bold text-emerald-400 mb-1 group-hover:text-emerald-300">New Trend Detected</p>
              <p className="text-xs text-slate-400 leading-relaxed">Regional demand for Category: Electronics is up 15%. Stocking up recommended.</p>
            </div>
          </div>
          <button className="w-full mt-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-sm font-bold transition-all shadow-lg shadow-indigo-600/30">
            Execute All Smart Orders
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
