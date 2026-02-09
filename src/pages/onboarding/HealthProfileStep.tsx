import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export const HealthProfileStep = () => {
    const navigate = useNavigate();
    const location = useLocation();
    
    // Merge state from navigation with session storage
    // If user refreshes, location.state is null, so we must rely on session
    const getInitialData = () => {
        const stored = sessionStorage.getItem('onboarding_data');
        if (stored) return JSON.parse(stored);
        return location.state || {};
    };

    const previousData = getInitialData();

    const [allergies, setAllergies] = useState<string[]>(['Penicillin', 'Peanuts']);
    const [allergyInput, setAllergyInput] = useState('');
    const [conditions, setConditions] = useState<string[]>(['Hypertension']);

    // Persist to session storage
    useEffect(() => {
        const currentStored = sessionStorage.getItem('onboarding_data');
        const parsedStored = currentStored ? JSON.parse(currentStored) : {};
        
        sessionStorage.setItem('onboarding_data', JSON.stringify({
            ...parsedStored,
            allergies,
            conditions
        }));
    }, [allergies, conditions]);
  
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
      // Merge previous identity data with health profile data
      const currentData = {
        ...previousData,
        allergies,
        conditions
      };
      navigate('/onboarding/vitals', { state: currentData });
    };
  
    return (
    <div className="flex min-h-screen w-full flex-col bg-background-light text-slate-900 font-display transition-colors duration-200">
        {/* Top Navigation */}
        <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 px-6 lg:px-10 py-3 bg-white/90 backdrop-blur-md">
          <div className="flex items-center gap-4 text-slate-900">
            <div className="flex items-center gap-1.5 lg:gap-2">
              <img src="/icon.png" alt="Nokenko Logo" className="w-8 h-8 lg:w-10 lg:h-10 object-contain" />
              <span className="text-xl lg:text-2xl font-black tracking-tighter text-slate-900 font-display">Nokenko</span>
            </div>
          </div>
          <div className="flex gap-4 items-center">
             <div className="bg-slate-50 border border-slate-100 rounded-lg px-3 py-1.5 text-slate-500 font-bold text-xs uppercase tracking-wider hidden sm:block">
               Auto-Saving...
             </div>
          </div>
        </header>
  
        {/* Main Content Area */}
        <main className="flex-1 flex justify-center py-8 px-4 sm:px-6">
          <div className="flex flex-col w-full max-w-[500px]">
            
            {/* Progress Section */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2 px-1">
                <p className="text-primary text-xs font-bold uppercase tracking-wider">Health Profile</p>
                <p className="text-slate-400 text-xs font-bold">Step 2 of 4</p>
              </div>
              <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-2/4 rounded-full transition-all duration-500 ease-out"></div>
              </div>
            </div>
  
            {/* Header */}
            <div className="mb-8 text-center lg:text-left">
              <h1 className="text-slate-900 text-2xl font-bold leading-tight mb-2">Medical History</h1>
              <p className="text-slate-500 text-sm">Knowing your history helps us personalize your Digital Twin.</p>
            </div>
  
            {/* Form Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 mb-8">
              <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
                
                {/* Allergies Section */}
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-end">
                      <label className="text-slate-700 text-sm font-bold">Allergies</label>
                      <span className="text-xs text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">Press Enter to add</span>
                  </div>
                  
                  <div className="relative">
                      <input 
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 h-11 px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" 
                        placeholder="Type allergy and press enter..." 
                        type="text"
                        value={allergyInput}
                        onChange={(e) => setAllergyInput(e.target.value)}
                        onKeyDown={handleAddAllergy}
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400">add_circle</span>
                  </div>
  
                  {/* Chips */}
                  <div className="flex flex-wrap gap-2 mt-1 min-h-[40px]">
                    {allergies.map((allergy, i) => (
                      <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-red-50 text-red-600 border border-red-100 animate-fadeIn">
                        {allergy}
                        <button type="button" onClick={() => removeAllergy(allergy)} className="hover:bg-red-200 rounded-full p-0.5 transition-colors">
                            <span className="material-symbols-outlined text-[14px]">close</span>
                        </button>
                      </span>
                    ))}
                    {allergies.length === 0 && (
                        <span className="text-xs text-slate-400 italic py-1.5 ml-1">No allergies listed</span>
                    )}
                  </div>

                  {/* Suggestions */}
                   <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                      {['Dust Mites', 'Latex', 'Shellfish'].map(item => (
                          <button 
                            type="button" 
                            key={item} 
                            onClick={() => addSuggestedAllergy(item)}
                            className="bg-white border border-dashed border-slate-300 text-slate-500 text-[10px] px-2 py-1 rounded-full hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
                          >
                              + {item}
                          </button>
                      ))}
                   </div>
                </div>
  
                <div className="h-px bg-slate-100"></div>
  
                {/* Chronic Conditions */}
                <div className="flex flex-col gap-3">
                  <label className="text-slate-700 text-sm font-bold">Existing Conditions</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['Hypertension', 'Diabetes', 'Asthma', 'Heart Disease', 'Migraines', 'None'].map((condition) => (
                      <label 
                          key={condition}
                          className={`
                            relative flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all
                            ${conditions.includes(condition) 
                                ? 'border-primary bg-blue-50/50' 
                                : 'border-slate-100 bg-slate-50 hover:bg-white hover:border-slate-200'
                            }
                          `}
                      >
                         <div className="flex items-center gap-2">
                            <input 
                              type="checkbox" 
                              className="hidden"
                              checked={conditions.includes(condition)}
                              onChange={() => toggleCondition(condition)}
                            />
                            <div className={`
                                w-5 h-5 rounded flex items-center justify-center border transition-colors
                                ${conditions.includes(condition) ? 'bg-primary border-primary' : 'bg-white border-slate-300'}
                            `}>
                                {conditions.includes(condition) && <span className="material-symbols-outlined text-white text-sm">check</span>}
                            </div>
                            <span className={`text-sm font-bold ${conditions.includes(condition) ? 'text-primary' : 'text-slate-600'}`}>{condition}</span>
                         </div>
                      </label>
                    ))}
                  </div>
                </div>
  
                <div className="pt-6 flex gap-4">
                  <button 
                    type="button"
                    onClick={() => navigate('/onboarding/identity')}
                    className="flex-1 h-12 rounded-xl border-2 border-slate-100 font-bold text-slate-500 hover:border-slate-300 hover:text-slate-700 transition-colors"
                  >
                    Back
                  </button>
                  <button 
                    type="submit"
                    className="flex-[2] bg-primary hover:bg-blue-700 text-white font-bold h-12 rounded-xl shadow-lg hover:shadow-primary/30 transition-all flex items-center justify-center gap-2 group text-base"
                  >
                    Next Step
                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </main>
      </div>
    );
  };
