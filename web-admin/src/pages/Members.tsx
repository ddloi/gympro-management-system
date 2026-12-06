import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Search,
  Plus,
  RefreshCw,
  Eye,
  X,
  CheckCircle,
  Lock,
  Unlock,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

type MemberStatus = 'ACTIVE' | 'EXPIRED' | 'FROZEN' | 'LOCKED';

interface Member {
  id: number;
  fullName: string;
  username: string;
  phone: string;
  email: string;
  package: string;
  startDate: string;
  endDate: string;
  status: MemberStatus;
  checkIns: number;
  rfid: string;
}

function offsetIsoDate(days: number): string {
  return new Date(Date.now() + days * 86400000).toISOString().split('T')[0];
}

const initialMembers: Member[] = [
  { id: 1001, fullName: 'Nguyen Van An', username: 'member1', phone: '0901234567', email: 'member1@gym.com', package: 'VIP Premium — 1 Month', startDate: offsetIsoDate(-18), endDate: offsetIsoDate(12), status: 'ACTIVE', checkIns: 18, rfid: 'RFID-9821' },
  { id: 1002, fullName: 'Tran Thi Binh', username: 'tbbinh', phone: '0987654321', email: 'tbbinh@gmail.com', package: 'Classic — 3 Months', startDate: offsetIsoDate(-45), endDate: offsetIsoDate(45), status: 'ACTIVE', checkIns: 34, rfid: 'RFID-1102' },
  { id: 1003, fullName: 'Le Huu Cuong', username: 'lhcuong', phone: '0912223334', email: 'lhcuong@gmail.com', package: 'Yoga — 3 Months', startDate: offsetIsoDate(-100), endDate: offsetIsoDate(-10), status: 'EXPIRED', checkIns: 41, rfid: 'RFID-5567' },
  { id: 1004, fullName: 'Pham Thi Dung', username: 'ptdung', phone: '0933445566', email: 'ptdung@yahoo.com', package: 'Classic — 1 Month', startDate: offsetIsoDate(-26), endDate: offsetIsoDate(4), status: 'ACTIVE', checkIns: 12, rfid: 'RFID-3312' },
  { id: 1005, fullName: 'Hoang Van Em', username: 'hvem', phone: '0944556677', email: 'hvem@gmail.com', package: 'VIP — 6 Months', startDate: offsetIsoDate(-90), endDate: offsetIsoDate(90), status: 'FROZEN', checkIns: 87, rfid: 'RFID-7788' },
  { id: 1006, fullName: 'Vo Thi Phuong', username: 'vtphuong', phone: '0955667788', email: 'vtphuong@gmail.com', package: 'PT — 20 Sessions', startDate: offsetIsoDate(-30), endDate: offsetIsoDate(150), status: 'ACTIVE', checkIns: 15, rfid: 'RFID-2290' },
  { id: 1007, fullName: 'Do Minh Khoa', username: 'dmkhoa', phone: '0966778899', email: 'dmkhoa@gmail.com', package: 'Classic — 1 Month', startDate: offsetIsoDate(-12), endDate: offsetIsoDate(18), status: 'ACTIVE', checkIns: 9, rfid: 'RFID-4410' },
  { id: 1008, fullName: 'Bui Ngoc Lan', username: 'bnlan', phone: '0977889900', email: 'bnlan@gmail.com', package: 'VIP Premium — 1 Month', startDate: offsetIsoDate(-35), endDate: offsetIsoDate(-5), status: 'EXPIRED', checkIns: 22, rfid: 'RFID-5120' },
  { id: 1009, fullName: 'Dang Quoc Huy', username: 'dqhuy', phone: '0988990011', email: 'dqhuy@gmail.com', package: 'PT — 10 Sessions', startDate: offsetIsoDate(-20), endDate: offsetIsoDate(70), status: 'ACTIVE', checkIns: 14, rfid: 'RFID-6390' },
  { id: 1010, fullName: 'Ngo Thanh Truc', username: 'nttruc', phone: '0999001122', email: 'nttruc@gmail.com', package: 'Classic — 3 Months', startDate: offsetIsoDate(-60), endDate: offsetIsoDate(30), status: 'LOCKED', checkIns: 27, rfid: 'RFID-7421' },
  { id: 1011, fullName: 'Truong Gia Bao', username: 'tgbao', phone: '0908112233', email: 'tgbao@gmail.com', package: 'VIP — 6 Months', startDate: offsetIsoDate(-15), endDate: offsetIsoDate(165), status: 'ACTIVE', checkIns: 11, rfid: 'RFID-8532' },
  { id: 1012, fullName: 'Ly My Duyen', username: 'lmduyen', phone: '0907223344', email: 'lmduyen@gmail.com', package: 'Classic — 1 Month', startDate: offsetIsoDate(-25), endDate: offsetIsoDate(5), status: 'ACTIVE', checkIns: 19, rfid: 'RFID-9643' },
];

