
import React from 'react';

interface LandingPageProps {
  onAction: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onAction }) => {
  return (
    <div className="bg-slate-900 text-slate-300 min-h-screen selection:bg-indigo-500 selection:text-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto sticky top-0 bg-slate-900/80 backdrop-blur-xl z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
          </div>
          <span className="font-black text-white text-xl tracking-tight">OMNISENSE</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest text-slate-400">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          <a href="#faq" className="hover:text-white transition-colors">FAQs</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>
        <button 
          onClick={onAction}
          className="px-6 py-2.5 bg-white text-slate-900 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-indigo-50 transition-all active:scale-95"
        >
          Sign In
        </button>
      </nav>

      {/* Hero Section */}
      <section className="px-8 pt-20 pb-32 max-w-7xl mx-auto text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-600/10 rounded-full blur-[120px] -z-10"></div>
        <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-[0.9]">
          INVENTORY AT<br />
          <span className="bg-gradient-to-r from-indigo-500 to-blue-400 bg-clip-text text-transparent italic">LIGHT SPEED.</span>
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12 font-medium">
          The world's first AI-native inventory management system. 
          Zero-learning curve, sub-second operations, and AR visualization for any industry.
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <button 
            onClick={onAction}
            className="w-full md:w-auto px-10 py-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-3xl font-black text-lg shadow-2xl shadow-indigo-600/30 transition-all active:scale-95"
          >
            Try Demo For Free
          </button>
          <button 
            onClick={onAction}
            className="w-full md:w-auto px-10 py-5 bg-slate-800 hover:bg-slate-700 text-white rounded-3xl font-black text-lg transition-all active:scale-95 border border-slate-700"
          >
            Pricing & Plans
          </button>
        </div>
        <p className="mt-8 text-xs font-bold text-slate-500 uppercase tracking-[0.3em]">No Credit Card Required • Instant Access</p>
      </section>

      {/* Features Section */}
      <section id="features" className="px-8 py-32 bg-slate-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black text-white mb-4 tracking-tight">Software Features</h2>
            <p className="text-slate-400 font-medium">Built for the future of logistics and retail.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-slate-900 border border-slate-800 rounded-[2.5rem] hover:border-indigo-500 transition-all group">
              <div className="w-12 h-12 bg-indigo-500/10 text-indigo-400 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Augmented Reality</h3>
              <p className="text-slate-400 leading-relaxed">Point your device at shelves to see stock levels, expiry dates, and picking paths in real-time.</p>
            </div>
            <div className="p-8 bg-slate-900 border border-slate-800 rounded-[2.5rem] hover:border-indigo-500 transition-all group">
              <div className="w-12 h-12 bg-indigo-500/10 text-indigo-400 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path></svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Voice-to-Action</h3>
              <p className="text-slate-400 leading-relaxed">Manage shipments and move stock using natural language commands while your hands stay free.</p>
            </div>
            <div className="p-8 bg-slate-900 border border-slate-800 rounded-[2.5rem] hover:border-indigo-500 transition-all group">
              <div className="w-12 h-12 bg-indigo-500/10 text-indigo-400 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Predictive Analytics</h3>
              <p className="text-slate-400 leading-relaxed">AI analyzes sales patterns to predict stock-outs before they happen, suggesting smart reorders.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="px-8 py-32">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black text-white mb-4 tracking-tight">Pricing & Plans</h2>
            <p className="text-slate-400 font-medium">Scale your business with predictable costs.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-10 bg-slate-900/50 border border-slate-800 rounded-[3rem] text-center">
              <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4">Essential</p>
              <h3 className="text-5xl font-black text-white mb-6">$49<span className="text-lg text-slate-500">/mo</span></h3>
              <ul className="space-y-4 text-sm font-medium mb-10 text-slate-400">
                <li>Up to 1,000 SKUs</li>
                <li>Single Warehouse</li>
                <li>Mobile AR Scanner</li>
                <li>Standard Support</li>
              </ul>
              <button onClick={onAction} className="w-full py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl font-bold transition-all">Get Started</button>
            </div>
            <div className="p-10 bg-indigo-600 rounded-[3rem] text-center shadow-2xl shadow-indigo-600/20 relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-indigo-600 text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest shadow-lg">Most Popular</div>
              <p className="text-xs font-black text-indigo-200 uppercase tracking-widest mb-4">Professional</p>
              <h3 className="text-5xl font-black text-white mb-6">$149<span className="text-lg text-indigo-300">/mo</span></h3>
              <ul className="space-y-4 text-sm font-medium mb-10 text-indigo-100">
                <li>Unlimited SKUs</li>
                <li>Up to 5 Locations</li>
                <li>Predictive AI Insights</li>
                <li>Voice Command Suite</li>
                <li>Priority 24/7 Support</li>
              </ul>
              <button onClick={onAction} className="w-full py-4 bg-white text-indigo-600 rounded-2xl font-black transition-all shadow-xl">Try Professional</button>
            </div>
            <div className="p-10 bg-slate-900/50 border border-slate-800 rounded-[3rem] text-center">
              <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4">Enterprise</p>
              <h3 className="text-5xl font-black text-white mb-6">Custom</h3>
              <ul className="space-y-4 text-sm font-medium mb-10 text-slate-400">
                <li>Unlimited Everything</li>
                <li>Custom API Integration</li>
                <li>On-site Training</li>
                <li>Dedicated Manager</li>
              </ul>
              <button onClick={onAction} className="w-full py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl font-bold transition-all">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* How To Sign Up Section */}
      <section className="px-8 py-32 bg-indigo-900/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-black text-white mb-12 text-center tracking-tight">How To Sign Up</h2>
          <div className="space-y-12">
            <div className="flex gap-6">
              <div className="w-12 h-12 bg-indigo-500 text-white rounded-full flex items-center justify-center shrink-0 font-black">1</div>
              <div>
                <h4 className="text-xl font-bold text-white mb-2">Create Your Account</h4>
                <p className="text-slate-400">Click any "Try Demo" or "Sign In" button. We only need your email and a password to get started.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-12 h-12 bg-indigo-500 text-white rounded-full flex items-center justify-center shrink-0 font-black">2</div>
              <div>
                <h4 className="text-xl font-bold text-white mb-2">Configure Your Inventory</h4>
                <p className="text-slate-400">Answer 4 quick questions about your industry. Our AI will automatically pre-populate templates and workflows tailored to you.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-12 h-12 bg-indigo-500 text-white rounded-full flex items-center justify-center shrink-0 font-black">3</div>
              <div>
                <h4 className="text-xl font-bold text-white mb-2">Start Scanning</h4>
                <p className="text-slate-400">Upload your existing Excel data or start fresh by scanning items with your phone camera. You're now live!</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="px-8 py-32">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-black text-white mb-12 text-center tracking-tight">FAQs</h2>
          <div className="space-y-4">
            <details className="group bg-slate-900 border border-slate-800 rounded-3xl p-6 transition-all">
              <summary className="list-none font-bold text-white cursor-pointer flex justify-between items-center">
                Can I use OmniSense on my existing smartphone?
                <svg className="w-5 h-5 text-indigo-500 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </summary>
              <p className="mt-4 text-slate-400 leading-relaxed">Absolutely. OmniSense is a web-first application optimized for iOS and Android. No heavy hardware is required to use our AR and scanning features.</p>
            </details>
            <details className="group bg-slate-900 border border-slate-800 rounded-3xl p-6 transition-all">
              <summary className="list-none font-bold text-white cursor-pointer flex justify-between items-center">
                How accurate is the AI prediction?
                <svg className="w-5 h-5 text-indigo-500 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </summary>
              <p className="mt-4 text-slate-400 leading-relaxed">Our models become 95%+ accurate after just 30 days of transaction history. It continuously learns from your sales cycles and seasonal trends.</p>
            </details>
            <details className="group bg-slate-900 border border-slate-800 rounded-3xl p-6 transition-all">
              <summary className="list-none font-bold text-white cursor-pointer flex justify-between items-center">
                Is my data secure?
                <svg className="w-5 h-5 text-indigo-500 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </summary>
              <p className="mt-4 text-slate-400 leading-relaxed">Yes. We use enterprise-grade AES-256 encryption for all data at rest and TLS 1.3 for all data in transit. Your inventory is your business.</p>
            </details>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-8 py-32 bg-slate-950/80 border-t border-slate-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20">
          <div className="md:w-1/2">
            <h2 className="text-4xl font-black text-white mb-6 tracking-tight">Contact US</h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">Have questions about integrations or enterprise setups? Our team is available 24/7 to help you optimize your warehouse.</p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-indigo-400 font-bold">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                hello@omnisense.io
              </div>
              <div className="flex items-center gap-4 text-slate-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                Silicon Valley, CA • Worldwide Support
              </div>
            </div>
          </div>
          <div className="md:w-1/2 p-8 bg-slate-900 border border-slate-800 rounded-[2.5rem]">
            <form className="space-y-4">
              <input type="text" placeholder="Full Name" className="w-full bg-slate-800 border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-indigo-500 text-white" />
              <input type="email" placeholder="Email Address" className="w-full bg-slate-800 border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-indigo-500 text-white" />
              <textarea placeholder="Your Message" rows={4} className="w-full bg-slate-800 border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-indigo-500 text-white"></textarea>
              <button type="button" className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-indigo-600/20 hover:bg-indigo-700 transition-all">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 py-20 text-center border-t border-slate-900">
        <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.5em]">© 2025 OmniSense Intelligence Systems Inc.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
