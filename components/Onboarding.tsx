
import React, { useState } from 'react';
import { BusinessProfile } from '../types';

interface OnboardingProps {
  onComplete: (profile: BusinessProfile) => void;
  onBack: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete, onBack }) => {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<Partial<BusinessProfile>>({
    industry: '',
    size: '',
    focus: '',
    workflow: ''
  });
  const [isConfiguring, setIsConfiguring] = useState(false);

  const steps = [
    { 
      id: 1, 
      q: "What's your primary industry?", 
      field: 'industry',
      options: ['Retail', 'Warehousing', 'Manufacturing', 'Logistics', 'E-commerce']
    },
    { 
      id: 2, 
      q: "How large is your operation?", 
      field: 'size',
      options: ['Small Shop', 'Multi-room Facility', 'Large Distribution Center', 'Global Enterprise']
    },
    { 
      id: 3, 
      q: "What's your main priority?", 
      field: 'focus',
      options: ['Speed of Picking', 'Stock Accuracy', 'Cost Optimization', 'Seamless Shipping']
    },
    { 
      id: 4, 
      q: "Preferred scanning workflow?", 
      field: 'workflow',
      options: ['Hands-free (Voice/Glasses)', 'Standard Scanner', 'Phone-based AR', 'Passive Sensor Network']
    }
  ];

  const handleNext = () => {
    if (step < steps.length) {
      setStep(step + 1);
    } else {
      setIsConfiguring(true);
      setTimeout(() => {
        onComplete(profile as BusinessProfile);
      }, 3000);
    }
  };

  const handlePreviousStep = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onBack();
    }
  };

  const currentStepData = steps[step - 1];

  if (isConfiguring) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-8">
        <div className="text-center max-w-md w-full animate-in zoom-in-95 duration-1000">
          <div className="relative w-32 h-32 mx-auto mb-8">
             <div className="absolute inset-0 border-4 border-indigo-500/10 rounded-full"></div>
             <div className="absolute inset-0 border-4 border-indigo-500 rounded-full border-t-transparent animate-spin"></div>
             <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-12 h-12 text-indigo-500 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
             </div>
          </div>
          <h2 className="text-3xl font-black text-white mb-4 tracking-tight">OmniSense AI is configuring your experience...</h2>
          <div className="space-y-3">
            <p className="text-slate-400 font-medium animate-pulse">Building custom taxonomies for {profile.industry}...</p>
            <p className="text-indigo-400 font-bold text-sm tracking-widest uppercase">Initializing predictive models</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-8 relative">
      {/* Back Sign */}
      <button 
        onClick={handlePreviousStep}
        className="absolute top-8 left-8 flex items-center gap-2 text-slate-400 hover:text-white transition-colors group z-50"
      >
        <div className="w-10 h-10 border border-slate-700 rounded-full flex items-center justify-center group-hover:bg-slate-800 transition-all">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
          </svg>
        </div>
        <span className="text-xs font-black uppercase tracking-widest">{step === 1 ? 'Back to Login' : 'Previous Step'}</span>
      </button>

      <div className="max-w-xl w-full">
        <div className="mb-12 flex items-center gap-4">
           <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-600/30">
             <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
           </div>
           <div>
             <h1 className="text-2xl font-black text-white tracking-tight">Configure Your Inventory</h1>
             <p className="text-slate-400 font-medium uppercase text-xs tracking-widest">Step {step} of {steps.length}</p>
           </div>
        </div>

        <div className="bg-slate-800 p-10 rounded-[2.5rem] shadow-2xl border border-slate-700 animate-in slide-in-from-bottom-8 duration-700">
          <h2 className="text-3xl font-bold text-white mb-8 leading-tight">{currentStepData.q}</h2>
          
          <div className="grid grid-cols-1 gap-4">
            {currentStepData.options.map(opt => (
              <button
                key={opt}
                onClick={() => setProfile({...profile, [currentStepData.field]: opt})}
                className={`p-6 text-left rounded-3xl border-2 transition-all group ${
                  profile[currentStepData.field as keyof BusinessProfile] === opt 
                    ? 'border-indigo-500 bg-indigo-500/10 ring-4 ring-indigo-500/5' 
                    : 'border-slate-700 hover:border-slate-600 hover:bg-slate-700/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-lg font-bold ${
                    profile[currentStepData.field as keyof BusinessProfile] === opt ? 'text-indigo-400' : 'text-slate-300'
                  }`}>{opt}</span>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    profile[currentStepData.field as keyof BusinessProfile] === opt ? 'bg-indigo-500 border-indigo-500' : 'border-slate-600'
                  }`}>
                    {profile[currentStepData.field as keyof BusinessProfile] === opt && (
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={!profile[currentStepData.field as keyof BusinessProfile]}
            className="w-full mt-10 py-5 bg-white hover:bg-indigo-50 disabled:bg-slate-700 disabled:text-slate-500 text-slate-900 font-black text-xl rounded-3xl transition-all flex items-center justify-center gap-3 active:scale-[0.98] shadow-xl"
          >
            {step === steps.length ? "Finish Configuration" : "Next Step"}
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
