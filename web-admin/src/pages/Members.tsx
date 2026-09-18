import { useState } from 'react';
import { Search, Plus, RefreshCw, Eye, X, CheckCircle, Lock, Unlock } from 'lucide-react';

const initialMembers = [
  { id: 1001, fullName: 'Nguyen Van An', username: 'member1', phone: '0901234567', email: 'member1@gym.com', package: 'VIP Premium — 1 Month', startDate: '2026-07-01', endDate: '2026-07-31', status: 'ACTIVE', checkIns: 18, rfid: 'RFID-9821' },
  { id: 1002, fullName: 'Tran Thi Binh', username: 'tbbinh', phone: '0987654321', email: 'tbbinh@gmail.com', package: 'Classic — 3 Months', startDate: '2026-06-01', endDate: '2026-08-31', status: 'ACTIVE', checkIns: 34, rfid: 'RFID-1102' },
  { id: 1003, fullName: 'Le Huu Cuong', username: 'lhcuong', phone: '0912223334', email: 'lhcuong@gmail.com', package: 'Yoga — 3 Months', startDate: '2026-04-01', endDate: '2026-07-01', status: 'EXPIRED', checkIns: 41, rfid: 'RFID-5567' },
  { id: 1004, fullName: 'Pham Thi Dung', username: 'ptdung', phone: '0933445566', email: 'ptdung@yahoo.com', package: 'Classic — 1 Month', startDate: '2026-07-05', endDate: '2026-08-05', status: 'ACTIVE', checkIns: 3, rfid: 'RFID-3312' },
  { id: 1005, fullName: 'Hoang Van Em', username: 'hvem', phone: '0944556677', email: 'hvem@gmail.com', package: 'VIP — 6 Months', startDate: '2026-01-01', endDate: '2026-06-30', status: 'FROZEN', checkIns: 87, rfid: 'RFID-7788' },
  { id: 1006, fullName: 'Vo Thi Phuong', username: 'vtphuong', phone: '0955667788', email: 'vtphuong@gmail.com', package: 'PT — 20 Sessions', startDate: '2026-06-15', endDate: '2026-12-15', status: 'ACTIVE', checkIns: 12, rfid: 'RFID-2290' },
];

const statusLabel: Record<string, { label: string; color: string; bg: string }> = {
  ACTIVE: { label: 'Active', color: 'var(--success)', bg: 'rgba(0,255,136,0.1)' },
  EXPIRED: { label: 'Expired', color: 'var(--danger)', bg: 'rgba(255,51,102,0.1)' },
  FROZEN: { label: 'Frozen', color: '#ffaa00', bg: 'rgba(255,170,0,0.1)' },
  LOCKED: { label: 'Locked', color: '#888', bg: 'rgba(255,255,255,0.05)' },
};

