import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { TwinProvider } from '@/context/TwinContext';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { ProtectedRoute } from '@/components/common/ProtectedRoute';
import { NotFoundPage } from '@/pages/public/NotFoundPage';
// import LandingPage from '@/pages/public/LandingPage';
import { LoginPage } from '@/pages/auth/LoginPage';
import { ProviderLoginPage } from '@/pages/auth/ProviderLoginPage';
import { AdminLoginPage } from '@/pages/auth/AdminLoginPage';
import { AdminRegisterPage } from '@/pages/auth/AdminRegisterPage';
import { RoleSelectionPage } from '@/pages/auth/RoleSelectionPage';
import { IdentityStep } from '@/pages/onboarding/IdentityStep';
import { HealthProfileStep } from '@/pages/onboarding/HealthProfileStep';
import { VitalsStep } from '@/pages/onboarding/VitalsStep';
import { ConsentStep } from '@/pages/onboarding/ConsentStep';
import { OnboardingSuccess } from '@/pages/onboarding/OnboardingSuccess';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { DashboardPage } from '@/pages/citizen/DashboardPage';
import { HealthRecordsPage } from '@/pages/citizen/HealthRecordsPage';
import { DailyLogPage } from '@/pages/citizen/DailyLogPage';
import { DigitalTwinPage } from '@/pages/citizen/DigitalTwinPage';
import { VitalsUploadPage } from '@/pages/citizen/VitalsUploadPage';

import { TwinHistoryPage } from '@/pages/citizen/TwinHistoryPage';
import { TwinComparisonPage } from '@/pages/citizen/TwinComparisonPage';
import { AiAssistantPage } from '@/pages/citizen/AiAssistantPage';
import { SettingsPage } from '@/pages/citizen/SettingsPage';
import { SupportPage } from '@/pages/citizen/SupportPage';
import { AuditTrailPage } from '@/pages/citizen/AuditTrailPage';
import { EditProfilePage } from '@/pages/citizen/EditProfilePage';
import { NotificationsPage } from '@/pages/citizen/NotificationsPage';
import { IceProfileWizard } from '@/pages/citizen/IceProfileWizard';
import { DraggableAiIcon } from '@/components/common/DraggableAiIcon';
import { DoctorOnboardingPage } from '@/pages/doctor/DoctorOnboardingPage';
import { DoctorLayout } from '@/components/layout/DoctorLayout';
import { DoctorDashboardPage } from '@/pages/doctor/DoctorDashboardPage';
import { PatientListPage } from '@/pages/doctor/PatientListPage';
import { PatientDetailPage } from '@/pages/doctor/PatientDetailPage';
import { NewClinicalRecordPage } from '@/pages/doctor/NewClinicalRecordPage';
import { RecordSuccessPage } from '@/pages/doctor/RecordSuccessPage';
import { RecordDetailPage } from '@/pages/doctor/RecordDetailPage';
import { DoctorAuditLogPage } from '@/pages/doctor/DoctorAuditLogPage';
import { DoctorSettingsPage } from '@/pages/doctor/DoctorSettingsPage';
import { DoctorSupportPage } from '@/pages/doctor/DoctorSupportPage';
import { QrScanPage } from '@/pages/citizen/QrScanPage';
import { PageLoader } from '@/components/common/PageLoader';
import { Toaster } from 'sonner';

// Hospital Admin Imports
import { HospitalAdminLayout } from '@/components/layout/HospitalAdminLayout';
import { AdminDashboardPage } from '@/pages/admin/AdminDashboardPage';
import { DoctorManagementPage } from '@/pages/admin/DoctorManagementPage';
import { PatientAccessPage } from '@/pages/admin/PatientAccessPage';
import { AdminSettingsPage } from '@/pages/admin/AdminSettingsPage';
import { DoctorDetailPage } from '@/pages/admin/DoctorDetailPage';

// Lazy Load Landing Page for branded loading experience
const LandingPage = React.lazy(() => import('@/pages/public/LandingPage'));

