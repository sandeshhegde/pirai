import { useState } from 'react';
import { Search, Filter, ArrowUpDown, Ship, Clock, Package, ChevronRight, X } from 'lucide-react';
import './Marketplace.css';

const LISTINGS = [
  { id: 1, carrier: 'Maersk', route: 'Mumbai → Rotterdam', departure: 'Apr 12, 2026', arrival: 'May 2, 2026', space: '14 TEU', price: 1850, currency: 'USD/TEU', status: 'open', lane: 'EU', bids: 3, vessel: 'MSC Celestino V', flags: ['Reefer-ready', 'Hazmat-OK'] },
  { id: 2, carrier: 'MSC', route: 'Chennai → Hamburg', departure: 'Apr 15, 2026', arrival: 'May 8, 2026', space: '8 TEU', price: 1720, currency: 'USD/TEU', status: 'bidding', lane: 'EU', bids: 7, vessel: 'MSC Eleonora', flags: ['Standard'] },
  { id: 3, carrier: 'CMA CGM', route: 'JNPT → Antwerp', departure: 'Apr 18, 2026', arrival: 'May 10, 2026', space: '22 TEU', price: 1640, currency: 'USD/TEU', status: 'open', lane: 'EU', bids: 1, vessel: 'CMA Rossini', flags: ['Reefer-ready'] },
  { id: 4, carrier: 'Evergreen', route: 'Mundra → Singapore', departure: 'Apr 20, 2026', arrival: 'May 1, 2026', space: '5 TEU', price: 890, currency: 'USD/TEU', status: 'closing', lane: 'ASEAN', bids: 9, vessel: 'Ever Given II', flags: ['Standard', 'Hazmat-OK'] },
  { id: 5, carrier: 'ONE', route: 'Kolkata → Tokyo', departure: 'Apr 22, 2026', arrival: 'May 10, 2026', space: '11 TEU', price: 1120, currency: 'USD/TEU', status: 'open', lane: 'APAC', bids: 2, vessel: 'ONE Themis', flags: ['Standard'] },
  { id: 6, carrier: 'Hapag-Lloyd', route: 'Kochi → Felixstowe', departure: 'Apr 25, 2026', arrival: 'May 16, 2026', space: '18 TEU', price: 1790, currency: 'USD/TEU', status: 'open', lane: 'EU', bids: 4, vessel: 'Valparaiso Express', flags: ['Reefer-ready', 'Standard'] },
];

const statusColor = { open: 'badge-green', bidding: 'badge-gold', closing: 'badge-red' };
const statusLabel = { open: 'Open', bidding: 'Active Bidding', closing: 'Closing Soon' };