export default function Members() {
  const [members, setMembers] = useState(initialMembers);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [viewMember, setViewMember] = useState<any>(null);
  const [addModal, setAddModal] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 3000); };

  const filtered = members.filter(m =>
    (filterStatus === 'All' || m.status === filterStatus) &&
    (m.fullName.toLowerCase().includes(search.toLowerCase()) || m.phone.includes(search) || m.rfid.includes(search))
  );

  const toggleLock = (id: number) => {
    setMembers(prev => prev.map(m => {
      if (m.id !== id) return m;
      const newStatus = m.status === 'LOCKED' ? 'ACTIVE' : 'LOCKED';
      showToast(newStatus === 'LOCKED' ? `Member #${id} has been locked` : `Member #${id} has been unlocked`);
      return { ...m, status: newStatus };
    }));
  };

  const renewCard = (id: number) => {
    setMembers(prev => prev.map(m => {
      if (m.id !== id) return m;
      const newEnd = new Date(Date.now() + 30 * 24 * 3600000).toISOString().split('T')[0];
      showToast(`Member #${id} renewed for 30 days`);
      return { ...m, endDate: newEnd, status: 'ACTIVE' };
    }));
  };

  const [form, setForm] = useState({ fullName: '', phone: '', email: '', package: 'Classic — 1 Month' });
  const handleAddMember = () => {
    const newMember = {
      id: 1000 + members.length + 1,
      fullName: form.fullName,
      username: form.email.split('@')[0],
      phone: form.phone,
      email: form.email,
      package: form.package,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 30 * 24 * 3600000).toISOString().split('T')[0],
      status: 'ACTIVE',
      checkIns: 0,
      rfid: `RFID-${Math.floor(Math.random() * 9000 + 1000)}`,
    };
    setMembers(prev => [...prev, newMember]);
    showToast(`Member "${form.fullName}" added successfully!`);
    setAddModal(false);
    setForm({ fullName: '', phone: '', email: '', package: 'Classic — 1 Month' });
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 28, marginBottom: 4 }}>Member Management</h1>
          <p style={{ color: 'var(--text-muted)' }}>Total {members.length} members | {members.filter(m => m.status === 'ACTIVE').length} currently active</p>
        </div>
        <button className="premium-btn" style={{ display: 'flex', alignItems: 'center', gap: 8 }} onClick={() => setAddModal(true)}>
          <Plus size={18} /> Add Member
        </button>
      </div>

      {toast && (
        <div style={{ background: 'rgba(0,255,136,0.12)', border: '1px solid var(--success)', color: 'var(--success)', padding: '10px 20px', borderRadius: 8, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
          <CheckCircle size={16} /> {toast}
        </div>
      )}

      {/* Filters */}
      <div className="glass-panel" style={{ padding: 16, marginBottom: 16, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 240 }}>
          <Search size={18} style={{ position: 'absolute', left: 14, top: 13, color: 'var(--text-muted)' }} />
          <input className="premium-input" style={{ paddingLeft: 44 }} placeholder="Search by name, phone, RFID..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        {['All', 'ACTIVE', 'EXPIRED', 'FROZEN', 'LOCKED'].map(s => (
          <button key={s} onClick={() => setFilterStatus(s)} style={{
            padding: '8px 16px', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 13,
            background: filterStatus === s ? 'var(--primary)' : 'rgba(255,255,255,0.07)',
            color: filterStatus === s ? '#000' : 'var(--text-muted)',
          }}>{s === 'All' ? 'All Members' : s.charAt(0) + s.slice(1).toLowerCase()}</button>
        ))}
      </div>

      {/* Table */}
      <div className="glass-panel">
        <table className="premium-table">
          <thead>
            <tr>
              <th>ID</th><th>Member</th><th>Contact</th><th>Package</th><th>Expiry</th><th>Check-ins</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(m => {
              const st = statusLabel[m.status] || statusLabel['ACTIVE'];
              const daysLeft = Math.ceil((new Date(m.endDate).getTime() - Date.now()) / 86400000);
              return (
                <tr key={m.id}>
                  <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>#{m.id}</td>
                  <td>
                    <div style={{ fontWeight: 600 }}>{m.fullName}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>@{m.username}</div>
                  </td>
                  <td>
                    <div style={{ fontSize: 13 }}>{m.phone}</div>
                    <div style={{ fontSize: 12, color: 'var(--primary)' }}>{m.rfid}</div>
                  </td>
                  <td style={{ fontSize: 13 }}>{m.package}</td>
                  <td>
                    <div style={{ fontSize: 13 }}>{m.endDate}</div>
                    <div style={{ fontSize: 12, color: daysLeft < 7 ? 'var(--danger)' : 'var(--text-muted)' }}>
                      {daysLeft > 0 ? `${daysLeft} days left` : 'Expired'}
                    </div>
                  </td>
                  <td style={{ fontSize: 13, textAlign: 'center' }}>{m.checkIns}</td>
                  <td>
                    <span style={{ padding: '4px 10px', borderRadius: 12, fontSize: 12, fontWeight: 600, background: st.bg, color: st.color, border: `1px solid ${st.color}44` }}>
                      {st.label}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button title="View details" onClick={() => setViewMember(m)} style={{ background: 'rgba(0,240,255,0.1)', border: '1px solid rgba(0,240,255,0.2)', color: 'var(--primary)', padding: '6px 8px', borderRadius: 6, cursor: 'pointer' }}><Eye size={14} /></button>
                      <button title="Renew membership" onClick={() => renewCard(m.id)} style={{ background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.2)', color: 'var(--success)', padding: '6px 8px', borderRadius: 6, cursor: 'pointer' }}><RefreshCw size={14} /></button>
                      <button title={m.status === 'LOCKED' ? 'Unlock member' : 'Lock member'} onClick={() => toggleLock(m.id)} style={{ background: m.status === 'LOCKED' ? 'rgba(0,255,136,0.1)' : 'rgba(255,51,102,0.1)', border: `1px solid ${m.status === 'LOCKED' ? 'rgba(0,255,136,0.2)' : 'rgba(255,51,102,0.2)'}`, color: m.status === 'LOCKED' ? 'var(--success)' : 'var(--danger)', padding: '6px 8px', borderRadius: 6, cursor: 'pointer' }}>
                        {m.status === 'LOCKED' ? <Unlock size={14} /> : <Lock size={14} />}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr><td colSpan={8} style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)' }}>No members found</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* View Member Modal */}
      {viewMember && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-panel" style={{ padding: 32, width: 480, maxWidth: '90vw', maxHeight: '80vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
              <h3>Member Profile</h3>
              <button onClick={() => setViewMember(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={20} /></button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                ['Full Name', viewMember.fullName],
                ['Username', viewMember.username],
                ['Email', viewMember.email],
                ['Phone', viewMember.phone],
                ['RFID Code', viewMember.rfid],
                ['Package', viewMember.package],
                ['Start Date', viewMember.startDate],
                ['Expiry Date', viewMember.endDate],
                ['Total Check-ins', viewMember.checkIns],
                ['Status', statusLabel[viewMember.status]?.label],
              ].map(([label, value]) => (
                <div key={label as string} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 12, borderBottom: '1px solid var(--border-color)' }}>
                  <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>{label}</span>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{value}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
              <button className="premium-btn" style={{ flex: 1, background: 'rgba(255,255,255,0.1)', boxShadow: 'none' }} onClick={() => { renewCard(viewMember.id); setViewMember(null); }}>Renew 30 Days</button>
              <button className="premium-btn" style={{ flex: 1 }} onClick={() => { toggleLock(viewMember.id); setViewMember(null); }}>
                {viewMember.status === 'LOCKED' ? 'Unlock Member' : 'Lock Member'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Member Modal */}
      {addModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-panel" style={{ padding: 32, width: 440, maxWidth: '90vw' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
              <h3>Add New Member</h3>
              <button onClick={() => setAddModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={20} /></button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <label style={{ display: 'block', marginBottom: 6, fontSize: 13, color: 'var(--text-muted)' }}>Full Name *</label>
                <input className="premium-input" value={form.fullName} onChange={e => setForm(p => ({ ...p, fullName: e.target.value }))} placeholder="e.g. John Smith" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 6, fontSize: 13, color: 'var(--text-muted)' }}>Phone Number *</label>
                <input className="premium-input" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="e.g. 0901234567" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 6, fontSize: 13, color: 'var(--text-muted)' }}>Email *</label>
                <input className="premium-input" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} placeholder="email@example.com" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 6, fontSize: 13, color: 'var(--text-muted)' }}>Membership Package</label>
                <select className="premium-input" value={form.package} onChange={e => setForm(p => ({ ...p, package: e.target.value }))}>
                  <option>Classic — 1 Month</option>
                  <option>Classic — 3 Months</option>
                  <option>VIP Premium — 1 Month</option>
                  <option>VIP Premium — 6 Months</option>
                  <option>PT — 10 Sessions</option>
                  <option>PT — 20 Sessions</option>
                </select>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
              <button onClick={() => setAddModal(false)} style={{ flex: 1, padding: 12, borderRadius: 8, background: 'rgba(255,255,255,0.07)', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontWeight: 600 }}>Cancel</button>
              <button className="premium-btn" style={{ flex: 1 }} onClick={handleAddMember} disabled={!form.fullName || !form.phone || !form.email}>Add Member</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
