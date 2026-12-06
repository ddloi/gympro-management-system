import type { ReactNode } from 'react';
import { Routes, Route, NavLink, Navigate, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  LogOut,
  Settings,
  Calendar,
  ShoppingBag,
  ShoppingCart,
  ShieldAlert,
} from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Members from './pages/Members';
import Login from './pages/Login';
import BuyPackages from './pages/BuyPackages';
import Classes from './pages/Classes';
import { useAuth } from './context/auth-context';

function Sidebar() {
  const { logout, user, isDemoMode } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isAdmin =
    user?.roles?.includes('ROLE_ADMIN') || user?.roles?.includes('ROLE_RECEPTIONIST');
  const isMember = user?.roles?.includes('ROLE_MEMBER');

  return (
    <aside className="nav-sidebar glass-panel" aria-label="Primary sidebar">
      <div
        style={{
          padding: '0 24px 12px',
          fontSize: '24px',
          fontWeight: 'bold',
          background: 'linear-gradient(to right, #00f0ff, #7000ff)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        GYM PRO
      </div>

      <div style={{ padding: '0 24px 12px', fontSize: '13px' }}>
        <div style={{ color: 'var(--primary)', fontWeight: 'bold' }}>
          Welcome, {user?.username} ({isAdmin ? 'Administrator' : 'Member'})
        </div>
        {isDemoMode && (
          <div
            style={{
              marginTop: '6px',
              display: 'inline-block',
              fontSize: '11px',
              padding: '2px 8px',
              borderRadius: '999px',
              background: 'rgba(255, 170, 0, 0.14)',
              color: '#ffbd45',
              border: '1px solid rgba(255, 170, 0, 0.35)',
            }}
          >
            Demo Mode (Offline)
          </div>
        )}
      </div>

      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} end>
          <LayoutDashboard size={20} aria-hidden="true" />
          <span>Dashboard</span>
        </NavLink>

        {isAdmin && (
          <>
            <NavLink to="/members" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <Users size={20} aria-hidden="true" />
              <span>Members</span>
            </NavLink>
            <NavLink to="/inventory" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <ShoppingBag size={20} aria-hidden="true" />
              <span>Bar / Inventory</span>
            </NavLink>
          </>
        )}

        {isMember && (
          <NavLink to="/buy-packages" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <ShoppingCart size={20} aria-hidden="true" />
            <span>Purchase Membership</span>
          </NavLink>
        )}

        <NavLink to="/classes" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Calendar size={20} aria-hidden="true" />
          <span>Class Schedule</span>
        </NavLink>

        <div style={{ flex: 1 }} />

        <NavLink to="/settings" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Settings size={20} aria-hidden="true" />
          <span>Settings</span>
        </NavLink>

        <button type="button" onClick={handleLogout} className="nav-item nav-signout">
          <LogOut size={20} aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </nav>
    </aside>
  );
}

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

function RoleRoute({
  allowedRoles,
  children,
}: {
  allowedRoles: string[];
  children: ReactNode;
}) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const hasAccess = user?.roles?.some((role) => allowedRoles.includes(role));

  if (!hasAccess) {
    return (
      <section className="glass-panel animate-fade-in" style={{ padding: '40px', textAlign: 'center', maxWidth: '520px', margin: '64px auto' }}>
        <ShieldAlert size={40} color="var(--danger)" aria-hidden="true" style={{ marginBottom: '12px' }} />
        <h1 style={{ fontSize: '22px', marginBottom: '8px' }}>Access Restricted</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
          Your current account role does not have permission to view this section.
        </p>
        <button type="button" className="premium-btn" onClick={() => navigate('/')}>
          Return to Dashboard
        </button>
      </section>
    );
  }

  return <>{children}</>;
}

function PlaceholderSection({ title, description }: { title: string; description: string }) {
  const navigate = useNavigate();
  return (
    <section className="glass-panel animate-fade-in" style={{ padding: '40px', textAlign: 'center', maxWidth: '560px', margin: '64px auto' }}>
      <h1 style={{ fontSize: '24px', marginBottom: '10px' }}>{title}</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>{description}</p>
      <button type="button" className="secondary-btn" onClick={() => navigate('/')}>
        Back to Dashboard
      </button>
    </section>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="*"
        element={
          <ProtectedRoute>
            <div className="app-shell">
              <a href="#main-content" className="skip-link">
                Skip to main content
              </a>
              <Sidebar />
              <main id="main-content" className="main-content" tabIndex={-1}>
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route
                    path="/members"
                    element={
                      <RoleRoute allowedRoles={['ROLE_ADMIN', 'ROLE_RECEPTIONIST']}>
                        <Members />
                      </RoleRoute>
                    }
                  />
                  <Route
                    path="/buy-packages"
                    element={
                      <RoleRoute allowedRoles={['ROLE_MEMBER']}>
                        <BuyPackages />
                      </RoleRoute>
                    }
                  />
                  <Route path="/classes" element={<Classes />} />
                  <Route
                    path="/inventory"
                    element={
                      <RoleRoute allowedRoles={['ROLE_ADMIN', 'ROLE_RECEPTIONIST']}>
                        <PlaceholderSection
                          title="Bar / Inventory"
                          description="Inventory management is scheduled for a future backend API integration."
                        />
                      </RoleRoute>
                    }
                  />
                  <Route
                    path="/settings"
                    element={
                      <PlaceholderSection
                        title="Account & System Settings"
                        description="Profile preferences and backend configuration controls will appear here once backend endpoints are available."
                      />
                    }
                  />
                  <Route
                    path="*"
                    element={
                      <PlaceholderSection
                        title="Page Not Found"
                        description="The requested page could not be found."
                      />
                    }
                  />
                </Routes>
              </main>
            </div>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
