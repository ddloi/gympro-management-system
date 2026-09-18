import { useState } from 'react';
import { Calendar, Clock, MapPin, CheckCircle } from 'lucide-react';

const scheduleData = [
  // Monday
  { id: 1, name: 'Yoga Basics', day: 'Monday', time: '07:00 - 08:00', instructor: 'PT Mai Linh', room: 'Studio A', capacity: 20, booked: 14, type: 'Yoga' },
  { id: 2, name: 'Zumba Dance', day: 'Monday', time: '17:30 - 18:30', instructor: 'PT Thanh Ha', room: 'Studio B', capacity: 25, booked: 22, type: 'Zumba' },
  { id: 3, name: 'HIIT Cardio', day: 'Monday', time: '19:00 - 20:00', instructor: 'PT Minh Tuan', room: 'Studio C', capacity: 15, booked: 8, type: 'HIIT' },
  // Tuesday
  { id: 4, name: 'Pilates', day: 'Tuesday', time: '08:00 - 09:00', instructor: 'PT Mai Linh', room: 'Studio A', capacity: 15, booked: 10, type: 'Pilates' },
  { id: 5, name: 'Boxing Fitness', day: 'Tuesday', time: '18:00 - 19:00', instructor: 'PT Hung Vo', room: 'Studio C', capacity: 12, booked: 12, type: 'Boxing' },
  { id: 6, name: 'Advanced Yoga', day: 'Tuesday', time: '20:00 - 21:00', instructor: 'PT Mai Linh', room: 'Studio A', capacity: 20, booked: 5, type: 'Yoga' },
  // Wednesday
  { id: 7, name: 'Zumba Dance', day: 'Wednesday', time: '07:00 - 08:00', instructor: 'PT Thanh Ha', room: 'Studio B', capacity: 25, booked: 18, type: 'Zumba' },
  { id: 8, name: 'HIIT Strength', day: 'Wednesday', time: '17:30 - 18:30', instructor: 'PT Minh Tuan', room: 'Studio C', capacity: 15, booked: 10, type: 'HIIT' },
  { id: 9, name: 'Body Balance', day: 'Wednesday', time: '19:30 - 20:30', instructor: 'PT Mai Linh', room: 'Studio A', capacity: 20, booked: 9, type: 'Yoga' },
  // Thursday
  { id: 10, name: 'Pilates Basics', day: 'Thursday', time: '07:30 - 08:30', instructor: 'PT Lan Anh', room: 'Studio A', capacity: 15, booked: 7, type: 'Pilates' },
  { id: 11, name: 'Kickboxing', day: 'Thursday', time: '18:30 - 19:30', instructor: 'PT Hung Vo', room: 'Studio C', capacity: 12, booked: 11, type: 'Boxing' },
  { id: 12, name: 'Meditation Yoga', day: 'Thursday', time: '20:00 - 21:00', instructor: 'PT Lan Anh', room: 'Studio A', capacity: 20, booked: 3, type: 'Yoga' },
  // Friday
  { id: 13, name: 'Zumba Party', day: 'Friday', time: '08:00 - 09:00', instructor: 'PT Thanh Ha', room: 'Studio B', capacity: 30, booked: 25, type: 'Zumba' },
  { id: 14, name: 'HIIT Cardio', day: 'Friday', time: '17:00 - 18:00', instructor: 'PT Minh Tuan', room: 'Studio C', capacity: 15, booked: 13, type: 'HIIT' },
  { id: 15, name: 'Weekend Yoga', day: 'Friday', time: '19:00 - 20:30', instructor: 'PT Mai Linh', room: 'Studio A', capacity: 20, booked: 16, type: 'Yoga' },
  // Saturday
  { id: 16, name: 'Morning Yoga', day: 'Saturday', time: '07:00 - 08:30', instructor: 'PT Mai Linh', room: 'Studio A', capacity: 25, booked: 20, type: 'Yoga' },
  { id: 17, name: 'Zumba Dance', day: 'Saturday', time: '09:00 - 10:00', instructor: 'PT Thanh Ha', room: 'Studio B', capacity: 30, booked: 28, type: 'Zumba' },
  { id: 18, name: 'CrossFit', day: 'Saturday', time: '16:00 - 17:00', instructor: 'PT Hung Vo', room: 'Studio C', capacity: 12, booked: 9, type: 'HIIT' },
  // Sunday
  { id: 19, name: 'Restorative Yoga', day: 'Sunday', time: '08:00 - 09:30', instructor: 'PT Lan Anh', room: 'Studio A', capacity: 25, booked: 15, type: 'Yoga' },
  { id: 20, name: 'Family Zumba', day: 'Sunday', time: '10:00 - 11:00', instructor: 'PT Thanh Ha', room: 'Studio B', capacity: 30, booked: 18, type: 'Zumba' },
  { id: 21, name: 'Full-Body HIIT', day: 'Sunday', time: '16:00 - 17:00', instructor: 'PT Minh Tuan', room: 'Studio C', capacity: 15, booked: 6, type: 'HIIT' },
];

