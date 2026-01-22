import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import LandingPage from '@/pages/public/LandingPage';
import { LoginPage } from '@/pages/auth/LoginPage';
import { ProviderLoginPage } from '@/pages/auth/ProviderLoginPage';
import { RoleSelectionPage } from '@/pages/auth/RoleSelectionPage';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth/role-selection" element={<RoleSelectionPage />} />
          <Route path="/auth/provider-login" element={<ProviderLoginPage />} />
          <Route path="/auth/login" element={<LoginPage />} />
          <Route path="/auth/join" element={<LoginPage />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
