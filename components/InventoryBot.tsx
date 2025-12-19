
import React, { useState, useRef, useEffect } from 'react';
import { InventoryItem } from '../types';
import { parseVoiceCommand } from '../services/geminiService';

interface InventoryBotProps {
  items: InventoryItem[];
  onClose: () => void;
}

const InventoryBot: React.FC<InventoryBotProps> = ({ items, onClose }) => {
  const [messages, setMessages] = useState<any[]>([
    { type: 'bot', text: "OmniAssistant active. How can I help with your inventory today? You can use voice commands or type." }
  ]);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;
    
    setMessages(prev => [...prev, { type: 'user', text }]);
    setInput('');

    // Simulate AI Processing
    const aiAction = await parseVoiceCommand(text);
    
    let botResponse = "";
    switch(aiAction.action) {
      case 'FIND_SKU':
        const item = items.find(i => i.sku.includes(aiAction.params.sku || ''));
        botResponse = item ? `Found it. ${item.name} is at ${item.location} with ${item.quantity} units available.` : "I couldn't find an item with that SKU.";
        break;
      case 'SHOW_SHIPMENTS':
        botResponse = "Today's shipments: 4 incoming (PO-982, PO-102) and 2 outgoing. Check the dashboard for real-time tracking.";
        break;
      case 'MOVE_STOCK':
        botResponse = `Understood. Creating movement order: ${aiAction.params.quantity} units from ${aiAction.params.location} to ${aiAction.params.targetLocation}. Task assigned to Warehouse Team Alpha.`;
        break;
      default:
        botResponse = "I've logged that. What else can I do for you?";
    }

    setMessages(prev => [...prev, { type: 'bot', text: botResponse }]);
  };

  const toggleVoice = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert("Speech recognition not supported in this browser.");
      return;
    }
    
    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;

    if (!isListening) {
      setIsListening(true);
      recognition.start();
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        handleSend(transcript);
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);
    } else {
      setIsListening(false);
      recognition.stop();
    }
  };

  return (
    <div className="fixed bottom-24 right-8 w-96 h-[32rem] bg-white rounded-[2.5rem] shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] border border-slate-100 flex flex-col overflow-hidden animate-in slide-in-from-bottom-8 zoom-in-95 duration-500 z-50">
      {/* Bot Header */}
      <div className="bg-indigo-600 p-6 text-white flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
          </div>
          <div>
            <h4 className="font-black tracking-tight leading-none">OmniAssistant</h4>
            <span className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest">Enterprise AI Node</span>
          </div>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex ${m.type === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2`}>
            <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm font-medium ${
              m.type === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white text-slate-700 shadow-sm border border-slate-100 rounded-tl-none'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-100 shrink-0">
        <div className="flex gap-2">
          <button 
            onClick={toggleVoice}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
              isListening ? 'bg-rose-500 text-white animate-pulse' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
            }`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path></svg>
          </button>
          <input 
            type="text"
            className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm font-medium"
            placeholder="Type command..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend(input)}
          />
          <button 
            onClick={() => handleSend(input)}
            className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center hover:bg-indigo-700 active:scale-95 transition-all shadow-lg shadow-indigo-200"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </button>
        </div>
        <p className="mt-3 text-[10px] text-center text-slate-400 font-bold uppercase tracking-widest">Warehouse Slang Support Active</p>
      </div>
    </div>
  );
};

export default InventoryBot;
