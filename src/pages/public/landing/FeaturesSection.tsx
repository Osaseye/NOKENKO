export const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold text-gray-900">More Than Just Storage</h2>
          <p className="mt-4 text-xl text-gray-500">Intelligent health management in your pocket.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Feature 1 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group">
            <span className="material-symbols-outlined text-5xl text-primary mb-6 group-hover:scale-110 transition-transform">folder_shared</span>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Unified Record</h3>
            <p className="text-gray-600 text-sm">Consolidate records from different hospitals into one timeline.</p>
          </div>
          
          {/* Feature 2 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group">
            <span className="material-symbols-outlined text-5xl text-secondary mb-6 group-hover:scale-110 transition-transform">analytics</span>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Trend Analysis</h3>
            <p className="text-gray-600 text-sm">Visualize how your vitals change over time to prevent issues.</p>
          </div>
          
          {/* Feature 3 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group">
            <span className="material-symbols-outlined text-5xl text-primary mb-6 group-hover:scale-110 transition-transform">wifi_off</span>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Offline Mode</h3>
            <p className="text-gray-600 text-sm">Critical data is cached securely for access in remote areas.</p>
          </div>
          
          {/* Feature 4 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group">
            <span className="material-symbols-outlined text-5xl text-secondary mb-6 group-hover:scale-110 transition-transform">emergency_share</span>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Emergency SOS</h3>
            <p className="text-gray-600 text-sm">Grant temporary access to ER doctors with one tap.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
