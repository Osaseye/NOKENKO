import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import LandingPage from '@/pages/public/LandingPage';
import { LoginPage } from '@/pages/auth/LoginPage';
import { ProviderLoginPage } from '@/pages/auth/ProviderLoginPage';
import { ProviderRegisterPage } from '@/pages/auth/ProviderRegisterPage';
import { RoleSelectionPage } from '@/pages/auth/RoleSelectionPage';
import { IdentityStep } from '@/pages/onboarding/IdentityStep';
import { HealthProfileStep } from '@/pages/onboarding/HealthProfileStep';
import { VitalsStep } from '@/pages/onboarding/VitalsStep';
import { ConsentStep } from '@/pages/onboarding/ConsentStep';
import { OnboardingSuccess } from '@/pages/onboarding/OnboardingSuccess';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { DashboardPage } from '@/pages/citizen/DashboardPage';
import { HealthRecordsPage } from '@/pages/citizen/HealthRecordsPage';
import { DigitalTwinPage } from '@/pages/citizen/DigitalTwinPage';
import { VitalsUploadPage } from '@/pages/citizen/VitalsUploadPage';

import { TwinHistoryPage } from '@/pages/citizen/TwinHistoryPage';
import { TwinComparisonPage } from '@/pages/citizen/TwinComparisonPage';
import { AiAssistantPage } from '@/pages/citizen/AiAssistantPage';
import { SettingsPage } from '@/pages/citizen/SettingsPage';
import { SupportPage } from '@/pages/citizen/SupportPage';
import { AuditTrailPage } from '@/pages/citizen/AuditTrailPage';
import { DraggableAiIcon } from '@/components/common/DraggableAiIcon';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth/role-selection" element={<RoleSelectionPage />} />
          <Route path="/auth/provider-login" element={<ProviderLoginPage />} />
          <Route path="/auth/provider-register" element={<ProviderRegisterPage />} />
          <Route path="/auth/login" element={<LoginPage />} />
          <Route path="/auth/join" element={<LoginPage />} />
          
          {/* Onboarding Routes */}
          <Route path="/onboarding/identity" element={<IdentityStep />} />
          <Route path="/onboarding/health-profile" element={<HealthProfileStep />} />
          <Route path="/onboarding/vitals" element={<VitalsStep />} />
          <Route path="/onboarding/consent" element={<ConsentStep />} />
          <Route path="/onboarding/success" element={<OnboardingSuccess />} />

          {/* Citizen Dashboard Routes */}
          <Route element={<><DashboardLayout /><DraggableAiIcon /></>}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/twin" element={<DigitalTwinPage />} />
            <Route path="/twin/history" element={<TwinHistoryPage />} />
            <Route path="/twin/compare" element={<TwinComparisonPage />} />
            <Route path="/records" element={<HealthRecordsPage />} />
            <Route path="/vitals" element={<VitalsUploadPage />} />
            <Route path="/ai-assistant" element={<AiAssistantPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/audit-logs" element={<AuditTrailPage />} />
          </Route>
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
