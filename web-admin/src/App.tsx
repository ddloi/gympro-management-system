import React from 'react';
import { Routes, Route, NavLink, Navigate, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, LogOut, Settings, Calendar, ShoppingBag, ShoppingCart } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Members from './pages/Members';
import Login from './pages/Login';
import BuyPackages from './pages/BuyPackages';
import Classes from './pages/Classes';
import { useAuth } from './context/auth-context';

function Sidebar() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  
  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    logout();
    navigate('/login');
  };

  const isAdmin = user?.roles?.includes('ROLE_ADMIN') || user?.roles?.includes('ROLE_RECEPTIONIST');
  const isMember = user?.roles?.includes('ROLE_MEMBER');

  return (
    <div className="nav-sidebar glass-panel" style={{ borderRadius: '0 16px 16px 0', borderLeft: 'none' }}>
      <div style={{ padding: '0 24px 24px', fontSize: '24px', fontWeight: 'bold', background: 'linear-gradient(to right, #00f0ff, #7000ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        GYM PRO
      </div>
      
      <div style={{ padding: '0 24px 16px', color: 'var(--primary)', fontSize: '14px', fontWeight: 'bold' }}>
        Welcome, {user?.username} ({isAdmin ? 'Administrator' : 'Member'})
      </div>
      
      <NavLink to="/" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`} end>
        <LayoutDashboard size={20} /> Dashboard
      </NavLink>
      
      {isAdmin && (
        <>
          <NavLink to="/members" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <Users size={20} /> Members
          </NavLink>
          <NavLink to="/inventory" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <ShoppingBag size={20} /> Bar / Inventory
          </NavLink>
        </>
      )}

      {isMember && (
        <>
          <NavLink to="/buy-packages" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <ShoppingCart size={20} /> Purchase Membership
          </NavLink>
        </>
      )}

      <NavLink to="/classes" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
        <Calendar size={20} /> Class Schedule
      </NavLink>

      <div style={{ flex: 1 }}></div>
      <NavLink to="/settings" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
        <Settings size={20} /> Settings
      </NavLink>
      <a href="#" onClick={handleLogout} className="nav-item" style={{ color: 'var(--danger)' }}>
        <LogOut size={20} /> Sign Out
      </a>
    </div>
  );
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="*" element={
        <ProtectedRoute>
          <div style={{ display: 'flex' }}>
            <Sidebar />
            <div className="main-content" style={{ flex: 1 }}>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/members" element={<Members />} />
                <Route path="/buy-packages" element={<BuyPackages />} />
                <Route path="/classes" element={<Classes />} />
                <Route path="*" element={<div className="animate-fade-in" style={{textAlign: 'center', marginTop: '100px'}}><h2>Page Under Development</h2></div>} />
              </Routes>
            </div>
          </div>
        </ProtectedRoute>
      } />
    </Routes>
  );
}

export default App;
