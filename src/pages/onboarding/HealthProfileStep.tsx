import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const HealthProfileStep = () => {
    const navigate = useNavigate();
    const [allergies, setAllergies] = useState<string[]>(['Penicillin', 'Peanuts']);
    const [allergyInput, setAllergyInput] = useState('');
    const [conditions, setConditions] = useState<string[]>(['Hypertension']);
  
    const handleAddAllergy = (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' && allergyInput.trim() !== '') {
        e.preventDefault(); // Prevent form submission
        if (!allergies.includes(allergyInput.trim())) {
          setAllergies([...allergies, allergyInput.trim()]);
        }
        setAllergyInput('');
      }
    };
  
    const removeAllergy = (allergy: string) => {
      setAllergies(allergies.filter((a) => a !== allergy));
    };

    const addSuggestedAllergy = (allergy: string) => {
        if (!allergies.includes(allergy)) {
            setAllergies([...allergies, allergy]);
        }
    }
  
    const toggleCondition = (condition: string) => {
      if (conditions.includes(condition)) {
        setConditions(conditions.filter((c) => c !== condition));
      } else {
        setConditions([...conditions, condition]);
      }
    };
  
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      navigate('/onboarding/vitals');
    };
  
    return (
      <div className="flex h-screen w-full flex-col bg-background-light text-slate-900 font-display transition-colors duration-200 overflow-hidden">
        {/* Top Navigation */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-slate-200 bg-white/80 backdrop-blur-md px-6 lg:px-10 py-3 z-50">
          <div className="flex items-center gap-4 text-slate-900">
            <div className="flex items-center gap-1.5 lg:gap-2">
              <img src="/icon.png" alt="Nokenko Logo" className="w-8 h-8 lg:w-10 lg:h-10 object-contain" />
              <span className="text-xl lg:text-2xl font-black tracking-tighter text-slate-900 font-display">Nokenko</span>
            </div>
          </div>
          <div className="flex gap-4 items-center">
             <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-lg text-slate-500 font-medium text-xs uppercase tracking-wider">
               <span className="material-symbols-outlined text-[16px]">how_to_reg</span>
               Onboarding
             </div>
          </div>
        </header>

        <main className="flex-grow flex flex-col items-center justify-center p-4 sm:p-6 lg:p-10 overflow-y-auto no-scrollbar">
          <div className="w-full max-w-[420px] flex flex-col gap-6">
            {/* Progress Bar Section */}
            <div className="flex flex-col gap-3">
              <div className="flex gap-6 justify-between items-end">
                <div>
                  <p className="text-primary font-bold text-[11px] uppercase tracking-wider mb-1">Step 2 of 4</p>
                  <h1 className="text-slate-900 text-xl font-bold leading-tight">Health Baseline</h1>
                </div>
                <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-1 rounded">50% Completed</span>
              </div>
              <div className="rounded-full bg-slate-200 h-1.5 overflow-hidden">
                <div className="h-full rounded-full bg-primary transition-all duration-500 ease-out" style={{ width: '50%' }}></div>
              </div>
            </div>
  
            {/* Form Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-6 flex flex-col gap-6">
              {/* Blood Group Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-slate-700 text-xs font-bold flex items-center gap-2 uppercase tracking-wide">
                  Blood Group
                </label>
                <div className="relative group">
                  <select className="appearance-none w-full bg-slate-50 border border-slate-200 rounded-lg text-slate-900 h-10 px-3.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all cursor-pointer shadow-sm" defaultValue="">
                    <option disabled value="">Select blood group (e.g. O+)</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-slate-400">
                    <span className="material-symbols-outlined text-[18px]">expand_more</span>
                  </div>
                </div>
              </div>
  
              {/* Allergies Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-slate-700 text-xs font-bold uppercase tracking-wide">Known Allergies</label>
                <div className="min-h-[40px] w-full bg-slate-50 border border-slate-200 rounded-lg p-1.5 focus-within:ring-1 focus-within:ring-primary focus-within:border-primary transition-all flex flex-wrap gap-1.5 items-center shadow-sm">
                  {/* Chips */}
                  {allergies.map((allergy) => (
                    <div key={allergy} className="flex h-7 shrink-0 items-center gap-x-1.5 rounded bg-primary/10 pl-2 pr-1.5 border border-primary/20">
                      <span className="text-primary text-[11px] font-bold uppercase tracking-tight">{allergy}</span>
                      <button 
                        type="button"
                        onClick={() => removeAllergy(allergy)}
                        className="text-primary hover:text-red-500 flex items-center justify-center rounded-full transition-colors"
                      >
                        <span className="material-symbols-outlined text-[14px]">close</span>
                      </button>
                    </div>
                  ))}
                  
                  {/* Input */}
                  <input 
                    className="bg-transparent border-none focus:ring-0 text-slate-900 placeholder:text-slate-400 text-xs flex-1 min-w-[80px] h-7 p-0" 
                    placeholder="Add..." 
                    type="text"
                    value={allergyInput}
                    onChange={(e) => setAllergyInput(e.target.value)}
                    onKeyDown={handleAddAllergy}
                  />
                </div>
              </div>
  
              {/* Chronic Conditions Multi-Select */}
              <div className="flex flex-col gap-1.5">
                <label className="text-slate-700 text-xs font-bold uppercase tracking-wide">Chronic Conditions</label>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    { id: 'hypertension', label: 'Hypertension' },
                    { id: 'diabetes2', label: 'Diabetes (Type 2)' },
                    { id: 'sicklecell', label: 'Sickle Cell Disease' },
                    { id: 'asthma', label: 'Asthma' }
                  ].map((condition) => (
                    <label 
                      key={condition.id}
                      className={`relative flex items-center p-3 rounded-xl border cursor-pointer transition-all ${
                        conditions.includes(condition.label) 
                          ? 'border-primary bg-primary/[0.02]' 
                          : 'border-slate-100 hover:bg-slate-50'
                      }`}
                    >
                      <input 
                        type="checkbox" 
                        checked={conditions.includes(condition.label)}
                        onChange={() => toggleCondition(condition.label)}
                        className="h-4 w-4 text-primary border-slate-300 rounded focus:ring-primary mr-3" 
                      />
                      <div className="flex-1">
                        <p className="text-slate-900 font-bold text-xs">{condition.label}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
  
            {/* Navigation Footer */}
            <div className="flex items-center justify-between pt-2">
              <button 
                type="button"
                onClick={() => navigate('/onboarding/identity')}
                className="flex items-center gap-1.5 text-slate-400 font-bold hover:text-slate-600 transition-colors px-4 py-2 text-xs uppercase tracking-wider"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                Back
              </button>
              <button 
                onClick={handleSubmit}
                className="flex items-center justify-center gap-2 bg-primary hover:bg-blue-900 text-white font-bold rounded-xl px-6 py-3 shadow-md shadow-primary/20 transition-all transform active:scale-95 text-sm"
              >
                Continue
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  };