const typeColors: Record<string, string> = {
  Yoga: '#00f0ff',
  Zumba: '#ff00aa',
  HIIT: '#ffaa00',
  Pilates: '#00ff88',
  Boxing: '#ff3366',
};

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function Classes() {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [filterType, setFilterType] = useState('All');
  const [bookedIds, setBookedIds] = useState<number[]>([]);
  const [confirmModal, setConfirmModal] = useState<any>(null);
  const [successMsg, setSuccessMsg] = useState('');

  const types = ['All', 'Yoga', 'Zumba', 'HIIT', 'Pilates', 'Boxing'];

  const filtered = scheduleData.filter(c =>
    c.day === selectedDay && (filterType === 'All' || c.type === filterType)
  );

  const handleBook = (cls: any) => {
    if (bookedIds.includes(cls.id)) {
      setBookedIds(prev => prev.filter(id => id !== cls.id));
      setSuccessMsg(`Booking cancelled for "${cls.name}"`);
    } else {
      setConfirmModal(cls);
    }
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const confirmBook = () => {
    if (!confirmModal) return;
    setBookedIds(prev => [...prev, confirmModal.id]);
    setSuccessMsg(`Successfully booked "${confirmModal.name}"!`);
    setConfirmModal(null);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 28, marginBottom: 4 }}>Group Class Schedule</h1>
          <p style={{ color: 'var(--text-muted)' }}>Book Yoga, Zumba, HIIT, Pilates, Boxing classes</p>
        </div>
        {bookedIds.length > 0 && (
          <div className="glass-panel" style={{ padding: '10px 20px', color: 'var(--success)', fontWeight: 700 }}>
            ✓ {bookedIds.length} class{bookedIds.length > 1 ? 'es' : ''} booked this week
          </div>
        )}
      </div>

      {/* Success Toast */}
      {successMsg && (
        <div style={{ background: 'rgba(0, 255, 136, 0.15)', border: '1px solid var(--success)', color: 'var(--success)', padding: '12px 20px', borderRadius: 8, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
          <CheckCircle size={18} /> {successMsg}
        </div>
      )}

      {/* Day Tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        {days.map(day => (
          <button key={day} onClick={() => setSelectedDay(day)} style={{
            padding: '8px 18px', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 600,
            background: selectedDay === day ? 'linear-gradient(135deg, var(--secondary), var(--primary))' : 'rgba(255,255,255,0.07)',
            color: selectedDay === day ? '#000' : 'var(--text-muted)',
          }}>{day}</button>
        ))}
      </div>

      {/* Type filter */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        {types.map(t => (
          <button key={t} onClick={() => setFilterType(t)} style={{
            padding: '6px 14px', borderRadius: 20, border: `1px solid ${filterType === t ? (typeColors[t] || 'var(--primary)') : 'var(--border-color)'}`,
            cursor: 'pointer', fontSize: 13,
            background: filterType === t ? (typeColors[t] || 'var(--primary)') + '22' : 'transparent',
            color: filterType === t ? (typeColors[t] || 'var(--primary)') : 'var(--text-muted)',
          }}>{t === 'All' ? 'All Types' : t}</button>
        ))}
      </div>

      {/* Classes Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
        {filtered.length === 0 && (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
            No classes available in this time slot
          </div>
        )}
        {filtered.map(cls => {
          const isFull = cls.booked >= cls.capacity;
          const isBooked = bookedIds.includes(cls.id);
          const fillPct = (cls.booked / cls.capacity) * 100;
          const color = typeColors[cls.type] || '#00f0ff';
          return (
            <div key={cls.id} className="glass-panel" style={{ padding: 20, position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: color }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div>
                  <span style={{ fontSize: 11, fontWeight: 700, color, background: color + '22', padding: '2px 8px', borderRadius: 4 }}>{cls.type}</span>
                  <h3 style={{ marginTop: 6, fontSize: 16 }}>{cls.name}</h3>
                </div>
                {isBooked && <CheckCircle size={20} color="var(--success)" />}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16, fontSize: 13, color: 'var(--text-muted)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Clock size={14} /> {cls.time}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Calendar size={14} /> {cls.instructor}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><MapPin size={14} /> {cls.room}</div>
              </div>
              {/* Capacity bar */}
              <div style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                  <span style={{ color: 'var(--text-muted)' }}>Seats: {cls.capacity - cls.booked} / {cls.capacity} available</span>
                  <span style={{ color: isFull ? 'var(--danger)' : 'var(--success)' }}>{isFull ? 'Full' : 'Available'}</span>
                </div>
                <div style={{ height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 2 }}>
                  <div style={{ height: '100%', borderRadius: 2, width: `${fillPct}%`, background: isFull ? 'var(--danger)' : color, transition: 'width 0.3s' }} />
                </div>
              </div>
              <button
                onClick={() => !isFull && handleBook(cls)}
                disabled={isFull && !isBooked}
                style={{
                  width: '100%', padding: '10px', borderRadius: 8,
                  cursor: isFull && !isBooked ? 'not-allowed' : 'pointer',
                  fontWeight: 600, fontSize: 14, transition: 'all 0.2s',
                  background: isBooked ? 'rgba(0, 255, 136, 0.15)' : isFull ? 'rgba(255,255,255,0.05)' : color + '22',
                  color: isBooked ? 'var(--success)' : isFull ? 'var(--text-muted)' : color,
                  border: `1px solid ${isBooked ? 'var(--success)' : isFull ? 'transparent' : color + '44'}`,
                }}>
                {isBooked ? '✓ Booked — Click to cancel' : isFull ? 'Class Full' : 'Book Now'}
              </button>
            </div>
          );
        })}
      </div>

      {/* Confirm Modal */}
      {confirmModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-panel" style={{ padding: 32, width: 400, maxWidth: '90vw' }}>
            <h3 style={{ marginBottom: 16 }}>Confirm Class Booking</h3>
            <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 8, padding: 16, marginBottom: 20 }}>
              <div style={{ fontWeight: 700, marginBottom: 8 }}>{confirmModal.name}</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span>🕐 {confirmModal.time} — {confirmModal.day}</span>
                <span>👤 {confirmModal.instructor}</span>
                <span>📍 {confirmModal.room}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <button onClick={() => setConfirmModal(null)} style={{ flex: 1, padding: 12, borderRadius: 8, background: 'rgba(255,255,255,0.07)', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontWeight: 600 }}>Cancel</button>
              <button className="premium-btn" onClick={confirmBook} style={{ flex: 1 }}>Confirm Booking</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
