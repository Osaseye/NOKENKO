// The Main Landing Page Component
import { Navbar } from '@/components/layout/Navbar';
import { HeroSection } from '@/pages/public/landing/HeroSection';
import { HowItWorksSection } from '@/pages/public/landing/HowItWorksSection';
import { AiDemoSection } from '@/pages/public/landing/AiDemoSection';
import { FeaturesSection } from '@/pages/public/landing/FeaturesSection';
import { TrustSection } from '@/pages/public/landing/TrustSection';
import { Footer } from '@/components/layout/Footer';

const LandingPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white text-gray-900 font-body">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <HowItWorksSection />
        <AiDemoSection />
        <FeaturesSection />
        <TrustSection />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;
