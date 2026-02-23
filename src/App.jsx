import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ProfileAnalyzer from './pages/ProfileAnalyzer';
import NetworkIntelligence from './pages/NetworkIntelligence';
import RiskAnalytics from './pages/RiskAnalytics';
import BlockchainLogs from './pages/BlockchainLogs';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/analyzer" element={<ProfileAnalyzer />} />
            <Route path="/network" element={<NetworkIntelligence />} />
            <Route path="/analytics" element={<RiskAnalytics />} />
            <Route path="/blockchain" element={<BlockchainLogs />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
