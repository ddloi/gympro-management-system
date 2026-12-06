import { Users, CreditCard, Activity, TrendingUp, Clock, AlertCircle, CheckCircle, QrCode, Calendar, Star } from 'lucide-react';
import { useAuth } from '../context/auth-context';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.roles?.includes('ROLE_ADMIN') || user?.roles?.includes('ROLE_RECEPTIONIST');

  if (!isAdmin) {
    // MEMBER DASHBOARD
    return (
      <div className="animate-fade-in">
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontSize: 28, marginBottom: 4 }}>Welcome back, <span style={{ color: 'var(--primary)' }}>{user?.username}</span>!</h1>
          <p style={{ color: 'var(--text-muted)' }}>Good to see you at Gym Pro again!</p>
        </div>

        {/* Membership Card */}
        <div className="glass-panel" style={{ padding: 28, marginBottom: 24, background: 'linear-gradient(135deg, rgba(112,0,255,0.2), rgba(0,240,255,0.15))', border: '1px solid rgba(0,240,255,0.2)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>CURRENT MEMBERSHIP</div>
              <h2 style={{ fontSize: 24, color: 'var(--primary)', marginBottom: 8 }}>VIP Premium — 1 Month</h2>
              <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>Activated: Jul 01, 2026 &nbsp;|&nbsp; Expires: <span style={{ color: 'var(--success)', fontWeight: 700 }}>Jul 31, 2026</span></div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ width: 60, height: 60, background: 'rgba(0,240,255,0.1)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(0,240,255,0.3)' }}>
                <QrCode size={32} color="var(--primary)" />
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>QR Check-in</div>
            </div>
          </div>
          <div style={{ marginTop: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
              <span style={{ color: 'var(--text-muted)' }}>Days used</span>
              <span>18 / 30 days</span>
            </div>
            <div style={{ height: 6, background: 'rgba(255,255,255,0.1)', borderRadius: 3 }}>
              <div style={{ height: '100%', width: '60%', background: 'linear-gradient(to right, var(--secondary), var(--primary))', borderRadius: 3 }} />
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16, marginBottom: 32 }}>
          {[
            { icon: <Calendar size={28} color="#00f0ff" />, label: 'Book a Class', color: '#00f0ff', onClick: () => navigate('/classes') },
            { icon: <CreditCard size={28} color="#7000ff" />, label: 'Purchase Membership', color: '#7000ff', onClick: () => navigate('/buy-packages') },
            { icon: <Clock size={28} color="#00ff88" />, label: 'Check-in History', color: '#00ff88', onClick: () => {} },
            { icon: <Star size={28} color="#ffaa00" />, label: 'Rate Services', color: '#ffaa00', onClick: () => {} },
          ].map(action => (
            <div key={action.label} className="glass-panel" onClick={action.onClick}
              style={{ padding: 20, textAlign: 'center', cursor: 'pointer', transition: 'transform 0.2s', border: `1px solid ${action.color}22` }}
              onMouseOver={e => (e.currentTarget.style.transform = 'translateY(-3px)')}
              onMouseOut={e => (e.currentTarget.style.transform = 'translateY(0)')}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{action.icon}</div>
              <div style={{ fontSize: 13, color: action.color, fontWeight: 600 }}>{action.label}</div>
            </div>
          ))}
        </div>

        {/* Recent Check-ins */}
        <div className="glass-panel">
          <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-color)' }}>
            <h3>Recent Workout Sessions</h3>
          </div>
          <table className="premium-table">
            <thead><tr><th>Date</th><th>Check-in</th><th>Check-out</th><th>Duration</th><th>Status</th></tr></thead>
            <tbody>
              {[
                { date: 'Jul 06, 2026', in: '08:10', out: '10:20', duration: '2h 10m' },
                { date: 'Jul 04, 2026', in: '17:30', out: '19:15', duration: '1h 45m' },
                { date: 'Jul 02, 2026', in: '06:55', out: '08:30', duration: '1h 35m' },
              ].map((r, i) => (
                <tr key={i}>
                  <td>{r.date}</td>
                  <td>{r.in}</td>
                  <td>{r.out}</td>
                  <td style={{ color: 'var(--primary)' }}>{r.duration}</td>
                  <td><span style={{ padding: '4px 10px', borderRadius: 12, fontSize: 12, fontWeight: 600, background: 'rgba(0,255,136,0.1)', color: 'var(--success)', border: '1px solid rgba(0,255,136,0.2)' }}>Completed</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // ADMIN DASHBOARD
  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 28, marginBottom: 4 }}>System Overview</h1>
          <p style={{ color: 'var(--text-muted)' }}>Last updated at 14:30 — Jul 06, 2026</p>
        </div>
        <button className="premium-btn" onClick={() => navigate('/members')}>
          + Manual Check-in
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20, marginBottom: 32 }}>
        {[
          { label: 'Members Currently Training', value: '128', icon: <Activity size={22} />, color: '#00f0ff', sub: '+12% vs yesterday', subColor: 'var(--success)' },
          { label: 'Total Active Memberships', value: '2,541', icon: <Users size={22} />, color: '#7000ff', sub: '15 expiring soon', subColor: 'var(--text-muted)' },
          { label: "Today's Revenue", value: '$154', icon: <CreditCard size={22} />, color: '#00ff88', sub: '+5.2% vs target', subColor: 'var(--success)' },
          { label: "Today's Classes", value: '8', icon: <Clock size={22} />, color: '#ffaa00', sub: '3 classes completed', subColor: 'var(--text-muted)' },
        ].map(stat => (
          <div key={stat.label} className="glass-panel stat-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>{stat.label}</span>
              <div style={{ background: stat.color + '18', padding: 10, borderRadius: 10, color: stat.color }}>{stat.icon}</div>
            </div>
            <div className="stat-value">{stat.value}</div>
            <div style={{ fontSize: 13, color: stat.subColor, display: 'flex', alignItems: 'center', gap: 4 }}>
              <TrendingUp size={13} /> {stat.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Alerts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
        <div className="glass-panel" style={{ padding: 20, border: '1px solid rgba(255,170,0,0.2)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, color: '#ffaa00' }}>
            <AlertCircle size={18} /> System Alerts
          </div>
          {[
            '3 members haven\'t visited in over 14 days',
            '2 lockers are overdue and need clearing',
            '5 VIP memberships expire in the next 3 days',
          ].map((a, i) => <div key={i} style={{ fontSize: 13, color: 'var(--text-muted)', padding: '8px 0', borderBottom: '1px solid var(--border-color)' }}>• {a}</div>)}
        </div>
        <div className="glass-panel" style={{ padding: 20, border: '1px solid rgba(0,255,136,0.2)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, color: 'var(--success)' }}>
            <CheckCircle size={18} /> Recent Activity
          </div>
          {[
            'Nguyen Van A — Checked in at 14:05',
            'Tran Thi B — Purchased VIP membership',
            'Le Huu C — Booked Advanced Yoga class',
          ].map((a, i) => <div key={i} style={{ fontSize: 13, color: 'var(--text-muted)', padding: '8px 0', borderBottom: '1px solid var(--border-color)' }}>• {a}</div>)}
        </div>
      </div>

      {/* Check-in Table */}
      <div className="glass-panel">
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: 18 }}>Recent Check-ins</h2>
          <button onClick={() => navigate('/members')} style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: 14 }}>View all → →</button>
        </div>
        <table className="premium-table">
          <thead><tr><th>Member</th><th>Card / RFID</th><th>Time</th><th>Locker</th><th>Status</th></tr></thead>
          <tbody>
            {[
              { name: 'Nguyen Van An', rfid: 'RFID-9821', time: '14:05:22', locker: 'A12', status: 'Training' },
              { name: 'Tran Thi Binh', rfid: 'QR-1102', time: '13:45:10', locker: 'B05', status: 'Training' },
              { name: 'Pham Thi Dung', rfid: 'RFID-3312', time: '12:30 → 14:00', locker: '-', status: 'Left' },
              { name: 'Vo Thi Phuong', rfid: 'RFID-2290', time: '11:00 → 12:45', locker: '-', status: 'Left' },
            ].map((r, i) => (
              <tr key={i}>
                <td style={{ fontWeight: 600 }}>{r.name}</td>
                <td style={{ color: 'var(--primary)', fontSize: 13 }}>{r.rfid}</td>
                <td style={{ fontSize: 13 }}>{r.time}</td>
                <td style={{ fontSize: 13 }}>{r.locker}</td>
                <td>
                  <span style={{ padding: '4px 10px', borderRadius: 12, fontSize: 12, fontWeight: 600, background: r.status === 'Training' ? 'rgba(0,255,136,0.1)' : 'rgba(255,255,255,0.05)', color: r.status === 'Training' ? 'var(--success)' : 'var(--text-muted)', border: `1px solid ${r.status === 'Training' ? 'rgba(0,255,136,0.2)' : 'transparent'}` }}>
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