function App() {
  return (
    <Router>
      <AuthProvider>
        <Suspense fallback={<PageLoader />}>
            <Toaster richColors position="top-right" />
            <ErrorBoundary>
            <Routes>

            <Route path="/" element={<LandingPage />} />
            <Route path="/auth/role-selection" element={<RoleSelectionPage />} />
          <Route path="/auth/provider-login" element={<ProviderLoginPage />} />
          <Route path="/auth/admin-login" element={<AdminLoginPage />} />
          <Route path="/auth/admin-setup" element={<AdminRegisterPage />} />
          <Route path="/auth/login" element={<LoginPage />} />
          <Route path="/auth/join" element={<LoginPage />} />
          
          {/* Doctor Routes */}
          <Route element={<ProtectedRoute allowedRoles={['provider']} />}>
            <Route path="/doctor/onboarding" element={<DoctorOnboardingPage />} />
            <Route element={<DoctorLayout />}>
              <Route path="/doctor/dashboard" element={<DoctorDashboardPage />} />
              <Route path="/doctor/patients" element={<PatientListPage />} />
              <Route path="/doctor/patients/:id" element={<PatientDetailPage />} />
              <Route path="/doctor/patients/:id/new-record" element={<NewClinicalRecordPage />} />
              <Route path="/doctor/patients/:id/record-success" element={<RecordSuccessPage />} />
              <Route path="/doctor/patients/:id/history/:recordId" element={<RecordDetailPage />} />
              <Route path="/doctor/audit-log" element={<DoctorAuditLogPage />} />
              <Route path="/doctor/settings" element={<DoctorSettingsPage />} />
              <Route path="/doctor/support" element={<DoctorSupportPage />} />
            </Route>
          </Route>

          {/* Hospital Admin Routes */}
          <Route element={<ProtectedRoute allowedRoles={['hospital_admin', 'admin']} />}>
            <Route element={<HospitalAdminLayout />}>
              <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
              <Route path="/admin/doctors" element={<DoctorManagementPage />} />
              <Route path="/admin/doctors/:id" element={<DoctorDetailPage />} />
              <Route path="/admin/access" element={<PatientAccessPage />} />
              <Route path="/admin/settings" element={<AdminSettingsPage />} />
            </Route>
          </Route>

          {/* Onboarding Routes */}
          <Route element={<ProtectedRoute />}>
             <Route path="/onboarding/identity" element={<IdentityStep />} />
             <Route path="/onboarding/health-profile" element={<HealthProfileStep />} />
             <Route path="/onboarding/vitals" element={<VitalsStep />} />
             <Route path="/onboarding/consent" element={<ConsentStep />} />
             <Route path="/onboarding/success" element={<OnboardingSuccess />} />
          </Route>

          {/* Citizen Dashboard Routes */}
          <Route element={<ProtectedRoute />}>
             <Route element={<TwinProvider><DashboardLayout /><DraggableAiIcon /></TwinProvider>}>
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/twin" element={<DigitalTwinPage />} />
                <Route path="/twin/history" element={<TwinHistoryPage />} />
                <Route path="/twin/compare" element={<TwinComparisonPage />} />
                <Route path="/records" element={<HealthRecordsPage />} />
                <Route path="/records/new-log" element={<DailyLogPage />} />
                <Route path="/vitals" element={<VitalsUploadPage />} />
                <Route path="/ai-assistant" element={<AiAssistantPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/settings/profile" element={<EditProfilePage />} />
                <Route path="/settings/ice-setup" element={<IceProfileWizard />} />
                <Route path="/notifications" element={<NotificationsPage />} />
                <Route path="/support" element={<SupportPage />} />
                <Route path="/audit" element={<AuditTrailPage />} />
             </Route>

             <Route path="/twin/share" element={<QrScanPage />} />
          </Route>

          {/* Catch all limits */}
          <Route path="/twin-history" element={<Navigate to="/twin/history" replace />} />
          <Route path="*" element={<NotFoundPage />} />

          </Routes>
          </ErrorBoundary>
        </Suspense>
      </AuthProvider>
    </Router>
  );
}

export default App;
