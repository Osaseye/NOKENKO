export const TrustSection = () => {
    return (
      <section id="trust" className="relative py-24 bg-primary overflow-hidden">
        {/* Wave Divider */}
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
          <svg className="block w-full h-16 text-gray-50" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="currentColor"></path>
          </svg>
        </div>
  
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-600 to-transparent opacity-30"></div>
          <div className="absolute bottom-0 left-10 text-white/5 text-9xl font-bold opacity-20 select-none">SECURE</div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-white">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="material-symbols-outlined text-secondary text-5xl">gpp_good</span>
                <h2 className="text-4xl font-display font-bold">Privacy First Architecture</h2>
              </div>
              <p className="text-xl text-blue-100 mb-10 font-light">
                You own your data. We facilitate the storage and sharing. Nokenko is built on a "Privacy by Design" architecture.
              </p>
              
              <div className="space-y-4">
                <div className="bg-blue-800/40 backdrop-blur border border-blue-400/30 p-4 rounded-xl flex items-center gap-4">
                  <span className="material-symbols-outlined text-secondary">vpn_key</span>
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-wide">Client-Side Encryption</h4>
                    <p className="text-sm text-blue-200">Data is encrypted on your device before it ever reaches our servers.</p>
                  </div>
                </div>
                
                <div className="bg-blue-800/40 backdrop-blur border border-blue-400/30 p-4 rounded-xl flex items-center gap-4">
                  <span className="material-symbols-outlined text-secondary">visibility_off</span>
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-wide">Zero-Knowledge Access</h4>
                    <p className="text-sm text-blue-200">Even Nokenko engineers cannot view your medical records.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center">
              <div className="relative w-80 h-80">
                <div className="absolute inset-0 bg-secondary/20 rounded-full animate-pulse blur-3xl"></div>
                <div className="relative z-10 flex flex-col items-center justify-center h-full">
                  <span className="material-symbols-outlined text-[12rem] text-white drop-shadow-[0_0_15px_rgba(45,212,191,0.5)]">shield_lock</span>
                  
                  <div className="absolute top-10 -right-4 bg-white text-primary px-4 py-2 rounded-lg shadow-xl font-bold text-xs flex items-center gap-2 animate-bounce" style={{ animationDuration: '3s' }}>
                    <span className="material-symbols-outlined text-base">verified</span> NDPR Certified
                  </div>
                  
                  <div className="absolute bottom-10 -left-4 bg-white text-primary px-4 py-2 rounded-lg shadow-xl font-bold text-xs flex items-center gap-2 animate-bounce" style={{ animationDuration: '4s' }}>
                    <span className="material-symbols-outlined text-base">lock</span> HIPAA Ready
                  </div>
                </div>
              </div>
            </div>
  
          </div>
        </div>
      </section>
    );
  };
