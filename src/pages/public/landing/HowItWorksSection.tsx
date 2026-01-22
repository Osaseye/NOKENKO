export const HowItWorksSection = () => {
    return (
      <section id="how-it-works" className="py-20 bg-gray-50 relative">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-30 pointer-events-none">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M0 40L40 0H20L0 20M40 40V20L20 40" stroke="currentColor" strokeWidth="1" fill="none" className="text-gray-200" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-pattern)" />
          </svg>
        </div>
  
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-sm font-bold text-secondary uppercase tracking-widest mb-2">Workflow</h2>
            <p className="text-4xl font-display font-bold text-gray-900 sm:text-5xl">
              Seamless Integration
            </p>
            <p className="mt-4 max-w-2xl text-lg text-gray-500 mx-auto">
              We bridge the gap between paper records and digital intelligence without disrupting clinical workflows.
            </p>
          </div>
  
          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-16 left-[16%] w-[68%] h-0.5 bg-gradient-to-r from-blue-200 via-secondary/50 to-purple-200 z-0"></div>
  
            {/* Step 1 */}
            <div className="relative z-10 bg-white/80 backdrop-blur-lg border border-gray-100 shadow-lg hover:shadow-teal-500/10 transition-all duration-300 p-8 rounded-3xl text-center group">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-100 to-white rounded-2xl shadow-lg border border-blue-200 flex items-center justify-center mb-8 transform group-hover:scale-110 transition-transform duration-300">
                <span className="material-symbols-outlined text-4xl text-primary">cloud_upload</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">1. Digitize & Unify</h3>
              <p className="text-gray-600 leading-relaxed">
                Upload existing paper records or sync with partner hospitals. Our AI structures messy data into a clean timeline.
              </p>
            </div>
  
            {/* Step 2 */}
            <div className="relative z-10 bg-white/80 backdrop-blur-lg border border-gray-100 shadow-lg hover:shadow-teal-500/10 transition-all duration-300 p-8 rounded-3xl text-center group">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-teal-100 to-white rounded-2xl shadow-lg border border-teal-200 flex items-center justify-center mb-8 transform group-hover:scale-110 transition-transform duration-300">
                <span className="material-symbols-outlined text-4xl text-teal-600">fingerprint</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">2. Digital Twin</h3>
              <p className="text-gray-600 leading-relaxed">
                Your health profile is generated. A portable, secure identity that travels with you across any border or facility.
              </p>
            </div>
  
            {/* Step 3 */}
            <div className="relative z-10 bg-white/80 backdrop-blur-lg border border-gray-100 shadow-lg hover:shadow-teal-500/10 transition-all duration-300 p-8 rounded-3xl text-center group">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-purple-100 to-white rounded-2xl shadow-lg border border-purple-200 flex items-center justify-center mb-8 transform group-hover:scale-110 transition-transform duration-300">
                <span className="material-symbols-outlined text-4xl text-purple-600">medical_services</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">3. Access Care</h3>
              <p className="text-gray-600 leading-relaxed">
                Share access via QR code instantly. Doctors get the full picture, leading to faster, safer diagnoses.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  };
