import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProviders } from './context';
import { Layout } from './components/layout/Layout';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { PublicRoute } from './routes/PublicRoute';
import { RoleBasedRoute } from './routes/RoleBasedRoute';

// Placeholders for Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ParkingMap from './pages/ParkingMap';
import Admin from './pages/Admin';
import Security from './pages/Security';
import Architecture from './pages/Architecture';
import Workflow from './pages/Workflow';
import Infrastructure from './pages/Infrastructure';
import CameraMonitoring from './pages/CameraMonitoring';
import CameraBridge from './pages/CameraBridge';

function App() {
  return (
    <AppProviders>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicRoute />}>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/bridge/:roomId" element={<CameraBridge />} />
          </Route>

          {/* Protected Routes (require auth) */}
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/map" element={<ParkingMap />} />
              <Route path="/architecture" element={<Architecture />} />
              <Route path="/workflow" element={<Workflow />} />
              
              {/* Role Based Routes */}
              <Route element={<RoleBasedRoute allowedRoles={['Admin']} />}>
                <Route path="/admin" element={<Admin />} />
                <Route path="/infrastructure" element={<Infrastructure />} />
              </Route>

              <Route element={<RoleBasedRoute allowedRoles={['Admin', 'Security']} />}>
                <Route path="/security" element={<Security />} />
                <Route path="/monitoring" element={<CameraMonitoring />} />
              </Route>
            </Route>
          </Route>
        </Routes>
      </Router>
    </AppProviders>
  );
}

export default App;
