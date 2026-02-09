import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export const VitalsStep = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const getInitialData = () => {
        const stored = sessionStorage.getItem('onboarding_data');
        if (stored) return JSON.parse(stored);
        return location.state || {};
    };

    const previousData = getInitialData();

    const [genotype, setGenotype] = useState(previousData.vitals?.genotype || '');
    const [bloodType, setBloodType] = useState(previousData.vitals?.bloodType || '');
    const [height, setHeight] = useState(previousData.vitals?.height || '');
    const [weight, setWeight] = useState(previousData.vitals?.weight || '');
    const [emergencyContact, setEmergencyContact] = useState(previousData.emergencyContact || { name: '', phone: '', relation: '' });

    // Persist
    useEffect(() => {
        if(height || weight) {
            const currentStored = sessionStorage.getItem('onboarding_data');
            const parsedStored = currentStored ? JSON.parse(currentStored) : {};
            
            sessionStorage.setItem('onboarding_data', JSON.stringify({
                ...parsedStored,
                vitals: { height: Number(height), weight: Number(weight), genotype, bloodType },
                emergencyContact
            }));
        }
    }, [height, weight, genotype, bloodType, emergencyContact]);

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      
      const currentData = {
        ...previousData,
        vitals: {
            height: Number(height),
            weight: Number(weight),
            genotype,
            bloodType
        },
        emergencyContact
      };
      
      navigate('/onboarding/consent', { state: currentData });
    };
  
    return (
      <div className="flex min-h-screen w-full flex-col bg-background-light text-slate-900 font-display transition-colors duration-200">
        {/* Top Navigation */}
        <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-slate-200 bg-white/90 backdrop-blur-md px-6 lg:px-10 py-3">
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

        <main className="flex-1 flex justify-center py-8 px-4 sm:px-6">
          <div className="flex flex-col w-full max-w-[480px]">
            {/* Progress Bar Section */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2 px-1">
                <div>
                  <p className="text-primary text-xs font-bold uppercase tracking-wider mb-0.5">Step 3 of 4</p>
                  <h1 className="text-slate-900 text-xl font-bold leading-tight">Vitals & Contact</h1>
                </div>
                <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-1 rounded">75%</span>
              </div>
              <div className="rounded-full bg-slate-200 h-2 overflow-hidden">
                <div className="h-full rounded-full bg-primary transition-all duration-500 ease-out" style={{ width: '75%' }}></div>
              </div>
            </div>
  
            {/* Form Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 flex flex-col gap-6">
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                {/* Vitals Grid */}
                <div className="grid grid-cols-2 gap-4">
                   {/* Height */}
                   <div className="flex flex-col gap-1.5">
                      <label className="text-slate-700 text-xs font-bold uppercase tracking-wide">Height</label>
                      <div className="relative">
                          <input 
                            className="w-full rounded-lg border border-slate-200 bg-slate-50 h-12 px-4 text-base text-slate-900 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all shadow-sm" 
                            placeholder="175" 
                            type="number"
                            required
                            value={height}
                            onChange={(e) => setHeight(e.target.value)}
                          />
                          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold uppercase tracking-tighter">cm</span>
                      </div>
                   </div>
                   
                   {/* Weight */}
                   <div className="flex flex-col gap-1.5">
                      <label className="text-slate-700 text-xs font-bold uppercase tracking-wide">Weight</label>
                      <div className="relative">
                          <input 
                            className="w-full rounded-lg border border-slate-200 bg-slate-50 h-12 px-4 text-base text-slate-900 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all shadow-sm" 
                            placeholder="70" 
                            type="number"
                            required
                            value={weight}
                            onChange={(e) => setWeight(e.target.value)}
                          />
                          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold uppercase tracking-tighter">kg</span>
                      </div>
                   </div>
                </div>
  
                <div className="grid grid-cols-2 gap-4">
                 {/* Genotype Select */}
                 <div className="flex flex-col gap-1.5">
                  <label className="text-slate-700 text-xs font-bold uppercase tracking-wide">Genotype</label>
                  <div className="relative group">
                    <select 
                      className="appearance-none w-full bg-slate-50 border border-slate-200 rounded-lg text-slate-900 h-12 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all cursor-pointer shadow-sm" 
                      value={genotype}
                      onChange={(e) => setGenotype(e.target.value)}
                    >
                      <option disabled value="">Select Genotype</option>
                      <option value="AA">AA (Normal)</option>
                      <option value="AS">AS (Carrier)</option>
                      <option value="SS">SS (Sickle Cell)</option>
                      <option value="SC">SC</option>
                      <option value="Unknown">I don't know</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-slate-400">
                      <span className="material-symbols-outlined text-lg">expand_more</span>
                    </div>
                  </div>
                </div>

                {/* Blood Type Select */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-slate-700 text-xs font-bold uppercase tracking-wide">Blood Type</label>
                  <div className="relative group">
                    <select 
                      className="appearance-none w-full bg-slate-50 border border-slate-200 rounded-lg text-slate-900 h-12 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all cursor-pointer shadow-sm" 
                      value={bloodType}
                      onChange={(e) => setBloodType(e.target.value)}
                    >
                      <option disabled value="">Select Blood Type</option>
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                      <option value="Unknown">I don't know</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-slate-400">
                      <span className="material-symbols-outlined text-lg">expand_more</span>
                    </div>
                  </div>
                </div>
               </div>
  
                 <div className="pt-2 border-t border-slate-100">
                    <h3 className="text-slate-900 text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined text-red-500 text-lg">emergency</span>
                      Emergency Contact
                    </h3>
                    
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-slate-700 text-xs font-bold">Contact Name</label>
                        <input 
                            className="w-full rounded-lg border border-slate-200 bg-slate-50 h-12 px-4 text-base text-slate-900 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all shadow-sm" 
                            placeholder="e.g. Mary Doe (Wife)" 
                            type="text"
                            value={emergencyContact.name}
                            onChange={(e) => setEmergencyContact({ ...emergencyContact, name: e.target.value })}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-slate-700 text-xs font-bold">Phone Number</label>
                        <input 
                            className="w-full rounded-lg border border-slate-200 bg-slate-50 h-12 px-4 text-base text-slate-900 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all shadow-sm" 
                            placeholder="080 0000 0000" 
                            type="tel"
                            value={emergencyContact.phone}
                            onChange={(e) => setEmergencyContact({ ...emergencyContact, phone: e.target.value })}
                        />
                      </div>
                    </div>
                 </div>

                 <div className="pt-4 flex gap-4">
                  <button 
                    type="button"
                    onClick={() => navigate('/onboarding/health-profile')}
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
