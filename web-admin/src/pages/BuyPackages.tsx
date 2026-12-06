import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, CreditCard, QrCode, ArrowLeft, ArrowRight, Shield } from 'lucide-react';
import { useAuth } from '../context/auth-context';

interface MembershipPackage {
  id: number;
  name: string;
  price: number;
  duration: number;
  type: 'CLASSIC' | 'VIP' | 'PT';
  color: string;
  badge?: string;
  features: string[];
  notIncluded: string[];
}

interface PaymentMethod {
  id: 'card' | 'paypal' | 'qr' | 'cash';
  name: string;
  icon: string;
  color: string;
  desc: string;
}

const packages: MembershipPackage[] = [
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
    color: '#b78aff',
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
    color: '#b78aff',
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
    color: '#ffbd45',
    features: ['10 one-on-one PT sessions', 'Personalized training plan', 'InBody composition scan', 'Nutrition consultation'],
    notIncluded: [],
  },
  {
    id: 6,
    name: 'PT Package — 20 Sessions',
    price: 320,
    duration: 180,
    type: 'PT',
    color: '#ffbd45',
    badge: 'Best Value',
    features: ['20 one-on-one PT sessions', 'Personalized training plan', 'Monthly InBody scan', 'Nutrition consultation', 'Progress video tracking'],
    notIncluded: [],
  },
];

const paymentMethods: PaymentMethod[] = [
  { id: 'card', name: 'Credit / Debit Card', icon: '💳', color: '#4da3ff', desc: 'Visa / Mastercard / ATM' },
  { id: 'paypal', name: 'PayPal', icon: '🅿️', color: '#4da3ff', desc: 'Pay with your PayPal account' },
  { id: 'qr', name: 'QR Transfer', icon: '📲', color: '#00f0ff', desc: 'Bank transfer via QR code' },
  { id: 'cash', name: 'Cash', icon: '💵', color: '#00e676', desc: 'Pay in person at the front desk' },
];

const packageTypes = ['All', 'CLASSIC', 'VIP', 'PT'] as const;

