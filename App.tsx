
import React, { useState, useEffect } from 'react';
import { UserRole, InventoryItem, BusinessProfile, ScanEvent } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import InventoryList from './components/InventoryList';
import ARDashboard from './components/ARDashboard';
import Onboarding from './components/Onboarding';
import InventoryBot from './components/InventoryBot';
import Reports from './components/Reports';
import Team from './components/Team';
import LandingPage from './components/LandingPage';
import Auth from './components/Auth';
import { getBusinessProfiling } from './services/geminiService';

type AppState = 'landing' | 'auth' | 'onboarding' | 'main';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('landing');
  const [role, setRole] = useState<UserRole>(UserRole.MANAGER);
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [scanHistory, setScanHistory] = useState<ScanEvent[]>([]);
  const [profile, setProfile] = useState<BusinessProfile>({
    industry: '',
    size: '',
    focus: '',
    workflow: '',
    onboardingComplete: false
  });
  const [currentView, setCurrentView] = useState('dashboard');
  const [isBotOpen, setIsBotOpen] = useState(false);

  const handleOnboarding = async (p: BusinessProfile) => {
    setProfile(p);
    const initialData = await getBusinessProfiling(p.industry, p.size);
    const enrichedData = initialData.map((item: any) => ({
      ...item,
      id: Math.random().toString(36).substr(2, 9),
      status: item.quantity <= item.minThreshold ? 'Low Stock' : 'In Stock',
      lastCounted: new Date().toLocaleDateString(),
      predictedRunOut: Math.floor(Math.random() * 30) + 1
    }));
    setItems(enrichedData);
    setProfile(prev => ({ ...prev, onboardingComplete: true }));
    setAppState('main');
  };

  const handleUpdateItem = (id: string, updates: Partial<InventoryItem>) => {
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        const newItem = { ...item, ...updates };
        if (updates.quantity !== undefined || updates.minThreshold !== undefined) {
          newItem.status = newItem.quantity <= newItem.minThreshold ? 'Low Stock' : 'In Stock';
          if (newItem.quantity === 0) newItem.status = 'Out of Stock';
        }
        return newItem;
      }
      return item;
    }));
  };

  const handleRecordScan = (itemId: string, action: 'increment' | 'decrement' | 'check', amount: number) => {
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    const newQuantity = action === 'increment' ? item.quantity + amount : action === 'decrement' ? Math.max(0, item.quantity - amount) : item.quantity;
    
    handleUpdateItem(itemId, { 
      quantity: newQuantity,
      lastCounted: new Date().toLocaleDateString()
    });

    const event: ScanEvent = {
      id: Math.random().toString(36).substr(2, 9),
      itemId: item.id,
      itemName: item.name,
      sku: item.sku,
      timestamp: new Date().toLocaleTimeString(),
      action,
      quantityChange: action === 'check' ? 0 : amount
    };

    setScanHistory(prev => [event, ...prev].slice(0, 50));
  };

  const handleDeleteItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const handleBatchUpdate = (ids: string[], updates: Partial<InventoryItem>) => {
    setItems(prev => prev.map(item => {
      if (ids.includes(item.id)) {
        const newItem = { ...item, ...updates };
        if (updates.quantity !== undefined || updates.minThreshold !== undefined) {
          newItem.status = newItem.quantity <= newItem.minThreshold ? 'Low Stock' : 'In Stock';
          if (newItem.quantity === 0) newItem.status = 'Out of Stock';
        }
        return newItem;
      }
      return item;
    }));
  };

  // View Controller
  if (appState === 'landing') {
    return <LandingPage onAction={() => setAppState('auth')} />;
  }

  if (appState === 'auth') {
    return (
      <Auth 
        onAuthSuccess={() => setAppState('onboarding')} 
        onBack={() => setAppState('landing')} 
      />
    );
  }

  if (appState === 'onboarding' && !profile.onboardingComplete) {
    return (
      <Onboarding 
        onComplete={handleOnboarding} 
        onBack={() => setAppState('auth')}
      />
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-inter">
      <Sidebar 
        role={role} 
        currentView={currentView} 
        onViewChange={setCurrentView} 
        onRoleChange={setRole} 
      />
      
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-16 flex items-center justify-between px-8 bg-white border-b border-slate-200 shrink-0">
          <div className="flex items-center gap-6">
            {currentView !== 'dashboard' && (
              <button 
                onClick={() => setCurrentView('dashboard')}
                className="flex items-center gap-2 text-slate-400 hover:text-indigo-600 transition-all group"
              >
                <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center group-hover:border-indigo-200 group-hover:bg-indigo-50 transition-all">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7"></path>
                  </svg>
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest hidden sm:block">Back to Dashboard</span>
              </button>
            )}
            
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
                OmniSense
              </h1>
              <div className="w-px h-6 bg-slate-200"></div>
              <span className="px-2 py-1 bg-slate-100 text-slate-500 rounded text-[10px] font-black uppercase tracking-wider">
                {currentView.replace('-', ' ')}
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest animate-pulse">
               <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
               Live
             </div>
             <button className="p-2 hover:bg-slate-100 rounded-full text-slate-400">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
             </button>
             <div className="w-px h-6 bg-slate-200"></div>
             <button 
                onClick={() => setAppState('landing')} 
                className="text-[10px] font-black text-slate-400 hover:text-rose-500 transition-colors uppercase tracking-[0.2em]"
              >
                Sign Out
              </button>
             <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-indigo-200">
               JD
             </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 scroll-smooth">
          <div className="max-w-7xl mx-auto">
            {currentView === 'dashboard' && <Dashboard role={role} items={items} />}
            {currentView === 'inventory' && (
              <InventoryList 
                role={role} 
                items={items} 
                onBatchUpdate={handleBatchUpdate}
                onUpdateItem={handleUpdateItem}
                onDeleteItem={handleDeleteItem}
              />
            )}
            {currentView === 'ar' && <ARDashboard items={items} onRecordScan={handleRecordScan} scanHistory={scanHistory} />}
            {currentView === 'reports' && <Reports items={items} />}
            {currentView === 'team' && <Team />}
          </div>
        </div>

        {/* Navigation Breadcrumb Footer (Mobile Only) */}
        <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-4 flex justify-around items-center z-40">
           <button onClick={() => setCurrentView('dashboard')} className={`p-2 ${currentView === 'dashboard' ? 'text-indigo-600' : 'text-slate-400'}`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
           </button>
           <button onClick={() => setCurrentView('inventory')} className={`p-2 ${currentView === 'inventory' ? 'text-indigo-600' : 'text-slate-400'}`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
           </button>
           <button onClick={() => setCurrentView('ar')} className={`p-2 ${currentView === 'ar' ? 'text-indigo-600' : 'text-slate-400'}`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
           </button>
        </div>

        <div className="fixed bottom-24 sm:bottom-8 right-8 flex flex-col gap-4">
          <button 
            onClick={() => setIsBotOpen(!isBotOpen)}
            className="w-14 h-14 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110 active:scale-95 group"
          >
            {isBotOpen ? (
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            ) : (
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
            )}
            <span className="absolute right-full mr-4 px-3 py-1 bg-white text-indigo-600 text-[10px] font-black rounded-lg shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest border border-indigo-100">
              OmniAssistant
            </span>
          </button>
        </div>

        {isBotOpen && <InventoryBot items={items} onClose={() => setIsBotOpen(false)} />}
      </main>
    </div>
  );
};

export default App;
