import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, CreditCard, QrCode, ArrowLeft, ArrowRight, Shield } from 'lucide-react';
import { useAuth } from '../context/auth-context';

const packages = [
  {
    id: 1,
    name: 'Classic — 1 Month',
    price: 25,
    duration: 30,
    type: 'CLASSIC',
    color: '#00f0ff',
    features: ['Access to 1 gym location', 'Free equipment use', 'Open hours 6AM - 10PM'],
    notIncluded: ['Towel service', 'Group classes', 'Personal training'],
  },
  {
    id: 2,
    name: 'Classic — 3 Months',
    price: 65,
    duration: 90,
    type: 'CLASSIC',
    color: '#00f0ff',
    badge: 'Save 10%',
    features: ['Access to 1 gym location', 'Free equipment use', 'Open hours 6AM - 10PM', 'Locker priority'],
    notIncluded: ['Towel service', 'Group classes'],
  },
  {
    id: 3,
    name: 'VIP Premium — 1 Month',
    price: 60,
    duration: 30,
    type: 'VIP',
    color: '#7000ff',
    badge: 'Most Popular',
    features: ['All gym locations', 'Free towel service', 'Unlimited group classes', '2 PT sessions included', 'Private locker assigned'],
    notIncluded: [],
  },
  {
    id: 4,
    name: 'VIP Premium — 6 Months',
    price: 320,
    duration: 180,
    type: 'VIP',
    color: '#7000ff',
    badge: 'Save 10%',
    features: ['All gym locations', 'Free towel service', 'Unlimited group classes', '6 PT sessions included', 'Private locker assigned'],
    notIncluded: [],
  },
  {
    id: 5,
    name: 'PT Package — 10 Sessions',
    price: 175,
    duration: 90,
    type: 'PT',
    color: '#ffaa00',
    features: ['10 one-on-one PT sessions', 'Personalized training plan', 'InBody composition scan', 'Nutrition consultation'],
    notIncluded: [],
  },
  {
    id: 6,
    name: 'PT Package — 20 Sessions',
    price: 320,
    duration: 180,
    type: 'PT',
    color: '#ffaa00',
    badge: 'Best Value',
    features: ['20 one-on-one PT sessions', 'Personalized training plan', 'Monthly InBody scan', 'Nutrition consultation', 'Progress video tracking'],
    notIncluded: [],
  },
];

const paymentMethods = [
  { id: 'card', name: 'Credit / Debit Card', icon: '💳', color: '#005bab', desc: 'Visa / Mastercard / ATM' },
  { id: 'paypal', name: 'PayPal', icon: '🅿️', color: '#0070ba', desc: 'Pay with your PayPal account' },
  { id: 'qr', name: 'QR Transfer', icon: '📲', color: '#0068ff', desc: 'Bank transfer via QR code' },
  { id: 'cash', name: 'Cash', icon: '💵', color: '#00c853', desc: 'Pay in person at the front desk' },
];