export default function BuyPackages() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedPackage, setSelectedPackage] = useState<MembershipPackage | null>(null);
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod['id']>('card');
  const [processing, setProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [filterType, setFilterType] = useState<(typeof packageTypes)[number]>('All');

  const [cardNumber, setCardNumber] = useState('4111 1111 1111 1111');
  const [cardName, setCardName] = useState('NGUYEN VAN A');
  const [cardExpiry, setCardExpiry] = useState('07/28');

  const paymentTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (paymentTimerRef.current !== null) {
        window.clearTimeout(paymentTimerRef.current);
      }
    };
  }, []);

  const filtered = filterType === 'All' ? packages : packages.filter((p) => p.type === filterType);

  const handlePay = () => {
    setPaymentError('');
    if (selectedPayment === 'card') {
      const digits = cardNumber.replace(/\s+/g, '');
      if (!/^\d{12,19}$/.test(digits)) {
        setPaymentError('Please enter a valid 12–19 digit sandbox card number.');
        return;
      }
      if (cardName.trim().length < 2) {
        setPaymentError('Please enter the cardholder name.');
        return;
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry.trim())) {
        setPaymentError('Please enter card expiry in MM/YY format.');
        return;
      }
    }

    setProcessing(true);
    paymentTimerRef.current = window.setTimeout(() => {
      setTransactionId(`GYM-${Date.now().toString().slice(-8)}`);
      setProcessing(false);
      setStep(3);
    }, 1200);
  };

  return (
    <div className="animate-fade-in">
      {/* STEP 1: Choose Package */}
      {step === 1 && (
        <>
          <div style={{ marginBottom: 28 }}>
            <h1 style={{ fontSize: 28, marginBottom: 4 }}>Choose Your Membership</h1>
            <p style={{ color: 'var(--text-muted)' }}>
              Step 1 of 3 — Select the plan that fits your goals. Upgrade or cancel anytime.
            </p>
          </div>

          {/* Type Filter */}
          <div style={{ display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap' }}>
            {packageTypes.map((t) => {
              const isSelected = filterType === t;
              return (
                <button
                  key={t}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setFilterType(t)}
                  style={{
                    padding: '8px 20px',
                    borderRadius: 20,
                    border: isSelected ? '1px solid rgba(0, 240, 255, 0.4)' : '1px solid transparent',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: 14,
                    background: isSelected
                      ? 'linear-gradient(135deg, #5b00d6, #007285)'
                      : 'rgba(255,255,255,0.08)',
                    color: isSelected ? '#ffffff' : 'var(--text-muted)',
                  }}
                >
                  {t === 'All' ? 'All Plans' : t === 'PT' ? 'Personal Training' : `${t.charAt(0)}${t.slice(1).toLowerCase()}`}
                </button>
              );
            })}
          </div>

          {/* Package Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 20 }}>
            {filtered.map((pkg) => {
              const isSelected = selectedPackage?.id === pkg.id;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  aria-pressed={isSelected}
                  className="glass-panel"
                  onClick={() => setSelectedPackage(pkg)}
                  style={{
                    padding: 28,
                    position: 'relative',
                    overflow: 'hidden',
                    border: isSelected ? `1px solid ${pkg.color}` : '1px solid var(--border-color)',
                    cursor: 'pointer',
                    transition: 'transform 0.2s, border-color 0.2s',
                    textAlign: 'left',
                    color: 'var(--text-main)',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: pkg.color }} />
                  {pkg.badge && (
                    <div
                      style={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        background: pkg.color,
                        color: '#050508',
                        fontSize: 10,
                        fontWeight: 800,
                        padding: '3px 8px',
                        borderRadius: 4,
                      }}
                    >
                      {pkg.badge}
                    </div>
                  )}
                  <div style={{ fontSize: 11, color: pkg.color, fontWeight: 700, marginBottom: 8 }}>{pkg.type}</div>
                  <h2 style={{ fontSize: 18, marginBottom: 12 }}>{pkg.name}</h2>
                  <div style={{ marginBottom: 16 }}>
                    <span style={{ fontSize: 36, fontWeight: 900, color: pkg.color }}>${pkg.price}</span>
                    <span style={{ fontSize: 14, color: 'var(--text-muted)' }}> / {pkg.duration} days</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
                    {pkg.features.map((f) => (
                      <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                        <CheckCircle size={14} color="var(--success)" aria-hidden="true" />
                        <span>{f}</span>
                      </div>
                    ))}
                    {pkg.notIncluded.map((f) => (
                      <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-muted)', opacity: 0.65 }}>
                        <span aria-hidden="true" style={{ fontSize: 14 }}>✕</span>
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                  {isSelected && (
                    <div style={{ marginTop: 16, padding: '8px', borderRadius: 6, background: `${pkg.color}22`, textAlign: 'center', fontSize: 13, color: pkg.color, fontWeight: 700 }}>
                      ✓ Selected
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {selectedPackage && (
            <div style={{ marginTop: 28, display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="premium-btn"
                style={{ display: 'flex', alignItems: 'center', gap: 8 }}
                onClick={() => {
                  setPaymentError('');
                  setStep(2);
                }}
              >
                <span>Continue to Payment</span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
          )}
        </>
      )}

      {/* STEP 2: Payment */}
      {step === 2 && selectedPackage && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => setStep(1)}
              style={{ padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 6 }}
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back</span>
            </button>
            <div>
              <h1 style={{ fontSize: 24 }}>Payment</h1>
              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Step 2 of 3 — Sandbox checkout (no real charge)</p>
            </div>
          </div>

          {paymentError && (
            <div
              role="alert"
              style={{
                background: 'rgba(255,51,102,0.12)',
                border: '1px solid rgba(255,51,102,0.35)',
                color: '#ff6b8b',
                padding: '12px 16px',
                borderRadius: 8,
                marginBottom: 20,
                fontSize: 14,
              }}
            >
              {paymentError}
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24, alignItems: 'flex-start' }}>
            {/* Payment Methods */}
            <div>
              <h2 style={{ marginBottom: 16, fontSize: 18 }}>Select Payment Method</h2>
              <div role="radiogroup" aria-label="Payment methods" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {paymentMethods.map((method) => {
                  const isChecked = selectedPayment === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      role="radio"
                      aria-checked={isChecked}
                      onClick={() => {
                        setSelectedPayment(method.id);
                        setPaymentError('');
                      }}
                      className="glass-panel"
                      style={{
                        padding: '16px 20px',
                        cursor: 'pointer',
                        border: `1px solid ${isChecked ? method.color : 'var(--border-color)'}`,
                        background: isChecked ? `${method.color}18` : 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 16,
                        width: '100%',
                        textAlign: 'left',
                        color: 'var(--text-main)',
                      }}
                    >
                      <span aria-hidden="true" style={{ fontSize: 24 }}>{method.icon}</span>
                      <div>
                        <div style={{ fontWeight: 700 }}>{method.name}</div>
                        <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{method.desc}</div>
                      </div>
                      {isChecked && <CheckCircle size={20} color={method.color} aria-hidden="true" style={{ marginLeft: 'auto' }} />}
                    </button>
                  );
                })}
              </div>

              {selectedPayment === 'card' && (
                <div className="glass-panel" style={{ marginTop: 20, padding: 20 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, color: '#6cb4ff' }}>
                    <CreditCard size={18} aria-hidden="true" />
                    <span>Card Details (Demo / Sandbox)</span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    <div style={{ gridColumn: '1/-1' }}>
                      <label htmlFor="card-number" style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>
                        Card Number
                      </label>
                      <input
                        id="card-number"
                        className="premium-input"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="4111 1111 1111 1111"
                      />
                    </div>
                    <div>
                      <label htmlFor="card-holder" style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>
                        Cardholder Name
                      </label>
                      <input
                        id="card-holder"
                        className="premium-input"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        placeholder="Name on card"
                      />
                    </div>
                    <div>
                      <label htmlFor="card-expiry" style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>
                        Expiry Date (MM/YY)
                      </label>
                      <input
                        id="card-expiry"
                        className="premium-input"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM/YY"
                      />
                    </div>
                  </div>
                  <div style={{ marginTop: 12, fontSize: 12, color: 'var(--text-muted)' }}>
                    This is a sandbox environment — no real payment is processed.
                  </div>
                </div>
              )}

              {selectedPayment === 'qr' && (
                <div className="glass-panel" style={{ marginTop: 20, padding: 20, textAlign: 'center' }}>
                  <div style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 16 }}>Scan QR code with your banking app</div>
                  <div style={{ width: 160, height: 160, margin: '0 auto', background: 'white', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <QrCode size={120} color="#0068ff" aria-hidden="true" />
                  </div>
                  <div style={{ marginTop: 12, fontSize: 12, color: 'var(--primary)', fontWeight: 700 }}>SANDBOX — No real payment</div>
                </div>
              )}

              {selectedPayment === 'cash' && (
                <div className="glass-panel" style={{ marginTop: 20, padding: 20 }}>
                  <div style={{ fontSize: 14, marginBottom: 8, fontWeight: 700 }}>In-Person Payment Instructions</div>
                  <ol style={{ color: 'var(--text-muted)', fontSize: 14, paddingLeft: 20, lineHeight: 2 }}>
                    <li>Visit the front desk at any Gym Pro location</li>
                    <li>
                      Provide your username: <b style={{ color: 'var(--primary)' }}>{user?.username}</b>
                    </li>
                    <li>The receptionist will confirm and activate your membership</li>
                  </ol>
                </div>
              )}
            </div>

            {/* Order Summary */}
            <aside aria-label="Order summary">
              <div className="glass-panel" style={{ padding: 24, position: 'sticky', top: 20 }}>
                <h2 style={{ marginBottom: 20, fontSize: 18 }}>Order Summary</h2>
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
                <button
                  type="button"
                  className="premium-btn"
                  style={{ width: '100%' }}
                  onClick={handlePay}
                  disabled={processing}
                  aria-busy={processing}
                >
                  {processing ? (
                    <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                      <span
                        aria-hidden="true"
                        style={{
                          width: 16,
                          height: 16,
                          border: '2px solid #fff',
                          borderTopColor: 'transparent',
                          borderRadius: '50%',
                          display: 'inline-block',
                          animation: 'spin 0.8s linear infinite',
                        }}
                      />
                      <span>Processing...</span>
                    </span>
                  ) : (
                    `Pay $${selectedPackage.price}`
                  )}
                </button>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 12, fontSize: 12, color: 'var(--text-muted)' }}>
                  <Shield size={14} aria-hidden="true" />
                  <span>Sandbox Checkout Simulation</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      )}

      {/* STEP 3: Success */}
      {step === 3 && (
        <div role="status" aria-live="polite" style={{ textAlign: 'center', padding: '60px 0' }}>
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              background: 'rgba(0, 230, 118, 0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 24px',
              border: '2px solid var(--success)',
            }}
          >
            <CheckCircle size={40} color="var(--success)" aria-hidden="true" />
          </div>
          <h1 style={{ fontSize: 32, marginBottom: 12 }}>Payment Successful!</h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: 8 }}>
            Your <b style={{ color: 'var(--primary)' }}>{selectedPackage?.name}</b> membership is now active (demo simulation).
          </p>
          <p style={{ color: 'var(--text-muted)', marginBottom: 32, fontSize: 14 }}>
            Valid for {selectedPackage?.duration} days starting today
          </p>
          <div className="glass-panel" style={{ display: 'inline-block', padding: '20px 40px', marginBottom: 32 }}>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 4 }}>Transaction ID</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--primary)' }}>{transactionId}</div>
          </div>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button type="button" className="secondary-btn" onClick={() => navigate('/classes')}>
              View Class Schedule
            </button>
            <button
              type="button"
              className="premium-btn"
              onClick={() => {
                setStep(1);
                setSelectedPackage(null);
                setTransactionId('');
              }}
            >
              Purchase Another Plan
            </button>
          </div>
        </div>
      )}

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
