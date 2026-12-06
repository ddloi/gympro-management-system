import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import {
  Users,
  CreditCard,
  Activity,
  TrendingUp,
  Clock,
  AlertCircle,
  CheckCircle,
  QrCode,
  Calendar,
  Star,
  RefreshCw,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/auth-context';
import { api } from '../lib/api';

interface MembershipInfoResponse {
  package?: string;
  startDate?: string;
  endDate?: string;
  status?: string;
  message?: string;
}

function formatIsoDate(offsetDays: number): string {
  const date = new Date(Date.now() + offsetDays * 86400000);
  return date.toISOString().split('T')[0];
}

function computeProgress(startDate?: string, endDate?: string): {
  usedDays: number;
  totalDays: number;
  percent: number;
} {
  if (!startDate || !endDate) {
    return { usedDays: 0, totalDays: 30, percent: 0 };
  }
  const start = new Date(startDate).getTime();
  const end = new Date(endDate).getTime();
  if (Number.isNaN(start) || Number.isNaN(end) || end <= start) {
    return { usedDays: 0, totalDays: 30, percent: 0 };
  }
  const totalDays = Math.max(1, Math.round((end - start) / 86400000));
  const elapsed = Math.floor((Date.now() - start) / 86400000);
  const usedDays = Math.min(totalDays, Math.max(0, elapsed));
  const percent = Math.min(100, Math.max(0, Math.round((usedDays / totalDays) * 100)));
  return { usedDays, totalDays, percent };
}

export default function Dashboard() {
  const { user, isDemoMode } = useAuth();
  const navigate = useNavigate();
  const isAdmin =
    user?.roles?.includes('ROLE_ADMIN') || user?.roles?.includes('ROLE_RECEPTIONIST');

  const [membership, setMembership] = useState<MembershipInfoResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const fetchMemberDashboard = useCallback(
    async (signal?: AbortSignal) => {
      if (isAdmin) return;

      if (isDemoMode) {
        setError('');
        setMembership({
          package: 'VIP Premium — 1 Month',
          startDate: formatIsoDate(-18),
          endDate: formatIsoDate(12),
          status: 'ACTIVE',
        });
        return;
      }

      setLoading(true);
      setError('');
      try {
        const res = await api.get<MembershipInfoResponse>('/api/membership/info', { signal });
        setMembership(res.data);
      } catch (err: unknown) {
        if (axios.isCancel(err)) return;
        if (axios.isAxiosError(err)) {
          setError(
            err.response
              ? `Could not load membership info (HTTP ${err.response.status}).`
              : 'Unable to reach backend server to load membership details.'
          );
        } else {
          setError('Unexpected error loading membership details.');
        }
      } finally {
        setLoading(false);
      }
    },
    [isAdmin, isDemoMode]
  );

  useEffect(() => {
    const controller = new AbortController();
    void fetchMemberDashboard(controller.signal);
    return () => controller.abort();
  }, [fetchMemberDashboard]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(''), 3500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  if (!isAdmin) {
    const hasActiveMembership = Boolean(membership?.package && membership?.status === 'ACTIVE');
    const progress = computeProgress(membership?.startDate, membership?.endDate);

    return (
      <div className="animate-fade-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap', marginBottom: 28 }}>
          <div>
            <h1 style={{ fontSize: 28, marginBottom: 4 }}>
              Welcome back, <span style={{ color: 'var(--primary)' }}>{user?.username}</span>!
            </h1>
            <p style={{ color: 'var(--text-muted)' }}>Good to see you at Gym Pro again!</p>
          </div>
          <button
            type="button"
            className="secondary-btn"
            onClick={() => void fetchMemberDashboard()}
            disabled={loading}
            aria-busy={loading}
            style={{ display: 'flex', alignItems: 'center', gap: 8 }}
          >
            <RefreshCw size={16} aria-hidden="true" />
            <span>{loading ? 'Refreshing...' : 'Refresh'}</span>
          </button>
        </div>

        {error && (
          <div
            role="alert"
            style={{
              background: 'rgba(255, 51, 102, 0.12)',
              border: '1px solid rgba(255, 51, 102, 0.35)',
              color: '#ff6b8b',
              padding: '12px 16px',
              borderRadius: 8,
              marginBottom: 20,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
              flexWrap: 'wrap',
            }}
          >
            <span>{error}</span>
            <button type="button" className="secondary-btn" onClick={() => void fetchMemberDashboard()} style={{ padding: '6px 12px', fontSize: 13 }}>
              Retry
            </button>
          </div>
        )}

        {notice && (
          <div
            role="status"
            aria-live="polite"
            style={{
              background: 'rgba(0, 240, 255, 0.12)',
              border: '1px solid rgba(0, 240, 255, 0.35)',
              color: 'var(--primary)',
              padding: '12px 16px',
              borderRadius: 8,
              marginBottom: 20,
              fontSize: 14,
            }}
          >
            {notice}
          </div>
        )}

        {/* Membership Card */}
        <section
          aria-label="Current membership"
          className="glass-panel"
          style={{
            padding: 28,
            marginBottom: 24,
            background: 'linear-gradient(135deg, rgba(112,0,255,0.2), rgba(0,240,255,0.15))',
            border: '1px solid rgba(0,240,255,0.2)',
          }}
        >
          {loading ? (
            <p style={{ color: 'var(--text-muted)' }}>Loading membership details...</p>
          ) : hasActiveMembership ? (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>CURRENT MEMBERSHIP</div>
                  <h2 style={{ fontSize: 24, color: 'var(--primary)', marginBottom: 8 }}>{membership?.package}</h2>
                  <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>
                    Activated: {membership?.startDate} &nbsp;|&nbsp; Expires:{' '}
                    <span style={{ color: 'var(--success)', fontWeight: 700 }}>{membership?.endDate}</span>
                  </div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      width: 60,
                      height: 60,
                      background: 'rgba(0,240,255,0.1)',
                      borderRadius: 12,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '1px solid rgba(0,240,255,0.3)',
                    }}
                  >
                    <QrCode size={32} color="var(--primary)" aria-hidden="true" />
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>QR Check-in</div>
                </div>
              </div>
              <div style={{ marginTop: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
                  <span style={{ color: 'var(--text-muted)' }}>Days used</span>
                  <span>
                    {progress.usedDays} / {progress.totalDays} days
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label="Membership usage"
                  aria-valuenow={progress.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  style={{ height: 6, background: 'rgba(255,255,255,0.1)', borderRadius: 3 }}
                >
                  <div
                    style={{
                      height: '100%',
                      width: `${progress.percent}%`,
                      background: 'linear-gradient(to right, var(--secondary), var(--primary))',
                      borderRadius: 3,
                    }}
                  />
                </div>
              </div>
            </>
          ) : (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
              <div>
                <h2 style={{ fontSize: 20, marginBottom: 6 }}>No Active Membership</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
                  {membership?.message || 'Select a membership plan to unlock gym check-ins and classes.'}
                </p>
              </div>
              <button type="button" className="premium-btn" onClick={() => navigate('/buy-packages')}>
                Browse Plans
              </button>
            </div>
          )}
        </section>

        {/* Quick Actions */}
        <section aria-label="Quick actions" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16, marginBottom: 32 }}>
          {[
            {
              icon: <Calendar size={28} color="#00f0ff" aria-hidden="true" />,
              label: 'Book a Class',
              color: '#00f0ff',
              onClick: () => navigate('/classes'),
            },
            {
              icon: <CreditCard size={28} color="#9d5cff" aria-hidden="true" />,
              label: 'Purchase Membership',
              color: '#b78aff',
              onClick: () => navigate('/buy-packages'),
            },
            {
              icon: <Clock size={28} color="#00e676" aria-hidden="true" />,
              label: 'Check-in History',
              color: '#00e676',
              onClick: () => {
                document.getElementById('recent-sessions')?.scrollIntoView({ behavior: 'smooth' });
              },
            },
            {
              icon: <Star size={28} color="#ffbd45" aria-hidden="true" />,
              label: 'Rate Services',
              color: '#ffbd45',
              onClick: () => setNotice('Service rating submission is available once backend review endpoints are connected.'),
            },
          ].map((action) => (
            <button
              key={action.label}
              type="button"
              className="glass-panel"
              onClick={action.onClick}
              style={{
                padding: 20,
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'transform 0.2s',
                border: `1px solid ${action.color}33`,
                color: action.color,
              }}
            >
              <div style={{ marginBottom: 8, display: 'flex', justifyContent: 'center' }}>{action.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{action.label}</div>
            </button>
          ))}
        </section>

        {/* Recent Check-ins */}
        <section id="recent-sessions" className="glass-panel">
          <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-color)' }}>
            <h2 style={{ fontSize: 18 }}>Recent Workout Sessions {isDemoMode ? '(Sample)' : ''}</h2>
          </div>
          <div className="table-responsive">
            <table className="premium-table" aria-label="Recent workout sessions">
              <thead>
                <tr>
                  <th scope="col">Date</th>
                  <th scope="col">Check-in</th>
                  <th scope="col">Check-out</th>
                  <th scope="col">Duration</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { date: formatIsoDate(-1), in: '08:10', out: '10:20', duration: '2h 10m' },
                  { date: formatIsoDate(-3), in: '17:30', out: '19:15', duration: '1h 45m' },
                  { date: formatIsoDate(-5), in: '06:55', out: '08:30', duration: '1h 35m' },
                ].map((r) => (
                  <tr key={r.date}>
                    <td>{r.date}</td>
                    <td>{r.in}</td>
                    <td>{r.out}</td>
                    <td style={{ color: 'var(--primary)' }}>{r.duration}</td>
                    <td>
                      <span className="status-badge status-active">Completed</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    );
  }

  // ADMIN DASHBOARD
  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 28, marginBottom: 4 }}>System Overview</h1>
          <p style={{ color: 'var(--text-muted)' }}>
            Showing sample operational telemetry ({isDemoMode ? 'Offline Demo Mode' : 'Admin KPI endpoint pending backend support'})
          </p>
        </div>
        <button type="button" className="premium-btn" onClick={() => navigate('/members')}>
          + Manual Check-in
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20, marginBottom: 32 }}>
        {[
          { label: 'Members Currently Training', value: '128', icon: <Activity size={22} aria-hidden="true" />, color: '#00f0ff', sub: '+12% vs yesterday', subColor: 'var(--success)' },
          { label: 'Total Active Memberships', value: '2,541', icon: <Users size={22} aria-hidden="true" />, color: '#b78aff', sub: '15 expiring soon', subColor: 'var(--text-muted)' },
          { label: "Today's Revenue", value: '$154', icon: <CreditCard size={22} aria-hidden="true" />, color: '#00e676', sub: '+5.2% vs target', subColor: 'var(--success)' },
          { label: "Today's Classes", value: '8', icon: <Clock size={22} aria-hidden="true" />, color: '#ffbd45', sub: '3 classes completed', subColor: 'var(--text-muted)' },
        ].map((stat) => (
          <div key={stat.label} className="glass-panel stat-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>{stat.label}</span>
              <div style={{ background: `${stat.color}20`, padding: 10, borderRadius: 10, color: stat.color }}>
                {stat.icon}
              </div>
            </div>
            <div className="stat-value">{stat.value}</div>
            <div style={{ fontSize: 13, color: stat.subColor, display: 'flex', alignItems: 'center', gap: 4 }}>
              <TrendingUp size={13} aria-hidden="true" /> {stat.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Alerts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, marginBottom: 24 }}>
        <section className="glass-panel" style={{ padding: 20, border: '1px solid rgba(255,170,0,0.25)' }} aria-label="System alerts">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, color: '#ffbd45', fontSize: 16 }}>
            <AlertCircle size={18} aria-hidden="true" /> System Alerts
          </h2>
          <ul style={{ listStyle: 'none' }}>
            {[
              "3 members haven't visited in over 14 days",
              '2 lockers are overdue and need clearing',
              '5 VIP memberships expire in the next 3 days',
            ].map((a) => (
              <li key={a} style={{ fontSize: 13, color: 'var(--text-muted)', padding: '8px 0', borderBottom: '1px solid var(--border-color)' }}>
                • {a}
              </li>
            ))}
          </ul>
        </section>
        <section className="glass-panel" style={{ padding: 20, border: '1px solid rgba(0,230,118,0.25)' }} aria-label="Recent activity">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, color: 'var(--success)', fontSize: 16 }}>
            <CheckCircle size={18} aria-hidden="true" /> Recent Activity
          </h2>
          <ul style={{ listStyle: 'none' }}>
            {[
              'Nguyen Van An — Checked in at 14:05',
              'Tran Thi Binh — Purchased VIP membership',
              'Le Huu Cuong — Booked Advanced Yoga class',
            ].map((a) => (
              <li key={a} style={{ fontSize: 13, color: 'var(--text-muted)', padding: '8px 0', borderBottom: '1px solid var(--border-color)' }}>
                • {a}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Check-in Table */}
      <section className="glass-panel">
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: 18 }}>Recent Check-ins</h2>
          <button
            type="button"
            onClick={() => navigate('/members')}
            style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: 14, fontWeight: 600 }}
          >
            View all →
          </button>
        </div>
        <div className="table-responsive">
          <table className="premium-table" aria-label="Recent check-ins">
            <thead>
              <tr>
                <th scope="col">Member</th>
                <th scope="col">Card / RFID</th>
                <th scope="col">Time</th>
                <th scope="col">Locker</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'Nguyen Van An', rfid: 'RFID-9821', time: '14:05:22', locker: 'A12', status: 'Training' },
                { name: 'Tran Thi Binh', rfid: 'QR-1102', time: '13:45:10', locker: 'B05', status: 'Training' },
                { name: 'Pham Thi Dung', rfid: 'RFID-3312', time: '12:30 → 14:00', locker: '-', status: 'Left' },
                { name: 'Vo Thi Phuong', rfid: 'RFID-2290', time: '11:00 → 12:45', locker: '-', status: 'Left' },
              ].map((r) => (
                <tr key={r.rfid}>
                  <td style={{ fontWeight: 600 }}>{r.name}</td>
                  <td style={{ color: 'var(--primary)', fontSize: 13 }}>{r.rfid}</td>
                  <td style={{ fontSize: 13 }}>{r.time}</td>
                  <td style={{ fontSize: 13 }}>{r.locker}</td>
                  <td>
                    <span
                      style={{
                        padding: '4px 10px',
                        borderRadius: 12,
                        fontSize: 12,
                        fontWeight: 600,
                        background: r.status === 'Training' ? 'rgba(0,230,118,0.12)' : 'rgba(255,255,255,0.06)',
                        color: r.status === 'Training' ? 'var(--success)' : 'var(--text-muted)',
                        border: `1px solid ${r.status === 'Training' ? 'rgba(0,230,118,0.25)' : 'transparent'}`,
                      }}
                    >
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
