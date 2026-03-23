import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import type { UserProfile } from '../../types';
import { getUserProfile } from '../../services/db/userService';

export const EmergencyProfilePage = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    if (currentUser?.uid) getUserProfile(currentUser.uid).then(setProfile);
  }, [currentUser]);

  if (!profile) return <div className="p-8 text-center text-slate-500">Loading emergency profile...</div>;

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-slate-50 font-display text-slate-900 antialiased overflow-x-hidden">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-slate-200 bg-white px-6 py-3 shadow-sm">
        <div className="flex items-center gap-4 text-slate-900">
          <button onClick={() => navigate(-1)} className="mr-2 md:hidden text-slate-500 hover:text-slate-700">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="flex items-center gap-2">
            <img src="/icon.png" alt="Nokenko Logo" className="w-8 h-8 object-contain" />
            <h2 className="text-slate-900 text-lg font-black leading-tight tracking-tighter">Nokenko</h2>
          </div>
        </div>
        <div className="flex flex-1 justify-end gap-8">
          <div className="hidden md:flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500">Last Synced: Today, 08:42 AM</span>
          </div>
          <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-8 border border-slate-200" style={{ backgroundImage: `url(${profile.photoURL || '/avatar-placeholder.png'})` }}></div>
        </div>
      </header>
      
      <div className="layout-container flex h-full grow flex-col">
        <div className="px-4 md:px-10 lg:px-40 flex flex-1 justify-center py-5">
          <div className="layout-content-container flex flex-col max-w-[960px] flex-1 gap-6">
            {/* Page Heading & Actions */}
            <div className="flex flex-wrap justify-between items-end gap-3 p-4 border-b border-slate-200">
              <div className="flex min-w-72 flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-red-600 text-3xl">emergency_home</span>
                  <h1 className="text-slate-900 text-2xl font-black leading-tight uppercase tracking-tight">Emergency ICE Profile</h1>
                </div>
                <p className="text-red-600 text-xs font-bold leading-normal uppercase tracking-wider pl-1">First Responder View • Read Only</p>
              </div>
              <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors">
                <span className="material-symbols-outlined text-base mr-2">print</span>
                <span className="truncate">Export PDF</span>
              </button>
            </div>
            {/* Main Patient Card */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="bg-red-50 border-b border-red-100 p-1.5 text-center">
                <span className="text-red-700 font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-xs">verified_user</span> 
                  Identity Verified via NIN
                </span>
              </div>
              <div className="flex p-5 @container">
                <div className="flex w-full flex-col gap-6 md:flex-row md:justify-between items-start md:items-center">
                  <div className="flex gap-4 items-center">
                    <div className="bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg min-h-24 w-24 shadow-sm border border-slate-100" style={{ backgroundImage: `url(${profile.photoURL || '/avatar-placeholder.png'})` }}></div>
                    <div className="flex flex-col gap-1">
                      <h2 className="text-slate-900 text-xl font-bold leading-tight">{profile.displayName}</h2>
                      <div className="flex flex-wrap gap-2 mt-1 text-xs font-medium">
                        <span className="px-2 py-0.5 bg-slate-100 rounded text-slate-600 border border-slate-200">DOB: {profile.dateOfBirth || '--'}</span>
                        <span className="px-2 py-0.5 bg-slate-100 rounded text-slate-600 border border-slate-200">--</span>
                      </div>
                      <div className="mt-2 text-red-800 text-xs font-normal leading-normal space-y-0.5">
                        <p className="flex items-center gap-2"><span className="material-symbols-outlined text-xs">id_card</span> Health ID: <span className="font-bold">{profile.nokenkoId || '--'}</span></p>
                        <p className="flex items-center gap-2"><span className="material-symbols-outlined text-xs">local_hospital</span> Blood Type: {profile.bloodType || '--'}</p>
                      </div>
                    </div>
                  </div>
                  <div className="w-full md:w-auto flex flex-col items-start md:items-end gap-2">
                    <div className="px-3 py-1.5 bg-green-50 text-green-700 rounded-lg font-bold text-xs flex items-center gap-2 w-full md:w-auto justify-center border border-green-100">
                      <span className="material-symbols-outlined text-base">check_circle</span>
                      Records Up-to-Date
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Critical Vitals Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-3 -mx-3 bg-red-50/50 rounded-xl border border-red-100">
              <div className="flex flex-col gap-1 rounded-lg p-4 bg-white shadow-sm border-l-4 border-red-600 relative overflow-hidden group">
                <span className="absolute top-2 right-2 material-symbols-outlined text-red-100 group-hover:text-red-200 transition-colors text-4xl">bloodtype</span>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Blood Type</p>
                <p className="text-slate-900 tracking-tighter text-3xl font-black leading-tight">{profile.bloodType || '--'}</p>
              </div>
              <div className="flex flex-col gap-1 rounded-lg p-4 bg-white shadow-sm border-l-4 border-red-600 relative overflow-hidden group">
                <span className="absolute top-2 right-2 material-symbols-outlined text-red-100 group-hover:text-red-200 transition-colors text-4xl">biotech</span>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Genotype</p>
                <p className="text-slate-900 tracking-tighter text-3xl font-black leading-tight">{profile.genotype || '--'}</p>
              </div>
              <div className="flex flex-col gap-1 rounded-lg p-4 bg-white shadow-sm border-l-4 border-slate-300 relative overflow-hidden group">
                <span className="absolute top-2 right-2 material-symbols-outlined text-slate-100 group-hover:text-slate-200 transition-colors text-4xl">favorite</span>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Organ Donor</p>
                <p className="text-slate-900 tracking-tighter text-3xl font-black leading-tight">Yes</p>
              </div>
            </div>
            {/* Critical Alerts Section */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 px-2 pt-2">
                <span className="material-symbols-outlined text-red-600 filled">warning</span>
                <h2 className="text-slate-900 text-lg font-bold leading-tight uppercase">Critical Medical Alerts</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Allergies */}
                <div className="flex flex-col gap-2">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wide pl-2">Severe Allergies</h3>
                  <div className="bg-red-50 rounded-lg border border-red-200 p-4 flex items-start gap-3">
                    <div className="bg-red-600 text-white p-1.5 rounded-full mt-0.5">
                      <span className="material-symbols-outlined block text-sm">coronavirus</span>
                    </div>
                    <div>
                      <p className="text-base font-bold text-slate-900">Penicillin</p>
                      <p className="text-red-600 font-bold text-xs uppercase mt-0.5">Anaphylaxis Risk</p>
                      <p className="text-slate-600 text-xs mt-1 leading-snug">Reaction causes severe swelling and respiratory distress. Epipen required.</p>
                    </div>
                  </div>
                  <div className="bg-white rounded-lg border border-slate-200 p-3 flex items-center gap-3 opacity-80">
                    <div className="bg-orange-100 text-orange-600 p-1.5 rounded-full">
                      <span className="material-symbols-outlined block text-sm">nutrition</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">Peanuts (Mild)</p>
                      <p className="text-slate-500 text-xs">Skin rash, hives.</p>
                    </div>
                  </div>
                </div>
                {/* Chronic Conditions */}
                <div className="flex flex-col gap-2">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wide pl-2">Chronic Conditions</h3>
                  <div className="bg-white rounded-lg border-l-4 border-l-red-600 shadow-sm border border-r-slate-200 border-t-slate-200 border-b-slate-200 p-4 flex items-start gap-3">
                    <div className="text-red-600 mt-0.5">
                      <span className="material-symbols-outlined text-2xl">water_drop</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <p className="text-base font-bold text-slate-900">Type 2 Diabetes</p>
                        <span className="bg-red-50 text-red-700 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase border border-red-100">Insulin Dependent</span>
                      </div>
                      <p className="text-slate-600 text-xs mt-1">Patient monitors blood sugar daily. Prone to hypoglycemia if meals are skipped.</p>
                    </div>
                  </div>
                  <div className="bg-white rounded-lg border-l-4 border-l-orange-400 shadow-sm border border-r-slate-200 border-t-slate-200 border-b-slate-200 p-4 flex items-start gap-3">
                    <div className="text-orange-500 mt-0.5">
                      <span className="material-symbols-outlined text-2xl">monitor_heart</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-base font-bold text-slate-900">Hypertension</p>
                      <p className="text-slate-600 text-xs mt-1">Managed with medication.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Medications */}
            <div className="flex flex-col gap-3 pt-2">
              <div className="flex items-center gap-2 px-2">
                <span className="material-symbols-outlined text-slate-400">pill</span>
                <h2 className="text-slate-900 text-lg font-bold leading-tight">Active Medications</h2>
              </div>
              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-50 text-slate-500 text-[10px] uppercase font-bold">
                    <tr>
                      <th className="p-3 border-b border-slate-200">Medication Name</th>
                      <th className="p-3 border-b border-slate-200">Dosage</th>
                      <th className="p-3 border-b border-slate-200">Frequency</th>
                      <th className="p-3 border-b border-slate-200">Status</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs">
                    <tr className="border-b border-slate-100">
                      <td className="p-3 font-bold text-slate-900">Metformin</td>
                      <td className="p-3 text-slate-600">500mg</td>
                      <td className="p-3 text-slate-600">Twice Daily (With Meals)</td>
                      <td className="p-3"><span className="inline-block size-1.5 rounded-full bg-green-500 mr-1.5"></span>Active</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="p-3 font-bold text-slate-900">Lisinopril</td>
                      <td className="p-3 text-slate-600">10mg</td>
                      <td className="p-3 text-slate-600">Once Daily (Morning)</td>
                      <td className="p-3"><span className="inline-block size-1.5 rounded-full bg-green-500 mr-1.5"></span>Active</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            {/* Emergency Contacts */}
            <div className="flex flex-col gap-3 pt-2 pb-10">
              <div className="flex items-center gap-2 px-2">
                <span className="material-symbols-outlined text-slate-400">perm_phone_msg</span>
                <h2 className="text-slate-900 text-lg font-bold leading-tight">Emergency Contacts</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* Primary Contact */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 rounded-xl bg-slate-100 border border-slate-200">
                  <div className="flex flex-col">
                    <p className="text-[10px] font-bold text-red-600 uppercase tracking-wider mb-0.5">Primary Contact (Wife)</p>
                    <p className="text-base font-bold text-slate-900">Nneka Okafor</p>
                    <p className="text-xs text-slate-500">Lagos, Nigeria</p>
                  </div>
                  <a className="w-full sm:w-auto flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-5 rounded-lg transition-colors shadow-sm" href="tel:+2348012345678">
                    <span className="material-symbols-outlined text-sm">call</span>
                    <span className="text-sm whitespace-nowrap">0801 234 5678</span>
                  </a>
                </div>
                {/* Secondary Contact */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 rounded-xl bg-white border border-slate-200">
                  <div className="flex flex-col">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Secondary Contact (Brother)</p>
                    <p className="text-base font-bold text-slate-900">Tunde Okafor</p>
                    <p className="text-xs text-slate-500">Abuja, Nigeria</p>
                  </div>
                  <a className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-900 font-bold py-2 px-5 rounded-lg transition-colors" href="tel:+2348098765432">
                    <span className="material-symbols-outlined text-sm">call</span>
                    <span className="text-sm whitespace-nowrap">0809 876 5432</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Footer Disclaimer */}
      <footer className="border-t border-slate-200 bg-white py-6 px-10">
        <div className="max-w-[960px] mx-auto text-center">
          <p className="text-[10px] text-slate-400 leading-relaxed">
            This document contains confidential medical information protected by the Nigeria Data Protection Regulation (NDPR). 
            Access is authorized for emergency medical treatment purposes only.
            <br/>
            Generated by Unified Health Record Platform. ID: UHR-2026-X9912.
          </p>
        </div>
      </footer>
    </div>
  );
};