export default function BuyPackages() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedPackage, setSelectedPackage] = useState<any>(null);
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [processing, setProcessing] = useState(false);
  const [filterType, setFilterType] = useState('All');

  const types = ['All', 'CLASSIC', 'VIP', 'PT'];
  const filtered = filterType === 'All' ? packages : packages.filter(p => p.type === filterType);

  const handlePay = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setStep(3);
    }, 2000);
  };

  return (
    <div className="animate-fade-in">
      {/* STEP 1: Choose Package */}
      {step === 1 && (
        <>
          <div style={{ marginBottom: 28 }}>
            <h1 style={{ fontSize: 28, marginBottom: 4 }}>Choose Your Membership</h1>
            <p style={{ color: 'var(--text-muted)' }}>Select the plan that fits your goals. Upgrade or cancel anytime.</p>
          </div>

          {/* Type Filter */}
          <div style={{ display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap' }}>
            {types.map(t => (
              <button key={t} onClick={() => setFilterType(t)} style={{
                padding: '8px 20px', borderRadius: 20, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14,
                background: filterType === t ? 'linear-gradient(135deg, var(--secondary), var(--primary))' : 'rgba(255,255,255,0.07)',
                color: filterType === t ? '#000' : 'var(--text-muted)',
              }}>{t === 'All' ? 'All Plans' : t === 'PT' ? 'Personal Training' : `${t.charAt(0)}${t.slice(1).toLowerCase()}`}</button>
            ))}
          </div>

          {/* Package Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
            {filtered.map(pkg => (
              <div key={pkg.id} className="glass-panel" style={{ padding: 28, position: 'relative', overflow: 'hidden', border: selectedPackage?.id === pkg.id ? `1px solid ${pkg.color}` : '1px solid var(--border-color)', cursor: 'pointer', transition: 'all 0.2s' }}
                onClick={() => setSelectedPackage(pkg)}
                onMouseOver={e => (e.currentTarget.style.transform = 'translateY(-4px)')}
                onMouseOut={e => (e.currentTarget.style.transform = 'translateY(0)')}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: pkg.color }} />
                {pkg.badge && (
                  <div style={{ position: 'absolute', top: 12, right: 12, background: pkg.color, color: '#000', fontSize: 10, fontWeight: 800, padding: '3px 8px', borderRadius: 4 }}>{pkg.badge}</div>
                )}
                <div style={{ fontSize: 11, color: pkg.color, fontWeight: 700, marginBottom: 8 }}>{pkg.type}</div>
                <h3 style={{ fontSize: 18, marginBottom: 12 }}>{pkg.name}</h3>
                <div style={{ marginBottom: 16 }}>
                  <span style={{ fontSize: 36, fontWeight: 900, color: pkg.color }}>${pkg.price}</span>
                  <span style={{ fontSize: 14, color: 'var(--text-muted)' }}> / {pkg.duration} days</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {pkg.features.map((f, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                      <CheckCircle size={14} color="var(--success)" /> {f}
                    </div>
                  ))}
                  {pkg.notIncluded.map((f, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-muted)', opacity: 0.5 }}>
                      <span style={{ fontSize: 14 }}>✕</span> {f}
                    </div>
                  ))}
                </div>
                {selectedPackage?.id === pkg.id && (
                  <div style={{ marginTop: 16, padding: '8px', borderRadius: 6, background: pkg.color + '22', textAlign: 'center', fontSize: 13, color: pkg.color, fontWeight: 700 }}>✓ Selected</div>
                )}
              </div>
            ))}
          </div>

          {selectedPackage && (
            <div style={{ marginTop: 28, display: 'flex', justifyContent: 'flex-end' }}>
              <button className="premium-btn" style={{ display: 'flex', alignItems: 'center', gap: 8 }} onClick={() => setStep(2)}>
                Continue to Payment <ArrowRight size={18} />
              </button>
            </div>
          )}
        </>
      )}

      {/* STEP 2: Payment */}
      {step === 2 && selectedPackage && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
            <button onClick={() => setStep(1)} style={{ background: 'rgba(255,255,255,0.07)', border: 'none', color: 'var(--text-muted)', padding: '8px 12px', borderRadius: 8, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
              <ArrowLeft size={16} /> Back
            </button>
            <h1 style={{ fontSize: 24 }}>Payment</h1>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 24, alignItems: 'flex-start' }}>
            {/* Payment Methods */}
            <div>
              <h3 style={{ marginBottom: 16 }}>Select Payment Method</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {paymentMethods.map(method => (
                  <div key={method.id} onClick={() => setSelectedPayment(method.id)} className="glass-panel"
                    style={{ padding: '16px 20px', cursor: 'pointer', border: `1px solid ${selectedPayment === method.id ? method.color : 'var(--border-color)'}`, background: selectedPayment === method.id ? method.color + '11' : 'transparent', display: 'flex', alignItems: 'center', gap: 16 }}>
                    <span style={{ fontSize: 24 }}>{method.icon}</span>
                    <div>
                      <div style={{ fontWeight: 700 }}>{method.name}</div>
                      <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{method.desc}</div>
                    </div>
                    {selectedPayment === method.id && <CheckCircle size={20} color={method.color} style={{ marginLeft: 'auto' }} />}
                  </div>
                ))}
              </div>

              {selectedPayment === 'card' && (
                <div className="glass-panel" style={{ marginTop: 20, padding: 20 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, color: '#005bab' }}>
                    <CreditCard size={18} /> Card Details (Demo / Sandbox)
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    <div style={{ gridColumn: '1/-1' }}>
                      <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Card Number</label>
                      <input className="premium-input" defaultValue="4111 1111 1111 1111" placeholder="Card number" />
                    </div>
                    <div>
                      <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Cardholder Name</label>
                      <input className="premium-input" defaultValue="NGUYEN VAN A" placeholder="Name on card" />
                    </div>
                    <div>
                      <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Expiry Date</label>
                      <input className="premium-input" defaultValue="07/28" placeholder="MM/YY" />
                    </div>
                  </div>
                  <div style={{ marginTop: 12, fontSize: 12, color: 'var(--text-muted)' }}>💡 This is a sandbox environment — no real payment is processed</div>
                </div>
              )}

              {selectedPayment === 'qr' && (
                <div className="glass-panel" style={{ marginTop: 20, padding: 20, textAlign: 'center' }}>
                  <div style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 16 }}>Scan QR code with your banking app</div>
                  <div style={{ width: 160, height: 160, margin: '0 auto', background: 'white', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <QrCode size={120} color="#0068ff" />
                  </div>
                  <div style={{ marginTop: 12, fontSize: 12, color: '#0068ff', fontWeight: 700 }}>SANDBOX — No real payment</div>
                </div>
              )}

              {selectedPayment === 'cash' && (
                <div className="glass-panel" style={{ marginTop: 20, padding: 20 }}>
                  <div style={{ fontSize: 14, marginBottom: 8, fontWeight: 700 }}>📋 In-Person Payment Instructions</div>
                  <ol style={{ color: 'var(--text-muted)', fontSize: 14, paddingLeft: 20, lineHeight: 2 }}>
                    <li>Visit the front desk at any Gym Pro location</li>
                    <li>Provide your username: <b style={{ color: 'var(--primary)' }}>{user?.username}</b></li>
                    <li>The receptionist will confirm and activate your membership</li>
                  </ol>
                </div>
              )}
            </div>

            {/* Order Summary */}
            <div>
              <div className="glass-panel" style={{ padding: 24, position: 'sticky', top: 20 }}>
                <h3 style={{ marginBottom: 20 }}>Order Summary</h3>
                <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: 16, marginBottom: 16 }}>
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>{selectedPackage.name}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Duration: {selectedPackage.duration} days</div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 14 }}>
                  <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                  <span>${selectedPackage.price}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16, fontSize: 14 }}>
                  <span style={{ color: 'var(--text-muted)' }}>Discount</span>
                  <span style={{ color: 'var(--success)' }}>$0</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 18, borderTop: '1px solid var(--border-color)', paddingTop: 16, marginBottom: 20 }}>
                  <span>Total</span>
                  <span style={{ color: 'var(--primary)' }}>${selectedPackage.price}</span>
                </div>
                <button className="premium-btn" style={{ width: '100%' }} onClick={handlePay} disabled={processing}>
                  {processing ? (
                    <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                      <div style={{ width: 16, height: 16, border: '2px solid #fff', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                      Processing...
                    </span>
                  ) : `Pay $${selectedPackage.price}`}
                </button>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 12, fontSize: 12, color: 'var(--text-muted)' }}>
                  <Shield size={14} /> SSL 256-bit Encrypted Payment
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STEP 3: Success */}
      {step === 3 && (
        <div style={{ textAlign: 'center', padding: '60px 0' }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(0, 255, 136, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', border: '2px solid var(--success)' }}>
            <CheckCircle size={40} color="var(--success)" />
          </div>
          <h1 style={{ fontSize: 32, marginBottom: 12 }}>Payment Successful!</h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: 8 }}>Your <b style={{ color: 'var(--primary)' }}>{selectedPackage?.name}</b> membership is now active.</p>
          <p style={{ color: 'var(--text-muted)', marginBottom: 32, fontSize: 14 }}>Valid for {selectedPackage?.duration} days starting today</p>
          <div className="glass-panel" style={{ display: 'inline-block', padding: '20px 40px', marginBottom: 32 }}>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 4 }}>Transaction ID</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--primary)' }}>GYM-{Date.now().toString().slice(-8)}</div>
          </div>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <button className="premium-btn" style={{ background: 'rgba(255,255,255,0.1)', boxShadow: 'none' }} onClick={() => navigate('/classes')}>View Class Schedule</button>
            <button className="premium-btn" onClick={() => { setStep(1); setSelectedPackage(null); }}>Purchase Another Plan</button>
          </div>
        </div>
      )}

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
