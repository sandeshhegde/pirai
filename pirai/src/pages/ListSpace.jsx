import { useState } from 'react';
import { Ship, CheckCircle, Plus, Trash2 } from 'lucide-react';
import './ListSpace.css';

const PORTS = [
  'Mumbai (INNSA)', 'Chennai (INMAA)', 'JNPT (INJNP)', 'Mundra (INMUN)',
  'Kochi (INCOK)', 'Kolkata (INCCU)', 'Rotterdam (NLRTM)', 'Hamburg (DEHAM)',
  'Antwerp (BEANR)', 'Felixstowe (GBFXT)', 'Singapore (SGSIN)', 'Hong Kong (HKHKG)',
  'Tokyo (JPTYO)', 'Dubai (AEDXB)', 'Shanghai (CNSHA)'
];

const FLAGS = ['Standard Dry', 'Reefer-ready', 'Hazmat-OK', 'OOG (Out of Gauge)', 'LCL-friendly'];

export default function ListSpace() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    carrier: '', vessel: '', origin: '', destination: '',
    departure: '', arrival: '', teu: '', minPrice: '', currency: 'USD',
    flags: [], description: '', contact: ''
  });

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const toggleFlag = f => update('flags', form.flags.includes(f) ? form.flags.filter(x => x !== f) : [...form.flags, f]);

  function submit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="page-wrapper">
        <div className="success-page">
          <div className="success-circle">
            <CheckCircle size={48} />
          </div>
          <h2>Listing Published!</h2>
          <p>Your container space on <strong>{form.vessel || 'your vessel'}</strong> from <strong>{form.origin}</strong> to <strong>{form.destination}</strong> is now live on the marketplace.</p>
          <div className="success-details">
            <div><span>Space Listed</span><strong>{form.teu} TEU</strong></div>
            <div><span>Floor Price</span><strong>${form.minPrice}/TEU</strong></div>
            <div><span>Departure</span><strong>{form.departure}</strong></div>
          </div>
          <button className="btn-primary" style={{ padding: '12px 32px' }} onClick={() => { setSubmitted(false); setStep(1); setForm({ carrier:'',vessel:'',origin:'',destination:'',departure:'',arrival:'',teu:'',minPrice:'',currency:'USD',flags:[],description:'',contact:'' }); }}>
            List Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="page-hero">
        <div className="container">
          <div className="section-tag">Carrier Portal</div>
          <h1>List Available Container Space</h1>
          <p>Publish unused capacity to thousands of verified shippers on the Pirai network.</p>
        </div>
      </div>

      <div className="container list-container">
        <div className="list-layout">
          {/* Form */}
          <div className="list-form-wrap">
            {/* Step indicator */}
            <div className="steps">
              {['Route Details', 'Capacity & Pricing', 'Publish'].map((s, i) => (
                <div key={i} className={`step ${step > i + 1 ? 'done' : ''} ${step === i + 1 ? 'active' : ''}`}>
                  <div className="step-num">{step > i + 1 ? '✓' : i + 1}</div>
                  <span>{s}</span>
                </div>
              ))}
            </div>

            <form onSubmit={submit} className="list-form">
              {step === 1 && (
                <div className="form-step">
                  <h3>Route Details</h3>
                  <div className="form-row">
                    <div>
                      <label>Carrier Name</label>
                      <input type="text" value={form.carrier} onChange={e => update('carrier', e.target.value)} placeholder="e.g. Maersk" required />
                    </div>
                    <div>
                      <label>Vessel Name</label>
                      <input type="text" value={form.vessel} onChange={e => update('vessel', e.target.value)} placeholder="e.g. MSC Celestino V" required />
                    </div>
                  </div>
                  <div className="form-row">
                    <div>
                      <label>Port of Origin</label>
                      <select value={form.origin} onChange={e => update('origin', e.target.value)} required>
                        <option value="">Select origin port</option>
                        {PORTS.map(p => <option key={p} value={p}>{p}</option>)}
                      </select>
                    </div>
                    <div>
                      <label>Destination Port</label>
                      <select value={form.destination} onChange={e => update('destination', e.target.value)} required>
                        <option value="">Select destination port</option>
                        {PORTS.map(p => <option key={p} value={p}>{p}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div>
                      <label>Departure Date</label>
                      <input type="text" value={form.departure} onChange={e => update('departure', e.target.value)} placeholder="e.g. Apr 20, 2026" required />
                    </div>
                    <div>
                      <label>Estimated Arrival</label>
                      <input type="text" value={form.arrival} onChange={e => update('arrival', e.target.value)} placeholder="e.g. May 12, 2026" required />
                    </div>
                  </div>
                  <button type="button" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: 14, marginTop: 8 }} onClick={() => setStep(2)}>
                    Continue →
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="form-step">
                  <h3>Capacity & Pricing</h3>
                  <div className="form-row">
                    <div>
                      <label>Available TEUs</label>
                      <input type="number" value={form.teu} onChange={e => update('teu', e.target.value)} placeholder="e.g. 12" min={1} required />
                    </div>
                    <div>
                      <label>Floor Price (per TEU)</label>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <input type="number" value={form.minPrice} onChange={e => update('minPrice', e.target.value)} placeholder="e.g. 1600" min={1} required style={{ flex: 1 }} />
                        <select value={form.currency} onChange={e => update('currency', e.target.value)} style={{ width: 80 }}>
                          <option>USD</option>
                          <option>EUR</option>
                          <option>INR</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label>Cargo Capabilities</label>
                    <div className="flags-grid">
                      {FLAGS.map(f => (
                        <div key={f} className={`flag-check ${form.flags.includes(f) ? 'selected' : ''}`} onClick={() => toggleFlag(f)}>
                          <div className="flag-check-box">{form.flags.includes(f) ? '✓' : ''}</div>
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label>Additional Notes (optional)</label>
                    <textarea value={form.description} onChange={e => update('description', e.target.value)} rows={3} placeholder="Any special conditions, handling requirements, or notes for buyers..." />
                  </div>

                  <div style={{ display: 'flex', gap: 12 }}>
                    <button type="button" className="btn-outline" style={{ flex: 1, justifyContent: 'center', padding: 14 }} onClick={() => setStep(1)}>
                      ← Back
                    </button>
                    <button type="button" className="btn-primary" style={{ flex: 2, justifyContent: 'center', padding: 14 }} onClick={() => setStep(3)}>
                      Continue →
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="form-step">
                  <h3>Review & Publish</h3>

                  <div className="review-card">
                    <div className="review-row"><span>Route</span><strong>{form.origin} → {form.destination}</strong></div>
                    <div className="review-row"><span>Carrier</span><strong>{form.carrier}</strong></div>
                    <div className="review-row"><span>Vessel</span><strong>{form.vessel}</strong></div>
                    <div className="review-row"><span>Departure</span><strong>{form.departure}</strong></div>
                    <div className="review-row"><span>Space</span><strong>{form.teu} TEU</strong></div>
                    <div className="review-row"><span>Floor Price</span><strong>{form.currency} {form.minPrice}/TEU</strong></div>
                    {form.flags.length > 0 && <div className="review-row"><span>Capabilities</span><strong>{form.flags.join(', ')}</strong></div>}
                  </div>

                  <div>
                    <label>Contact Email</label>
                    <input type="email" value={form.contact} onChange={e => update('contact', e.target.value)} placeholder="carrier@example.com" required />
                  </div>

                  <p className="escrow-note">🔒 Funds from accepted bids are held in escrow and released upon cargo loading confirmation.</p>

                  <div style={{ display: 'flex', gap: 12 }}>
                    <button type="button" className="btn-outline" style={{ flex: 1, justifyContent: 'center', padding: 14 }} onClick={() => setStep(2)}>
                      ← Back
                    </button>
                    <button type="submit" className="btn-primary" style={{ flex: 2, justifyContent: 'center', padding: 14 }}>
                      Publish Listing <Ship size={16} />
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Sidebar */}
          <div className="list-sidebar">
            <div className="card sidebar-card">
              <h4>Why list on Pirai?</h4>
              <ul className="sidebar-list">
                <li>Access 3,000+ verified exporters across India</li>
                <li>AI-powered pricing suggestions</li>
                <li>Guaranteed escrow settlement</li>
                <li>Reduce empty sailings by up to 28%</li>
                <li>No fixed commissions — pay only on success</li>
              </ul>
            </div>
            <div className="card sidebar-card">
              <h4>Average listing stats</h4>
              <div className="sidebar-stat">
                <span className="sidebar-stat-val">4.2h</span>
                <span>avg. time to first bid</span>
              </div>
              <div className="sidebar-stat">
                <span className="sidebar-stat-val">94%</span>
                <span>utilization rate for listed space</span>
              </div>
              <div className="sidebar-stat">
                <span className="sidebar-stat-val">+17%</span>
                <span>avg. yield above floor price</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
