import React, { useState, useEffect } from 'react';
import { DigitalTwin } from '@/components/visualizations/DigitalTwin';

export const DashboardPage = () => {
  const [twinGender, setTwinGender] = useState<'male' | 'female'>('male');

  // Toggle Twin Gender animation
  useEffect(() => {
    const interval = setInterval(() => {
        setTwinGender(prev => prev === 'male' ? 'female' : 'male');
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex-1 min-h-full">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Good morning, Oluwaseun</h1>
          <p className="text-slate-500 mt-1">Here is your daily health overview.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="group relative p-3 rounded-2xl bg-white text-slate-400 hover:text-primary hover:bg-blue-50/50 transition-all duration-300 shadow-sm hover:shadow-md border border-slate-100 hover:border-blue-100">
            <span className="material-symbols-outlined text-[24px] group-hover:scale-110 transition-transform duration-300">notifications</span>
            <span className="absolute top-3 right-3.5 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white animate-pulse"></span>
            
            {/* Tooltip */}
            <span className="absolute -bottom-10 right-0 bg-slate-800 text-white text-[10px] font-bold py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              3 new alerts
            </span>
          </button>
        </div>
      </div>

      {/* Alert Banner */}
      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 mb-8 flex items-start space-x-3 shadow-sm">
        <span className="material-symbols-outlined text-blue-600 mt-0.5">info</span>
        <div className="flex-1">
          <h3 className="text-sm font-bold text-blue-900">Harmattan Health Advisory</h3>
          <p className="text-sm text-blue-700 mt-1 leading-relaxed">
            Air quality index is currently moderate. Consider wearing a mask if you have respiratory sensitivities.
          </p>
        </div>
        <button className="text-blue-500 hover:text-blue-700 transition-colors">
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>
      </div>

      {/* Main Grid: Twin & Visit */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Digital Twin Card */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-200 relative overflow-hidden group">
          {/* Decorative Background Blob */}
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all duration-500"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row justify-between h-full gap-6">
            <div className="flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 mb-3">
                  <span className="px-2 py-1 rounded-md bg-green-50 border border-green-100 text-green-700 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                     <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                     Active
                  </span>
                  <span className="text-xs text-slate-400 flex items-center">
                    <span className="material-symbols-outlined text-[14px] mr-1">sync</span> 
                    Synced 2 mins ago
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">My Digital Twin</h2>
                <p className="text-slate-500 text-sm max-w-md leading-relaxed">
                   Your predictive health model is running normally. No immediate anomalies detected in your recent vitals.
                </p>
              </div>
              <div className="mt-6">
                <button className="bg-primary hover:bg-blue-900 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-blue-500/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 text-sm">
                  <span className="material-symbols-outlined text-[20px]">science</span>
                  Generate New Twin Analysis
                </button>
              </div>
            </div>

            {/* Twin Animation Visualization */}
            <div className="flex items-center justify-center md:justify-end min-h-[300px] md:w-64">
               <div className="relative w-full h-full flex items-center justify-center scale-90 origin-right transition-all duration-1000">
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10 opacity-50"></div>
                  <DigitalTwin 
                      type="anterior" 
                      gender={twinGender} 
                      height={320}
                      highlightedMuscles={[
                        { name: 'chest', value: 1 }, 
                        { name: 'abs', value: 2 },
                        { name: 'quadriceps', value: 1 }
                      ]}
                  />
                  
                  {/* Floating Status Dots Overlay */}
                  <div className="absolute top-10 right-0 bg-white shadow-md p-1.5 rounded-lg border border-slate-100 animate-bounce z-20" style={{ animationDuration: '3s' }}>
                    <span className="block w-2 h-2 bg-green-500 rounded-full"></span>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Last Visit Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col">
          <div className="flex justify-between items-start mb-6">
            <h3 className="font-bold text-lg text-slate-900">Last Visit</h3>
            <a className="text-xs font-bold text-primary hover:underline uppercase tracking-wide cursor-pointer">View All</a>
          </div>
          
          <div className="flex-1 flex flex-col">
            <div className="flex items-center space-x-3 mb-6 bg-slate-50 p-3 rounded-xl border border-slate-100">
              <div className="h-10 w-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-400">
                <span className="material-symbols-outlined">person</span>
              </div>
              <div>
                <p className="font-bold text-sm text-slate-900">Dr. Amara Okeke</p>
                <p className="text-xs text-slate-500">General Practitioner</p>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm border-b border-slate-50 pb-2">
                <span className="text-slate-500">Date</span>
                <span className="font-medium text-slate-700">Oct 14, 2023</span>
              </div>
              <div className="flex justify-between text-sm border-b border-slate-50 pb-2">
                <span className="text-slate-500">Reason</span>
                <span className="font-medium text-slate-700">Annual Checkup</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Diagnosis</span>
                <span className="font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded textxs">Healthy</span>
              </div>
            </div>
          </div>
          
          <button className="w-full py-2.5 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors flex items-center justify-center gap-2">
             <span className="material-symbols-outlined text-[18px]">download</span>
             Download Report
          </button>
        </div>
      </div>

      {/* Vitals Grid */}
      <h3 className="text-lg font-bold text-slate-900 mb-4 px-1">Latest Vitals</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        
        {/* Heart Rate */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 transition-transform hover:-translate-y-1 duration-300">
          <div className="flex items-center space-x-2 mb-3">
            <div className="p-2 bg-red-50 rounded-lg text-red-500">
              <span className="material-symbols-outlined text-[20px]">favorite</span>
            </div>
            <span className="font-bold text-slate-500 text-xs uppercase tracking-wide">Heart Rate</span>
          </div>
          <div className="flex items-end space-x-1 mb-3">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">72</span>
            <span className="text-sm text-slate-400 font-medium mb-1">bpm</span>
          </div>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-red-500 w-2/3 rounded-full"></div>
          </div>
          <p className="text-xs text-slate-400 mt-2 font-medium">Normal range</p>
        </div>

        {/* Blood Pressure */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 transition-transform hover:-translate-y-1 duration-300">
          <div className="flex items-center space-x-2 mb-3">
            <div className="p-2 bg-blue-50 rounded-lg text-blue-500">
              <span className="material-symbols-outlined text-[20px]">water_drop</span>
            </div>
             <span className="font-bold text-slate-500 text-xs uppercase tracking-wide">Blood Pressure</span>
          </div>
          <div className="flex items-end space-x-1 mb-3">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">118/78</span>
            <span className="text-sm text-slate-400 font-medium mb-1">mmHg</span>
          </div>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 w-3/4 rounded-full"></div>
          </div>
           <p className="text-xs text-slate-400 mt-2 font-medium">Optimal</p>
        </div>

        {/* SpO2 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 transition-transform hover:-translate-y-1 duration-300">
          <div className="flex items-center space-x-2 mb-3">
            <div className="p-2 bg-teal-50 rounded-lg text-teal-500">
              <span className="material-symbols-outlined text-[20px]">air</span>
            </div>
             <span className="font-bold text-slate-500 text-xs uppercase tracking-wide">SpO2</span>
          </div>
          <div className="flex items-end space-x-1 mb-3">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">98</span>
            <span className="text-sm text-slate-400 font-medium mb-1">%</span>
          </div>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-teal-500 w-[98%] rounded-full"></div>
          </div>
           <p className="text-xs text-slate-400 mt-2 font-medium">Excellent</p>
        </div>

        {/* Weight */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 transition-transform hover:-translate-y-1 duration-300">
          <div className="flex items-center space-x-2 mb-3">
            <div className="p-2 bg-orange-50 rounded-lg text-orange-500">
              <span className="material-symbols-outlined text-[20px]">monitor_weight</span>
            </div>
             <span className="font-bold text-slate-500 text-xs uppercase tracking-wide">Weight</span>
          </div>
          <div className="flex items-end space-x-1 mb-3">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">74.5</span>
            <span className="text-sm text-slate-400 font-medium mb-1">kg</span>
          </div>
          <div className="mt-3 flex items-center space-x-1 text-xs text-green-600 bg-green-50 w-max px-2 py-1 rounded-lg font-bold">
            <span className="material-symbols-outlined text-[14px]">trending_down</span>
            <span>-0.5kg this month</span>
          </div>
        </div>

      </div>
    </div>
  );
};