const statusLabel: Record<MemberStatus, { label: string; color: string; bg: string }> = {
  ACTIVE: { label: 'Active', color: 'var(--success)', bg: 'rgba(0,230,118,0.12)' },
  EXPIRED: { label: 'Expired', color: '#ff6b8b', bg: 'rgba(255,51,102,0.14)' },
  FROZEN: { label: 'Frozen', color: '#ffbd45', bg: 'rgba(255,170,0,0.14)' },
  LOCKED: { label: 'Locked', color: '#b0b0c0', bg: 'rgba(255,255,255,0.08)' },
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9+\-\s]{8,16}$/;

export default function Members() {
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | MemberStatus>('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [viewMember, setViewMember] = useState<Member | null>(null);
  const [addModal, setAddModal] = useState(false);
  const [toast, setToast] = useState('');
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    package: 'Classic — 1 Month',
  });

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!viewMember && !addModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setViewMember(null);
        setAddModal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMember, addModal]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return members.filter(
      (m) =>
        (filterStatus === 'All' || m.status === filterStatus) &&
        (!query ||
          m.fullName.toLowerCase().includes(query) ||
          m.phone.includes(query) ||
          m.rfid.toLowerCase().includes(query) ||
          m.username.toLowerCase().includes(query))
    );
  }, [members, filterStatus, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginatedMembers = filtered.slice(startIndex, startIndex + pageSize);

  const handleFilterChange = (status: 'All' | MemberStatus) => {
    setFilterStatus(status);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleRefresh = () => {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setToast('Member directory synced (local demo state).');
    }, 350);
  };

  const toggleLock = (id: number) => {
    setMembers((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        const newStatus: MemberStatus = m.status === 'LOCKED' ? 'ACTIVE' : 'LOCKED';
        setToast(
          newStatus === 'LOCKED'
            ? `Member #${id} has been locked`
            : `Member #${id} has been unlocked`
        );
        return { ...m, status: newStatus };
      })
    );
  };

  const renewCard = (id: number) => {
    setMembers((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        const currentEndMs = new Date(m.endDate).getTime();
        const baseMs =
          m.status === 'ACTIVE' && !Number.isNaN(currentEndMs) && currentEndMs > Date.now()
            ? currentEndMs
            : Date.now();
        const newEnd = new Date(baseMs + 30 * 86400000).toISOString().split('T')[0];
        setToast(`Member #${id} renewed for 30 days (until ${newEnd})`);
        return { ...m, endDate: newEnd, status: 'ACTIVE' };
      })
    );
  };

  const handleAddMember = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fullName = form.fullName.trim();
    const phone = form.phone.trim();
    const email = form.email.trim().toLowerCase();

    if (fullName.length < 2) {
      setFormError('Full name must be at least 2 characters.');
      return;
    }
    if (!PHONE_PATTERN.test(phone)) {
      setFormError('Please enter a valid phone number (8–16 digits).');
      return;
    }
    if (!EMAIL_PATTERN.test(email)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (members.some((m) => m.email.toLowerCase() === email)) {
      setFormError('This email address is already registered.');
      return;
    }
    if (members.some((m) => m.phone === phone)) {
      setFormError('This phone number is already registered.');
      return;
    }

    const nextId = Math.max(1000, ...members.map((m) => m.id)) + 1;
    const existingRfids = new Set(members.map((m) => m.rfid));
    let rfid = `RFID-${1000 + (nextId % 9000)}`;
    while (existingRfids.has(rfid)) {
      rfid = `RFID-${Math.floor(Math.random() * 9000 + 1000)}`;
    }

    const newMember: Member = {
      id: nextId,
      fullName,
      username: email.split('@')[0],
      phone,
      email,
      package: form.package,
      startDate: offsetIsoDate(0),
      endDate: offsetIsoDate(30),
      status: 'ACTIVE',
      checkIns: 0,
      rfid,
    };

    setMembers((prev) => [newMember, ...prev]);
    setToast(`Member "${fullName}" added successfully!`);
    setAddModal(false);
    setFormError('');
    setForm({ fullName: '', phone: '', email: '', package: 'Classic — 1 Month' });
    setCurrentPage(1);
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 28, marginBottom: 4 }}>Member Management</h1>
          <p style={{ color: 'var(--text-muted)' }}>
            Total {members.length} members | {members.filter((m) => m.status === 'ACTIVE').length} currently active
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            type="button"
            className="secondary-btn"
            onClick={handleRefresh}
            disabled={loading}
            aria-busy={loading}
            style={{ display: 'flex', alignItems: 'center', gap: 8 }}
          >
            <RefreshCw size={16} aria-hidden="true" />
            <span>{loading ? 'Syncing...' : 'Refresh'}</span>
          </button>
          <button
            type="button"
            className="premium-btn"
            style={{ display: 'flex', alignItems: 'center', gap: 8 }}
            onClick={() => {
              setFormError('');
              setAddModal(true);
            }}
          >
            <Plus size={18} aria-hidden="true" />
            <span>Add Member</span>
          </button>
        </div>
      </div>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          style={{
            background: 'rgba(0,230,118,0.12)',
            border: '1px solid var(--success)',
            color: 'var(--success)',
            padding: '10px 20px',
            borderRadius: 8,
            marginBottom: 16,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <CheckCircle size={16} aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}

      {/* Filters */}
      <div className="glass-panel" style={{ padding: 16, marginBottom: 16, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 240 }}>
          <label htmlFor="member-search" className="sr-only">
            Search members by name, username, phone, or RFID
          </label>
          <Search size={18} aria-hidden="true" style={{ position: 'absolute', left: 14, top: 13, color: 'var(--text-muted)' }} />
          <input
            id="member-search"
            className="premium-input"
            style={{ paddingLeft: 44 }}
            placeholder="Search by name, username, phone, RFID..."
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
          />
        </div>
        {(['All', 'ACTIVE', 'EXPIRED', 'FROZEN', 'LOCKED'] as const).map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={filterStatus === s}
            onClick={() => handleFilterChange(s)}
            style={{
              padding: '8px 16px',
              borderRadius: 8,
              border: '1px solid transparent',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: 13,
              background: filterStatus === s ? 'var(--primary)' : 'rgba(255,255,255,0.08)',
              color: filterStatus === s ? '#050508' : 'var(--text-muted)',
            }}
          >
            {s === 'All' ? 'All Members' : s.charAt(0) + s.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="glass-panel">
        <div className="table-responsive">
          <table className="premium-table" aria-label="Gym members table">
            <thead>
              <tr>
                <th scope="col">ID</th>
                <th scope="col">Member</th>
                <th scope="col">Contact</th>
                <th scope="col">Package</th>
                <th scope="col">Expiry</th>
                <th scope="col">Check-ins</th>
                <th scope="col">Status</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedMembers.map((m) => {
                const st = statusLabel[m.status];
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
                      <div style={{ fontSize: 12, color: daysLeft < 7 ? '#ff6b8b' : 'var(--text-muted)' }}>
                        {daysLeft > 0 ? `${daysLeft} days left` : 'Expired'}
                      </div>
                    </td>
                    <td style={{ fontSize: 13, textAlign: 'center' }}>{m.checkIns}</td>
                    <td>
                      <span
                        style={{
                          padding: '4px 10px',
                          borderRadius: 12,
                          fontSize: 12,
                          fontWeight: 600,
                          background: st.bg,
                          color: st.color,
                          border: `1px solid ${st.color}44`,
                        }}
                      >
                        {st.label}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button
                          type="button"
                          title="View details"
                          aria-label={`View details for ${m.fullName}`}
                          onClick={() => setViewMember(m)}
                          style={{
                            background: 'rgba(0,240,255,0.12)',
                            border: '1px solid rgba(0,240,255,0.28)',
                            color: 'var(--primary)',
                            padding: '6px 8px',
                            borderRadius: 6,
                            cursor: 'pointer',
                          }}
                        >
                          <Eye size={14} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          title="Renew membership"
                          aria-label={`Renew membership for ${m.fullName}`}
                          onClick={() => renewCard(m.id)}
                          style={{
                            background: 'rgba(0,230,118,0.12)',
                            border: '1px solid rgba(0,230,118,0.28)',
                            color: 'var(--success)',
                            padding: '6px 8px',
                            borderRadius: 6,
                            cursor: 'pointer',
                          }}
                        >
                          <RefreshCw size={14} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          title={m.status === 'LOCKED' ? 'Unlock member' : 'Lock member'}
                          aria-label={m.status === 'LOCKED' ? `Unlock ${m.fullName}` : `Lock ${m.fullName}`}
                          onClick={() => toggleLock(m.id)}
                          style={{
                            background: m.status === 'LOCKED' ? 'rgba(0,230,118,0.12)' : 'rgba(255,51,102,0.14)',
                            border: `1px solid ${m.status === 'LOCKED' ? 'rgba(0,230,118,0.28)' : 'rgba(255,51,102,0.32)'}`,
                            color: m.status === 'LOCKED' ? 'var(--success)' : '#ff6b8b',
                            padding: '6px 8px',
                            borderRadius: 6,
                            cursor: 'pointer',
                          }}
                        >
                          {m.status === 'LOCKED' ? <Unlock size={14} aria-hidden="true" /> : <Lock size={14} aria-hidden="true" />}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)' }}>
                    No members found matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            flexWrap: 'wrap',
            padding: '16px 20px',
            borderTop: '1px solid var(--border-color)',
          }}
        >
          <div style={{ fontSize: 13, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <span>
              {filtered.length === 0
                ? 'Showing 0 results'
                : `Showing ${startIndex + 1}–${Math.min(startIndex + pageSize, filtered.length)} of ${filtered.length} members`}
            </span>
            <label htmlFor="members-page-size" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <span>Rows:</span>
              <select
                id="members-page-size"
                className="premium-input"
                style={{ width: 'auto', padding: '4px 10px', fontSize: 13 }}
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
              </select>
            </label>
          </div>

          <nav aria-label="Members pagination" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={safePage <= 1}
              aria-label="Previous page"
              style={{ padding: '6px 10px', display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 13 }}
            >
              <ChevronLeft size={15} aria-hidden="true" /> Prev
            </button>
            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
              <button
                key={page}
                type="button"
                aria-current={safePage === page ? 'page' : undefined}
                onClick={() => setCurrentPage(page)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 6,
                  border: '1px solid var(--border-color)',
                  cursor: 'pointer',
                  fontSize: 13,
                  fontWeight: 600,
                  background: safePage === page ? 'var(--primary)' : 'rgba(255,255,255,0.06)',
                  color: safePage === page ? '#050508' : 'var(--text-main)',
                }}
              >
                {page}
              </button>
            ))}
            <button
              type="button"
              className="secondary-btn"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage >= totalPages}
              aria-label="Next page"
              style={{ padding: '6px 10px', display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 13 }}
            >
              Next <ChevronRight size={15} aria-hidden="true" />
            </button>
          </nav>
        </div>
      </div>

      {/* View Member Modal */}
      {viewMember && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="view-member-title"
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.72)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 16 }}
        >
          <div className="glass-panel" style={{ padding: 32, width: 480, maxWidth: '100%', maxHeight: '85vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 id="view-member-title" style={{ fontSize: 20 }}>Member Profile</h2>
              <button
                type="button"
                aria-label="Close member profile modal"
                onClick={() => setViewMember(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 4 }}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {(
                [
                  ['Full Name', viewMember.fullName],
                  ['Username', viewMember.username],
                  ['Email', viewMember.email],
                  ['Phone', viewMember.phone],
                  ['RFID Code', viewMember.rfid],
                  ['Package', viewMember.package],
                  ['Start Date', viewMember.startDate],
                  ['Expiry Date', viewMember.endDate],
                  ['Total Check-ins', viewMember.checkIns],
                  ['Status', statusLabel[viewMember.status].label],
                ] as Array<[string, string | number]>
              ).map(([label, value]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 12, borderBottom: '1px solid var(--border-color)' }}>
                  <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>{label}</span>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{value}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
              <button
                type="button"
                className="secondary-btn"
                style={{ flex: 1 }}
                onClick={() => {
                  renewCard(viewMember.id);
                  setViewMember(null);
                }}
              >
                Renew 30 Days
              </button>
              <button
                type="button"
                className="premium-btn"
                style={{ flex: 1 }}
                onClick={() => {
                  toggleLock(viewMember.id);
                  setViewMember(null);
                }}
              >
                {viewMember.status === 'LOCKED' ? 'Unlock Member' : 'Lock Member'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Member Modal */}
      {addModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-member-title"
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.72)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 16 }}
        >
          <div className="glass-panel" style={{ padding: 32, width: 440, maxWidth: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h2 id="add-member-title" style={{ fontSize: 20 }}>Add New Member</h2>
              <button
                type="button"
                aria-label="Close add member modal"
                onClick={() => setAddModal(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 4 }}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {formError && (
              <div
                role="alert"
                style={{
                  background: 'rgba(255,51,102,0.12)',
                  border: '1px solid rgba(255,51,102,0.35)',
                  color: '#ff6b8b',
                  padding: '10px 12px',
                  borderRadius: 8,
                  marginBottom: 16,
                  fontSize: 13,
                }}
              >
                {formError}
              </div>
            )}

            <form onSubmit={handleAddMember} noValidate>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div>
                  <label htmlFor="add-member-name" style={{ display: 'block', marginBottom: 6, fontSize: 13, color: 'var(--text-muted)' }}>
                    Full Name *
                  </label>
                  <input
                    id="add-member-name"
                    className="premium-input"
                    value={form.fullName}
                    onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                    placeholder="e.g. John Smith"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="add-member-phone" style={{ display: 'block', marginBottom: 6, fontSize: 13, color: 'var(--text-muted)' }}>
                    Phone Number *
                  </label>
                  <input
                    id="add-member-phone"
                    className="premium-input"
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="e.g. 0901234567"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="add-member-email" style={{ display: 'block', marginBottom: 6, fontSize: 13, color: 'var(--text-muted)' }}>
                    Email *
                  </label>
                  <input
                    id="add-member-email"
                    type="email"
                    className="premium-input"
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="email@example.com"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="add-member-package" style={{ display: 'block', marginBottom: 6, fontSize: 13, color: 'var(--text-muted)' }}>
                    Membership Package
                  </label>
                  <select
                    id="add-member-package"
                    className="premium-input"
                    value={form.package}
                    onChange={(e) => setForm((p) => ({ ...p, package: e.target.value }))}
                  >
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
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => setAddModal(false)}
                  style={{ flex: 1 }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="premium-btn"
                  style={{ flex: 1 }}
                  disabled={!form.fullName.trim() || !form.phone.trim() || !form.email.trim()}
                >
                  Add Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