function BidModal({ listing, onClose }) {
  const [bid, setBid] = useState(listing.price);
  const [teu, setTeu] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  function submit() {
    setSubmitted(true);
    setTimeout(onClose, 2000);
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Place a Bid</h3>
          <button className="modal-close" onClick={onClose}><X size={18}/></button>
        </div>

        {submitted ? (
          <div className="modal-success">
            <div className="success-icon">✓</div>
            <h4>Bid Submitted!</h4>
            <p>Your bid of ${bid}/TEU for {teu} TEU has been sent to {listing.carrier}.</p>
          </div>
        ) : (
          <>
            <div className="modal-route">
              <Ship size={16} />
              <span>{listing.route}</span>
              <span className="modal-dep">{listing.departure}</span>
            </div>

            <div className="modal-fields">
              <div>
                <label>Your Bid (USD/TEU)</label>
                <input type="number" value={bid} onChange={e => setBid(e.target.value)} min={1} />
                <div className="modal-hint">Market rate: ${listing.price}/TEU</div>
              </div>
              <div>
                <label>Number of TEUs</label>
                <input type="number" value={teu} onChange={e => setTeu(e.target.value)} min={1} />
              </div>
            </div>

            <div className="modal-summary">
              <div className="modal-summary-row">
                <span>Estimated Total</span>
                <strong>${(bid * teu).toLocaleString()}</strong>
              </div>
              <div className="modal-summary-row">
                <span>Carrier</span>
                <span>{listing.carrier}</span>
              </div>
              <div className="modal-summary-row">
                <span>Vessel</span>
                <span>{listing.vessel}</span>
              </div>
            </div>

            <p className="modal-escrow">🔒 Payment held in escrow until cargo loaded</p>

            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: 14 }} onClick={submit}>
              Submit Bid <ChevronRight size={16}/>
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default function Marketplace() {
  const [search, setSearch] = useState('');
  const [lane, setLane] = useState('all');
  const [sortBy, setSortBy] = useState('departure');
  const [selectedListing, setSelectedListing] = useState(null);

  const filtered = LISTINGS
    .filter(l => {
      const q = search.toLowerCase();
      return (!q || l.route.toLowerCase().includes(q) || l.carrier.toLowerCase().includes(q));
    })
    .filter(l => lane === 'all' || l.lane === lane)
    .sort((a, b) => {
      if (sortBy === 'price') return a.price - b.price;
      if (sortBy === 'bids') return b.bids - a.bids;
      return new Date(a.departure) - new Date(b.departure);
    });

  return (
    <div className="page-wrapper">
      <div className="page-hero">
        <div className="container">
          <div className="section-tag">Live Marketplace</div>
          <h1>Available Container Space</h1>
          <p>Browse real-time listings across EU–India, ASEAN, and APAC trade lanes.</p>
        </div>
      </div>

      <div className="container marketplace-container">
        {/* Filters */}
        <div className="marketplace-filters">
          <div className="search-box">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search route or carrier..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ border: 'none', background: 'none', padding: 0, color: 'var(--white)' }}
            />
          </div>

          <div className="filter-group">
            <Filter size={15} style={{ color: 'var(--muted)' }} />
            <select value={lane} onChange={e => setLane(e.target.value)} style={{ width: 'auto', padding: '8px 12px' }}>
              <option value="all">All Lanes</option>
              <option value="EU">EU</option>
              <option value="ASEAN">ASEAN</option>
              <option value="APAC">APAC</option>
            </select>
          </div>

          <div className="filter-group">
            <ArrowUpDown size={15} style={{ color: 'var(--muted)' }} />
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ width: 'auto', padding: '8px 12px' }}>
              <option value="departure">Sort: Departure</option>
              <option value="price">Sort: Price</option>
              <option value="bids">Sort: Most Bids</option>
            </select>
          </div>

          <div className="filter-results">{filtered.length} listing{filtered.length !== 1 ? 's' : ''}</div>
        </div>

        {/* Listings */}
        <div className="listings-grid">
          {filtered.map(l => (
            <div key={l.id} className="card listing-card">
              <div className="listing-header">
                <div>
                  <div className="listing-carrier">{l.carrier}</div>
                  <div className="listing-vessel">{l.vessel}</div>
                </div>
                <span className={`badge ${statusColor[l.status]}`}>{statusLabel[l.status]}</span>
              </div>

              <div className="listing-route">
                <Ship size={16} style={{ color: 'var(--cyan)', flexShrink: 0 }} />
                <span>{l.route}</span>
              </div>

              <div className="listing-meta">
                <div className="listing-meta-item">
                  <Clock size={13} />
                  <span>{l.departure}</span>
                </div>
                <div className="listing-meta-item">
                  <Package size={13} />
                  <span>{l.space} available</span>
                </div>
              </div>

              <div className="listing-flags">
                {l.flags.map(f => <span key={f} className="flag-tag">{f}</span>)}
              </div>

              <div className="listing-footer">
                <div>
                  <div className="listing-price">${l.price.toLocaleString()}<span>/TEU</span></div>
                  <div className="listing-bids">{l.bids} active bid{l.bids !== 1 ? 's' : ''}</div>
                </div>
                <button className="btn-primary" style={{ padding: '9px 20px', fontSize: 14 }} onClick={() => setSelectedListing(l)}>
                  Bid Now <ChevronRight size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="empty-state">
            <Ship size={40} style={{ color: 'var(--muted)', marginBottom: 16 }} />
            <h3>No listings match your search</h3>
            <p>Try adjusting filters or check back for new listings.</p>
          </div>
        )}
      </div>

      {selectedListing && (
        <BidModal listing={selectedListing} onClose={() => setSelectedListing(null)} />
      )}
    </div>
  );
}
