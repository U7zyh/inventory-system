
import React, { useState } from 'react';

const Team: React.FC = () => {
  const [tasks, setTasks] = useState([
    { id: 1, user: 'Sarah W.', task: 'Complete Cycle Count Aisle 4', status: 'In Progress', priority: 'High', time: '2h ago' },
    { id: 2, user: 'Mike T.', task: 'Receive PO-102 Electronics', status: 'Completed', priority: 'Medium', time: '1h ago' },
    { id: 3, user: 'Jessica K.', task: 'Investigate Discrepancy SKU-882', status: 'Pending', priority: 'Critical', time: '15m ago' },
  ]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="lg:col-span-2 space-y-8">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Team Collaboration</h2>
          <p className="text-slate-500 font-medium">Coordinate, communicate, and win together.</p>
        </div>

        <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h4 className="text-xl font-bold text-slate-800">Active Task Board</h4>
            <button className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-100 transition-all">
              Assign New Task
            </button>
          </div>
          <div className="divide-y divide-slate-50">
            {tasks.map(task => (
              <div key={task.id} className="p-6 hover:bg-slate-50 transition-colors flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-bold text-indigo-600">
                    {task.user.split(' ')[0][0]}{task.user.split(' ')[1][0]}
                  </div>
                  <div>
                    <p className="font-bold text-slate-800">{task.task}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-slate-400 font-medium">{task.user} • {task.time}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest ${
                        task.priority === 'Critical' ? 'bg-rose-100 text-rose-600' :
                        task.priority === 'High' ? 'bg-amber-100 text-amber-600' :
                        'bg-indigo-100 text-indigo-600'
                      }`}>
                        {task.priority}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                   <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                     task.status === 'Completed' ? 'bg-emerald-100 text-emerald-600' :
                     task.status === 'In Progress' ? 'bg-blue-100 text-blue-600' :
                     'bg-slate-100 text-slate-500'
                   }`}>
                     {task.status}
                   </span>
                   <button className="p-2 text-slate-300 hover:text-indigo-600 transition-colors opacity-0 group-hover:opacity-100">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"></path></svg>
                   </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <div className="bg-indigo-600 p-8 rounded-[2.5rem] text-white shadow-2xl shadow-indigo-200">
           <h4 className="text-xl font-bold mb-4">Team Performance</h4>
           <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest mb-2">
                  <span>Task Completion Rate</span>
                  <span>94%</span>
                </div>
                <div className="w-full h-1.5 bg-white/20 rounded-full">
                  <div className="h-full bg-white rounded-full" style={{width: '94%'}}></div>
                </div>
              </div>
              <p className="text-sm text-indigo-100 leading-relaxed">
                "Your team is 12% faster at picking this week compared to last month. Sarah W. is the MVP for accuracy."
              </p>
              <button className="w-full py-4 bg-white text-indigo-600 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-indigo-50 transition-all">
                Send Team Shoutout
              </button>
           </div>
        </div>

        <div className="bg-white p-6 rounded-[2.5rem] border border-slate-200 shadow-sm">
           <h4 className="text-lg font-bold text-slate-800 mb-6">Recent Team Voice Notes</h4>
           <div className="space-y-4">
              <div className="flex items-start gap-4 p-3 hover:bg-slate-50 rounded-2xl transition-all cursor-pointer">
                 <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl shrink-0">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd"></path></svg>
                 </div>
                 <div>
                    <p className="text-sm font-bold text-slate-800">Damaged items in B4</p>
                    <p className="text-xs text-slate-400">Mike T. • Today, 10:45 AM</p>
                 </div>
              </div>
              <div className="flex items-start gap-4 p-3 hover:bg-slate-50 rounded-2xl transition-all cursor-pointer">
                 <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl shrink-0">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd"></path></svg>
                 </div>
                 <div>
                    <p className="text-sm font-bold text-slate-800">Cycle count complete</p>
                    <p className="text-xs text-slate-400">Sarah W. • Today, 9:20 AM</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Team;
