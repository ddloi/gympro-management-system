import { useState, type FormEvent } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { api, API_BASE_URL, MOCK_TOKEN } from '../lib/api';
import { useAuth, type User } from '../context/auth-context';

const DEMO_ACCOUNTS: Record<string, { password: string; user: Omit<User, 'token'> }> = {
  admin: {
    password: 'admin123',
    user: {
      id: 1,
      username: 'admin',
      email: 'admin@gym.com',
      roles: ['ROLE_ADMIN'],
    },
  },
  member1: {
    password: 'admin123',
    user: {
      id: 4,
      username: 'member1',
      email: 'member1@gym.com',
      roles: ['ROLE_MEMBER'],
    },
  },
};

export default function Login() {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedUsername = username.trim();
    if (!trimmedUsername || !password) {
      setError('Please enter both username and password.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const response = await api.post<User>('/api/auth/login', {
        username: trimmedUsername,
        password,
      });

      login(response.data);
      navigate('/');
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        if (err.response) {
          const data = err.response.data as { message?: string } | undefined;
          setError(
            data?.message ||
              (err.response.status === 401
                ? 'Invalid username or password.'
                : `Login failed (HTTP ${err.response.status}).`)
          );
          return;
        }

        // Backend unreachable: allow documented demo accounts in offline demo mode
        const demoEntry = DEMO_ACCOUNTS[trimmedUsername];
        if (demoEntry && demoEntry.password === password) {
          login({
            ...demoEntry.user,
            token: MOCK_TOKEN,
          });
          navigate('/');
          return;
        }

        setError(
          `Backend unreachable at ${API_BASE_URL}. For offline Demo Mode, use admin / admin123 or member1 / admin123.`
        );
        return;
      }

      setError('Unexpected error occurred while signing in.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemoAccount = (demoUsername: string, demoPassword: string) => {
    setUsername(demoUsername);
    setPassword(demoPassword);
    setError('');
  };

  return (
    <main style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '16px' }}>
      <div className="glass-panel animate-fade-in" style={{ padding: '40px', width: '420px', maxWidth: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', background: 'linear-gradient(to right, #00f0ff, #7000ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            GYM PRO
          </h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>Sign in to your account</p>
        </div>

        {error && (
          <div
            role="alert"
            aria-live="assertive"
            style={{
              background: 'rgba(255, 51, 102, 0.12)',
              color: '#ff6b8b',
              padding: '12px',
              borderRadius: '8px',
              marginBottom: '20px',
              fontSize: '14px',
              border: '1px solid rgba(255, 51, 102, 0.35)',
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} noValidate>
          <div style={{ marginBottom: '20px' }}>
            <label htmlFor="login-username" style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)', fontSize: '14px' }}>
              Username
            </label>
            <input
              id="login-username"
              type="text"
              className="premium-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <div style={{ marginBottom: '28px' }}>
            <label htmlFor="login-password" style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)', fontSize: '14px' }}>
              Password
            </label>
            <input
              id="login-password"
              type="password"
              className="premium-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          <button type="submit" className="premium-btn" style={{ width: '100%' }} disabled={loading} aria-busy={loading}>
            {loading ? 'Signing in...' : 'SIGN IN'}
          </button>
        </form>

        <div style={{ marginTop: '24px', textAlign: 'center', fontSize: '13px', color: 'var(--text-muted)' }}>
          <p style={{ marginBottom: '10px' }}>Demo accounts (auto-fallback if backend offline):</p>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '10px' }}>
            <button
              type="button"
              onClick={() => fillDemoAccount('admin', 'admin123')}
              className="secondary-btn"
              style={{ fontSize: '12px', padding: '6px 12px' }}
            >
              Admin: admin / admin123
            </button>
            <button
              type="button"
              onClick={() => fillDemoAccount('member1', 'admin123')}
              className="secondary-btn"
              style={{ fontSize: '12px', padding: '6px 12px' }}
            >
              Member: member1 / admin123
            </button>
          </div>
          <p style={{ fontSize: '12px', color: 'var(--primary)' }}>API endpoint: {API_BASE_URL}</p>
        </div>
      </div>
    </main>
  );
}
