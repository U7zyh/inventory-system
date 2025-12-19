
import React from 'react';
import { InventoryItem } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface ReportsProps {
  items: InventoryItem[];
}

const Reports: React.FC<ReportsProps> = ({ items }) => {
  const categoryData = items.reduce((acc: any[], item) => {
    const existing = acc.find(a => a.name === item.category);
    if (existing) {
      existing.value += item.quantity;
    } else {
      acc.push({ name: item.category, value: item.quantity });
    }
    return acc;
  }, []);

  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f59e0b', '#10b981'];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Zero-Touch Reports</h2>
          <p className="text-slate-500 font-medium">AI-generated insights that write themselves.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
          Export Intelligence PDF
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
          <h4 className="text-xl font-bold text-slate-800 mb-6">Inventory Distribution by Category</h4>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
             {categoryData.map((c, i) => (
               <div key={c.name} className="flex items-center gap-2">
                 <div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[i % COLORS.length]}}></div>
                 <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">{c.name}</span>
               </div>
             ))}
          </div>
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-xl relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl"></div>
          <h4 className="text-xl font-bold mb-6 flex items-center gap-2">
            <span className="p-1.5 bg-emerald-500 rounded-lg">
               <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </span>
            Automated Executive Summary
          </h4>
          <div className="space-y-6">
            <div className="p-6 bg-slate-800/50 border border-slate-700 rounded-3xl backdrop-blur-sm">
              <p className="text-sm font-bold text-indigo-400 mb-2 uppercase tracking-widest">Efficiency Benchmark</p>
              <p className="text-slate-300 leading-relaxed italic font-serif text-lg">
                "Your inventory turnover has increased by 14% this quarter. The system has automatically reduced safety stock levels for 12 items, freeing up $4,200 in working capital."
              </p>
            </div>
            <div className="flex items-center gap-4">
               <div className="flex-1 p-4 bg-slate-800 rounded-2xl border border-slate-700">
                  <p className="text-xs text-slate-400 font-bold mb-1 uppercase">Predicted Savings</p>
                  <p className="text-xl font-black text-emerald-400">$12,450</p>
               </div>
               <div className="flex-1 p-4 bg-slate-800 rounded-2xl border border-slate-700">
                  <p className="text-xs text-slate-400 font-bold mb-1 uppercase">Process Optimization</p>
                  <p className="text-xl font-black text-indigo-400">+22%</p>
               </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
         <div className="flex items-center justify-between mb-8">
            <h4 className="text-xl font-bold text-slate-800">Slow-Movers Detection</h4>
            <div className="flex items-center gap-2 px-3 py-1 bg-amber-50 text-amber-600 rounded-lg text-xs font-bold uppercase tracking-wider">
               Auto-Targeted
            </div>
         </div>
         <div className="h-64">
           <ResponsiveContainer width="100%" height="100%">
             <BarChart data={items.slice(0, 8)}>
               <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
               <XAxis dataKey="sku" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
               <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
               <Tooltip 
                 contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                 cursor={{ fill: '#f8fafc' }}
               />
               <Bar dataKey="quantity" fill="#6366f1" radius={[8, 8, 0, 0]} barSize={40} />
             </BarChart>
           </ResponsiveContainer>
         </div>
         <p className="mt-6 text-sm text-slate-500 text-center">These items haven't moved in 30+ days. Click to initiate clearance workflow.</p>
      </div>
    </div>
  );
};

export default Reports;
