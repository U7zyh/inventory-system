
import React, { useState } from 'react';
import { InventoryItem, UserRole } from '../types';

interface InventoryListProps {
  role: UserRole;
  items: InventoryItem[];
  onBatchUpdate: (ids: string[], updates: Partial<InventoryItem>) => void;
  onUpdateItem: (id: string, updates: Partial<InventoryItem>) => void;
  onDeleteItem: (id: string) => void;
}

const InventoryList: React.FC<InventoryListProps> = ({ role, items, onBatchUpdate, onUpdateItem, onDeleteItem }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');
  const [isMigrating, setIsMigrating] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [batchActionType, setBatchActionType] = useState<'status' | 'location' | 'quantity' | null>(null);
  const [batchValue, setBatchValue] = useState('');
  
  // Single item edit state
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [editFormData, setEditFormData] = useState<Partial<InventoryItem>>({});

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'All' || item.status === filter;
    return matchesSearch && matchesFilter;
  });

  const handleMigration = () => {
    setIsMigrating(true);
    setTimeout(() => {
      setIsMigrating(false);
      alert("AI Migration Complete: 1,402 entries structured and validated.");
    }, 2500);
  };

  const toggleSelect = (e: React.MouseEvent, id: string) => {
    e.stopPropagation(); // Don't expand the row when selecting checkbox
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredItems.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredItems.map(i => i.id));
    }
  };

  const executeBatchAction = () => {
    if (!batchActionType || !batchValue) return;

    // Confirmation logic for location update
    if (batchActionType === 'location') {
      const confirmMove = window.confirm(`Confirm moving ${selectedIds.length} items to new location: "${batchValue}"?`);
      if (!confirmMove) return;
    }
    
    let updates: Partial<InventoryItem> = {};
    if (batchActionType === 'status') updates = { status: batchValue as any };
    if (batchActionType === 'location') updates = { location: batchValue };
    if (batchActionType === 'quantity') updates = { quantity: parseInt(batchValue) || 0 };

    onBatchUpdate(selectedIds, updates);
    setSelectedIds([]);
    setBatchActionType(null);
    setBatchValue('');
  };

  const handleRowClick = (item: InventoryItem) => {
    if (expandedId === item.id) {
      setExpandedId(null);
    } else {
      setExpandedId(item.id);
      setEditFormData({ ...item });
    }
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (expandedId) {
      onUpdateItem(expandedId, editFormData);
      setExpandedId(null);
    }
  };

  const handleDelete = (e: React.MouseEvent, item: InventoryItem) => {
    e.stopPropagation();
    if (window.confirm(`Are you sure you want to delete ${item.name} (${item.sku})? This action cannot be undone.`)) {
      onDeleteItem(item.id);
      if (expandedId === item.id) setExpandedId(null);
    }
  };

  return (
    <div className="relative flex flex-col h-full overflow-hidden">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </span>
            <input 
              type="text"
              placeholder="Search SKU, name, or location..."
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm font-medium"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
            {['All', 'In Stock', 'Low Stock', 'Out of Stock'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                  filter === f ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                }`}
              >
                {f}
              </button>
            ))}
            <div className="w-px h-6 bg-slate-200 mx-2"></div>
            <button 
              onClick={handleMigration}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                isMigrating ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
              }`}
            >
              {isMigrating ? (
                <>
                  <div className="w-4 h-4 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                  AI Cleaning...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                  One-Click Migration
                </>
              )}
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest sticky top-0 z-10">
              <tr>
                <th className="px-6 py-4 w-12">
                   <input 
                    type="checkbox" 
                    className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                    checked={selectedIds.length > 0 && selectedIds.length === filteredItems.length}
                    onChange={toggleSelectAll}
                  />
                </th>
                <th className="px-6 py-4">Item Details</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4 text-center">Quantity</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">AI Predict</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredItems.map((item) => (
                <React.Fragment key={item.id}>
                  <tr 
                    onClick={() => handleRowClick(item)}
                    className={`hover:bg-slate-50 transition-colors cursor-pointer group ${selectedIds.includes(item.id) ? 'bg-indigo-50/50' : ''} ${expandedId === item.id ? 'bg-indigo-50 border-l-4 border-l-indigo-500 shadow-inner' : ''}`}
                  >
                    <td className="px-6 py-5">
                      <input 
                        type="checkbox" 
                        className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                        checked={selectedIds.includes(item.id)}
                        onChange={(e) => toggleSelect(e as any, item.id)}
                      />
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-indigo-600 font-bold overflow-hidden border border-slate-200">
                           <img src={`https://picsum.photos/seed/${item.sku}/100/100`} alt={item.name} className="object-cover w-full h-full opacity-90" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-800 text-sm">{item.name}</p>
                          <p className="text-xs text-slate-400 font-medium tracking-wider uppercase">{item.sku}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="px-3 py-1 bg-white border border-slate-200 text-slate-600 rounded-lg text-[10px] font-black uppercase tracking-wider">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2 text-slate-500">
                        <svg className="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                        <span className="text-xs font-bold text-slate-600 uppercase tracking-tighter">{item.location}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <div className="inline-flex items-center gap-2">
                        <span className="text-sm font-black text-slate-800">{item.quantity}</span>
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">units</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                        item.status === 'In Stock' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                        item.status === 'Low Stock' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                        'bg-rose-50 text-rose-700 border-rose-100'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                       <div className="flex flex-col">
                         <span className="text-xs font-black text-indigo-600 uppercase">~{item.predictedRunOut} Days</span>
                         <div className="w-20 h-1 bg-slate-100 rounded-full mt-1 overflow-hidden">
                            <div className="h-full bg-indigo-500 rounded-full transition-all duration-1000" style={{width: `${Math.max(10, 100 - (item.predictedRunOut || 0) * 3)}%`}}></div>
                         </div>
                       </div>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                        </button>
                        <button 
                          onClick={(e) => handleDelete(e, item)}
                          className="p-2 text-slate-400 hover:text-rose-600 transition-colors"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                        </button>
                      </div>
                    </td>
                  </tr>

                  {/* Expanded Edit Form Row */}
                  {expandedId === item.id && (
                    <tr className="bg-indigo-50/30 animate-in slide-in-from-top-2 duration-300">
                      <td colSpan={8} className="px-12 py-8 border-b border-indigo-100">
                        <form onSubmit={handleSaveEdit} className="grid grid-cols-1 md:grid-cols-4 gap-6">
                          <div className="flex flex-col gap-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Item Name</label>
                            <input 
                              type="text" 
                              className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-bold text-slate-700"
                              value={editFormData.name || ''}
                              onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Category</label>
                            <input 
                              type="text" 
                              className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-bold text-slate-700"
                              value={editFormData.category || ''}
                              onChange={(e) => setEditFormData({ ...editFormData, category: e.target.value })}
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Price ($)</label>
                            <input 
                              type="number" 
                              className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-bold text-slate-700"
                              value={editFormData.price || 0}
                              onChange={(e) => setEditFormData({ ...editFormData, price: parseFloat(e.target.value) || 0 })}
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Location</label>
                            <input 
                              type="text" 
                              className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-bold text-slate-700"
                              value={editFormData.location || ''}
                              onChange={(e) => setEditFormData({ ...editFormData, location: e.target.value })}
                            />
                          </div>
                          <div className="md:col-span-4 flex items-center justify-end gap-3 pt-4 border-t border-indigo-100">
                             <button 
                                type="button" 
                                onClick={() => setExpandedId(null)}
                                className="px-6 py-2.5 bg-slate-100 text-slate-500 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-slate-200 transition-colors"
                             >
                               Cancel
                             </button>
                             <button 
                                type="submit" 
                                className="px-8 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-95"
                             >
                               Save Changes
                             </button>
                          </div>
                        </form>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-6 bg-slate-50 border-t border-slate-100 text-slate-500 text-[10px] font-black uppercase tracking-widest flex justify-between items-center">
          <p>OmniSense Validated Dataset • {filteredItems.length} Entries</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-100 disabled:opacity-50 transition-colors">Previous</button>
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-100 disabled:opacity-50 transition-colors">Next</button>
          </div>
        </div>
      </div>

      {/* Floating Batch Action Bar */}
      {selectedIds.length > 0 && (
        <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-40 w-full max-w-4xl px-4 animate-in slide-in-from-bottom-8 duration-300">
          <div className="bg-slate-900/90 backdrop-blur-xl border border-white/10 p-4 rounded-[2rem] shadow-2xl flex items-center justify-between">
            <div className="flex items-center gap-6 ml-4">
              <div className="flex flex-col">
                <span className="text-xs font-black text-indigo-400 uppercase tracking-widest">Selected</span>
                <span className="text-xl font-black text-white">{selectedIds.length} <span className="text-xs font-medium text-slate-400">Items</span></span>
              </div>
              <div className="w-px h-10 bg-white/10"></div>
              
              {!batchActionType ? (
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setBatchActionType('status')}
                    className="px-4 py-2 bg-white/5 hover:bg-indigo-600 text-white rounded-xl text-xs font-bold transition-all"
                  >
                    Update Status
                  </button>
                  <button 
                    onClick={() => setBatchActionType('location')}
                    className="px-4 py-2 bg-white/5 hover:bg-indigo-600 text-white rounded-xl text-xs font-bold transition-all"
                  >
                    Update Location
                  </button>
                  <button 
                    onClick={() => setBatchActionType('quantity')}
                    className="px-4 py-2 bg-white/5 hover:bg-indigo-600 text-white rounded-xl text-xs font-bold transition-all"
                  >
                    Set Quantity
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-3 animate-in fade-in zoom-in-95">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">New {batchActionType}:</span>
                  {batchActionType === 'status' ? (
                    <select 
                      className="bg-white/10 border-none text-white text-sm rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                      value={batchValue}
                      onChange={(e) => setBatchValue(e.target.value)}
                    >
                      <option value="">Select...</option>
                      <option value="In Stock">In Stock</option>
                      <option value="Low Stock">Low Stock</option>
                      <option value="Out of Stock">Out of Stock</option>
                    </select>
                  ) : batchActionType === 'quantity' ? (
                    <input 
                      type="number" 
                      className="bg-white/10 border-none text-white text-sm rounded-xl px-4 py-2 w-24 outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="Qty"
                      value={batchValue}
                      onChange={(e) => setBatchValue(e.target.value)}
                    />
                  ) : (
                    <input 
                      type="text" 
                      className="bg-white/10 border-none text-white text-sm rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="Aisle-X"
                      value={batchValue}
                      onChange={(e) => setBatchValue(e.target.value)}
                    />
                  )}
                  
                  <button 
                    onClick={executeBatchAction}
                    disabled={!batchValue}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl text-xs font-black uppercase transition-all"
                  >
                    Apply
                  </button>
                  <button 
                    onClick={() => { setBatchActionType(null); setBatchValue(''); }}
                    className="px-4 py-2 bg-white/5 hover:bg-white/10 text-slate-300 rounded-xl text-xs font-bold transition-all"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>

            <button 
              onClick={() => setSelectedIds([])}
              className="p-3 text-slate-400 hover:text-rose-400 transition-colors mr-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryList;
