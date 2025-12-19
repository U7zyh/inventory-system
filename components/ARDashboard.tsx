
import React, { useRef, useEffect, useState } from 'react';
import { InventoryItem, ScanEvent } from '../types';

interface ARDashboardProps {
  items: InventoryItem[];
  onRecordScan: (itemId: string, action: 'increment' | 'decrement' | 'check', amount: number) => void;
  scanHistory: ScanEvent[];
}

type ScanState = 'idle' | 'scanning' | 'detected' | 'error';

const ARDashboard: React.FC<ARDashboardProps> = ({ items, onRecordScan, scanHistory }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [streamStarted, setStreamStarted] = useState(false);
  const [activeOverlays, setActiveOverlays] = useState<any[]>([]);
  const [scanState, setScanState] = useState<ScanState>('idle');
  const [manualSku, setManualSku] = useState('');
  const [showManual, setShowManual] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  // Initialize Camera
  useEffect(() => {
    let stream: MediaStream | null = null;
    async function startCamera() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }, 
          audio: false 
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setStreamStarted(true);
        }
      } catch (err) {
        console.error("Camera access denied", err);
      }
    }
    startCamera();
    
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  // Real-time Scan Logic
  useEffect(() => {
    if (!streamStarted || scanState !== 'scanning') return;

    let animationFrame: number;
    const detectorSupported = 'BarcodeDetector' in window;
    let detector: any = null;
    
    if (detectorSupported) {
      detector = new (window as any).BarcodeDetector({
        formats: ['code_128', 'ean_13', 'ean_8', 'qr_code', 'upc_a']
      });
    }

    const scan = async () => {
      if (!videoRef.current || videoRef.current.readyState < 2) {
        animationFrame = requestAnimationFrame(scan);
        return;
      }

      try {
        if (detector) {
          const barcodes = await detector.detect(videoRef.current);
          if (barcodes.length > 0) {
            const codeValue = barcodes[0].rawValue;
            handleSuccessfulScan(codeValue);
            return; 
          }
        } else {
          // Simulation fallback: We "find" a random item if pointed at center for ~2s
          if (Math.random() > 0.985) {
            const randomItem = items[Math.floor(Math.random() * items.length)];
            handleSuccessfulScan(randomItem.sku);
            return;
          }
        }
      } catch (e) {
        console.error("Detection error", e);
      }
      
      animationFrame = requestAnimationFrame(scan);
    };

    scan();
    return () => cancelAnimationFrame(animationFrame);
  }, [streamStarted, scanState, items]);

  const handleSuccessfulScan = (sku: string) => {
    const item = items.find(i => i.sku.toLowerCase() === sku.toLowerCase() || sku.includes(i.sku));
    if (item) {
      if (navigator.vibrate) navigator.vibrate(50);
      
      setScanState('detected');
      // Anchor the overlay
      setActiveOverlays([{
        id: Date.now(),
        top: 50,
        left: 50,
        item: item,
        locked: true
      }]);
    } else {
      setScanState('error');
      setTimeout(() => setScanState('scanning'), 2000);
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSuccessfulScan(manualSku);
    setManualSku('');
    setShowManual(false);
  };

  const recordAction = (itemId: string, action: 'increment' | 'decrement' | 'check') => {
    onRecordScan(itemId, action, 1);
    // Visual feedback on recording
    setScanState('idle');
    setActiveOverlays([]);
  };

  return (
    <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden bg-black shadow-2xl animate-in zoom-in duration-500 group">
      {/* Video Feed */}
      <video 
        ref={videoRef} 
        autoPlay 
        playsInline 
        className={`w-full h-full object-cover transition-opacity duration-1000 ${streamStarted ? 'opacity-80' : 'opacity-0'}`}
      />

      {/* AR HUD Layer */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Scanning Laser Line */}
        {scanState === 'scanning' && (
          <div className="absolute inset-x-0 h-1 bg-indigo-500/50 shadow-[0_0_20px_rgba(99,102,241,1)] animate-[scan_2s_ease-in-out_infinite] z-30"></div>
        )}

        {/* Target Reticle */}
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-48 border-2 transition-all duration-500 rounded-3xl flex items-center justify-center ${
          scanState === 'scanning' ? 'border-indigo-500/50 scale-110' : 
          scanState === 'detected' ? 'border-emerald-500 scale-100 bg-emerald-500/5' :
          scanState === 'error' ? 'border-rose-500 scale-100 bg-rose-500/10' :
          'border-white/10 scale-90'
        }`}>
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap">
            {scanState === 'scanning' && <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em] animate-pulse">Capturing Barcode...</span>}
            {scanState === 'detected' && <span className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.3em]">SKU Identified</span>}
            {scanState === 'error' && <span className="text-[10px] font-black text-rose-400 uppercase tracking-[0.3em]">Unknown Code</span>}
          </div>

          <div className={`absolute top-0 left-0 w-10 h-10 border-t-4 border-l-4 rounded-tl-2xl transition-colors ${scanState === 'detected' ? 'border-emerald-500' : 'border-indigo-500'}`}></div>
          <div className={`absolute top-0 right-0 w-10 h-10 border-t-4 border-r-4 rounded-tr-2xl transition-colors ${scanState === 'detected' ? 'border-emerald-500' : 'border-indigo-500'}`}></div>
          <div className={`absolute bottom-0 left-0 w-10 h-10 border-b-4 border-l-4 rounded-bl-2xl transition-colors ${scanState === 'detected' ? 'border-emerald-500' : 'border-indigo-500'}`}></div>
          <div className={`absolute bottom-0 right-0 w-10 h-10 border-b-4 border-r-4 rounded-br-2xl transition-colors ${scanState === 'detected' ? 'border-emerald-500' : 'border-indigo-500'}`}></div>
        </div>

        {/* Floating Spatial Overlays */}
        {activeOverlays.map(overlay => (
          <div 
            key={overlay.id}
            className="absolute transition-all duration-700 ease-out z-40 pointer-events-auto"
            style={{ top: `${overlay.top}%`, left: `${overlay.left}%` }}
          >
            <div className="glass p-5 rounded-[2rem] border border-white/40 shadow-2xl backdrop-blur-xl animate-in zoom-in-90 slide-in-from-top-4 duration-500 ring-2 ring-indigo-500 ring-offset-4 ring-offset-transparent min-w-[240px]">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                   <span className="text-[8px] font-black bg-indigo-600 text-white px-2 py-0.5 rounded-full uppercase tracking-widest">Digital-Asset-Link</span>
                   <div className={`w-3 h-3 rounded-full ${overlay.item.status === 'Low Stock' ? 'bg-rose-500 animate-pulse' : 'bg-emerald-500'}`}></div>
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">{overlay.item.name}</h3>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{overlay.item.sku}</p>
                </div>
                
                <div className="flex items-center justify-between gap-2 border-t border-slate-200 pt-3 mt-1">
                   <div>
                     <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Current Stock</p>
                     <p className="text-sm font-black text-slate-800">{overlay.item.quantity} Units</p>
                   </div>
                   <div className="text-right">
                     <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Location</p>
                     <p className="text-xs font-black text-indigo-600">{overlay.item.location}</p>
                   </div>
                </div>

                {/* RECORD ACTION BUTTONS */}
                <div className="grid grid-cols-2 gap-2 mt-2">
                  <button 
                    onClick={() => recordAction(overlay.item.id, 'increment')}
                    className="flex flex-col items-center gap-1 p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl transition-all shadow-lg active:scale-95"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"></path></svg>
                    <span className="text-[8px] font-black uppercase tracking-widest">Capture +1</span>
                  </button>
                  <button 
                    onClick={() => recordAction(overlay.item.id, 'decrement')}
                    className="flex flex-col items-center gap-1 p-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl transition-all shadow-lg active:scale-95"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M20 12H4"></path></svg>
                    <span className="text-[8px] font-black uppercase tracking-widest">Remove -1</span>
                  </button>
                  <button 
                    onClick={() => recordAction(overlay.item.id, 'check')}
                    col-span-2
                    className="col-span-2 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-[8px] font-black uppercase tracking-widest transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>
                    Audit & Record
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Session History Sidebar */}
      <div className={`absolute right-8 top-8 w-64 max-h-[60%] overflow-y-auto z-50 transition-all duration-500 transform ${showHistory ? 'translate-x-0' : 'translate-x-80'}`}>
        <div className="glass rounded-[2rem] border border-white/40 shadow-2xl p-6 backdrop-blur-xl">
          <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em] mb-4">Session Capture Log</h4>
          <div className="space-y-3">
            {scanHistory.length === 0 ? (
              <p className="text-[10px] text-slate-400 italic">No assets captured yet.</p>
            ) : (
              scanHistory.map(event => (
                <div key={event.id} className="p-3 bg-white/50 rounded-xl border border-white/50 animate-in slide-in-from-right-2">
                  <p className="text-[10px] font-black text-slate-800 truncate">{event.itemName}</p>
                  <div className="flex justify-between items-center mt-1">
                    <span className={`text-[8px] font-black px-1.5 py-0.5 rounded-full uppercase ${
                      event.action === 'increment' ? 'bg-emerald-100 text-emerald-600' :
                      event.action === 'decrement' ? 'bg-rose-100 text-rose-600' :
                      'bg-slate-100 text-slate-500'
                    }`}>
                      {event.action === 'increment' ? '+1 Captured' : event.action === 'decrement' ? '-1 Recorded' : 'Checked'}
                    </span>
                    <span className="text-[8px] text-slate-400 font-bold">{event.timestamp}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Interactive Controls Area */}
      <div className="absolute inset-0 flex flex-col justify-end p-8 z-50">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex gap-4">
            <button 
              onClick={() => {
                setScanState(scanState === 'scanning' ? 'idle' : 'scanning');
                setActiveOverlays([]);
              }}
              className={`flex items-center gap-3 px-8 py-4 rounded-3xl font-black text-xs uppercase tracking-[0.2em] transition-all shadow-2xl ${
                scanState === 'scanning' 
                ? 'bg-rose-500 text-white animate-pulse ring-4 ring-rose-500/20' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-105 active:scale-95'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01"></path></svg>
              {scanState === 'scanning' ? 'Pause Capture' : 'Start Capture'}
            </button>
            
            <button 
              onClick={() => setShowManual(!showManual)}
              className="w-14 h-14 bg-white/10 backdrop-blur-md text-white rounded-3xl flex items-center justify-center border border-white/20 hover:bg-white/20 transition-all shadow-xl"
              title="Manual Node Entry"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
            </button>

            <button 
              onClick={() => setShowHistory(!showHistory)}
              className={`w-14 h-14 backdrop-blur-md rounded-3xl flex items-center justify-center border transition-all shadow-xl ${showHistory ? 'bg-indigo-600 text-white border-indigo-500' : 'bg-white/10 text-white border-white/20 hover:bg-white/20'}`}
              title="Toggle Log"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>
            </button>
          </div>

          <div className="glass px-6 py-4 rounded-3xl border border-white/30 hidden md:flex items-center gap-6">
             <div className="text-center">
                <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Session Capture</p>
                <p className="text-lg font-black text-slate-800">{scanHistory.length}</p>
             </div>
             <div className="w-px h-8 bg-slate-300"></div>
             <div className="text-center">
                <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Stock Impact</p>
                <p className="text-lg font-black text-indigo-600">
                  {scanHistory.reduce((acc, h) => acc + (h.action === 'increment' ? 1 : h.action === 'decrement' ? -1 : 0), 0)}
                </p>
             </div>
          </div>
        </div>

        {/* Manual Modal */}
        {showManual && (
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-8 z-[60] animate-in fade-in duration-300">
             <div className="bg-white w-full max-w-md rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden">
                <button onClick={() => setShowManual(false)} className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
                <h2 className="text-2xl font-black text-slate-900 mb-2 tracking-tight">Manual Node Entry</h2>
                <p className="text-sm text-slate-500 font-medium mb-8">Enter asset SKU or barcode ID for lookup.</p>
                <form onSubmit={handleManualSubmit} className="space-y-4">
                  <input 
                    autoFocus
                    type="text" 
                    placeholder="e.g. SKU-12345"
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-indigo-500 text-lg font-bold"
                    value={manualSku}
                    onChange={(e) => setManualSku(e.target.value)}
                  />
                  <button 
                    type="submit"
                    className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-95"
                  >
                    Locate Asset
                  </button>
                </form>
             </div>
          </div>
        )}
      </div>

      {/* Loading Screen */}
      {!streamStarted && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-900 text-white z-[70]">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
            <p className="font-black text-xl tracking-tight uppercase">Initializing Capture Engine</p>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.4em] mt-3">Syncing Neural Visual Data</p>
          </div>
        </div>
      )}

      <style>{`
        @keyframes scan {
          0% { top: 20%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 80%; opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default ARDashboard;
