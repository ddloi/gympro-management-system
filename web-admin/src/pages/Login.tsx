import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      // Backend must be running on port 8080
      const response = await axios.post('http://localhost:8080/api/auth/login', {
        username,
        password
      });
      
      login(response.data);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials or make sure the backend is running.');
      
      // FALLBACK MOCK LOGIN FOR DEMO (when backend is not running)
      if (err.message === 'Network Error') {
        console.log('Backend unreachable — using mock login for demo');
        const isMember = username === 'member1';
        login({
          id: isMember ? 4 : 1,
          username: username,
          email: isMember ? 'member1@gym.com' : 'admin@gym.com',
          roles: isMember ? ['ROLE_MEMBER'] : ['ROLE_ADMIN'],
          token: 'mock-token'
        });
        navigate('/');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <div className="glass-panel animate-fade-in" style={{ padding: '40px', width: '400px', maxWidth: '90%' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', background: 'linear-gradient(to right, #00f0ff, #7000ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            GYM PRO
          </h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>Sign in to your account</p>
        </div>
        
        {error && (
          <div style={{ background: 'rgba(255, 51, 102, 0.1)', color: 'var(--danger)', padding: '12px', borderRadius: '8px', marginBottom: '20px', fontSize: '14px', border: '1px solid rgba(255, 51, 102, 0.2)' }}>
            {error}
          </div>
        )}
        
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Username</label>
            <input 
              type="text" 
              className="premium-input" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          
          <div style={{ marginBottom: '32px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Password</label>
            <input 
              type="password" 
              className="premium-input" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button type="submit" className="premium-btn" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Signing in...' : 'SIGN IN'}
          </button>
        </form>
        
        <div style={{ marginTop: '24px', textAlign: 'center', fontSize: '14px', color: 'var(--text-muted)' }}>
          <p>Admin account: <b>admin / admin123</b></p>
          <p>Member account: <b>member1 / admin123</b></p>
          <p style={{ fontSize: '12px', marginTop: '8px', color: 'var(--primary)' }}>(If backend is offline, mock login will be used automatically)</p>
        </div>
      </div>
    </div>
  );
}
